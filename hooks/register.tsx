import type { EngineInterface, Register } from 'claude-code'

import { makeLook } from './look'
import { DEFAULT_VARIANT, PALETTES, parseArgs, resolveVariant, suggest } from './palettes'
import { makeScene } from './scene'

async function settings($: EngineInterface): Promise<{ variant: string; isAnimated: boolean }> {
  const stored = resolveVariant(String((await $.store.get('variant')) ?? ''))

  return {
    variant: stored ?? DEFAULT_VARIANT,
    isAnimated: (await $.store.get('animation')) === true,
  }
}

async function apply($: EngineInterface): Promise<string> {
  const { variant, isAnimated } = await settings($)
  const { look, problems } = makeLook(variant, PALETTES[variant]!, isAnimated)
  const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

  if (unpainted !== undefined) {
    $.ui.log(unpainted)
  }
  const set = await $.theme.set(look)
  const name = `${PALETTES[variant]!.label}, animation ${isAnimated ? 'on' : 'off'}`

  return set.isDrawn ? name : `${name} (not drawn here: ${set.reason})`
}

const HELP = [
  'Usage: /dracula [variant] [animation on|off], e.g. /dracula alucard on',
  `Variants: ${Object.keys(PALETTES).join(', ')}`,
].join('\n')

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'dracula',
      description: 'Switch Dracula variant, or turn the animated backdrop on or off',
      argumentHint: '[variant] [animation on|off]',
    })
    await apply($)

    return next(e)
  })

  // A session started in the background has no window at session.start, and the
  // look set there is not drawn when one opens later: set it again on attach.
  on('session.attach', async ($, e, next) => {
    const attached = await next(e)
    await apply($)

    return attached
  })

  on('command.run', { command: 'dracula' }, async ($, e) => {
    const args = parseArgs(e.args)

    if (args.variant !== undefined) {
      const variant = resolveVariant(args.variant)

      if (variant === undefined) {
        return { text: `No Dracula variant named "${args.variant}".\n${HELP}` }
      }
      await $.store.set('variant', variant)
    }

    if (args.animation !== undefined) {
      const { isAnimated } = await settings($)
      await $.store.set('animation', args.animation === 'toggle' ? !isAnimated : args.animation === 'on')
    }
    const now = await apply($)

    return { text: e.args.trim() === '' ? `Now: ${now}\n${HELP}` : `Now: ${now}` }
  })

  // Suggests variant names while the person types after `/dracula`.
  on('prompt.autocomplete', async ($, e, next) => {
    const { suggestions } = await next(e)

    return { suggestions: [...suggestions, ...suggest(e.text, e.token)] }
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    const palette = PALETTES[String(e.props.scene)]

    if (palette === undefined || (e.surface !== 'desktop' && e.surface !== 'mobile')) {
      return next(e)
    }
    const { Svg } = $.ui.resolve(e)

    return <Svg source={makeScene(palette)} alt="A night sky with a crescent moon and bats drifting past" isInteractive />
  })
}
