import type { ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'
import type { Hex, Palette } from './palettes'

/** Mixes two six-digit hex colors: 0 is `a`, 1 is `b`. */
export function mix(a: string, b: string, amount: number): Hex {
  const channel = (hex: string, at: number) => parseInt(hex.slice(at, at + 2), 16)

  return ('#' +
    [1, 3, 5]
      .map(at => Math.round(channel(a, at) + (channel(b, at) - channel(a, at)) * amount))
      .map(value => value.toString(16).padStart(2, '0'))
      .join('')) as Hex
}

export function makeLook(id: string, p: Palette, isAnimated: boolean): { look: ThemeSetArgs; problems: string[] } {
  const isDark = p.mode === 'dark'
  // Dark: cards step from the background toward the selection color.
  // Light: the page is the darkest surface and cards step toward white.
  const lift = isDark ? p.selection : '#FFFFFF'
  const half = {
    gray: {
      anchors: {
        'surface-0': p.background,
        'surface-1': mix(p.background, lift, isDark ? 0.08 : 0.4),
        'surface-2': mix(p.background, lift, isDark ? 0.16 : 0.8),
        // Menus stay close to the page, or role colors lose contrast on them.
        'surface-3': mix(p.background, lift, isDark ? 0.2 : 0.8),
        'text-primary': p.foreground,
        'text-secondary': mix(p.foreground, p.comment, 0.3),
        // The comment color alone is too faint for body text on most variants.
        'text-muted': mix(p.comment, p.foreground, isDark ? 0.35 : 0.2),
      },
    },
    git: {
      added: p.green,
      removed: p.red,
      modified: p.orange,
      merged: p.purple,
      closed: p.red,
      conflicting: p.yellow,
      draft: mix(p.comment, p.foreground, isDark ? 0.35 : 0.2),
    },
  }
  const { theme, problems } = makeColors({
    label: p.label,
    id: `dracula-${id}`,
    roles: { accent: p.purple, danger: p.red, success: p.green, warning: p.orange, pro: p.pink },
    [p.mode]: half,
    codeTheme: { [p.mode]: 'dracula' },
    only: p.mode,
  })
  theme.inputs[p.mode] = {
    ...theme.inputs[p.mode],
    'bg-user-message': p.selection,
    'text-user-message': p.foreground,
  }

  return {
    look: {
      colors: theme,
      backdrop: isAnimated
        ? { scene: id, glass: { tint: p.background, opacity: 0.82, blur: 10 } }
        : { color: p.background },
    },
    problems,
  }
}
