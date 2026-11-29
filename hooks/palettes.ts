// Every Dracula palette, as published at draculatheme.com/spec.

export type Hex = `#${string}`

export type Palette = {
  label: string
  mode: 'light' | 'dark'
  background: Hex
  selection: Hex
  comment: Hex
  foreground: Hex
  cyan: Hex
  green: Hex
  orange: Hex
  pink: Hex
  purple: Hex
  red: Hex
  yellow: Hex
}

const CLASSIC = {
  mode: 'dark',
  foreground: '#F8F8F2',
  cyan: '#8BE9FD',
  green: '#50FA7B',
  orange: '#FFB86C',
  pink: '#FF79C6',
  purple: '#BD93F9',
  red: '#FF5555',
  yellow: '#F1FA8C',
} as const

const ALUCARD = {
  mode: 'light',
  foreground: '#1F1F1F',
  cyan: '#036A96',
  green: '#14710A',
  orange: '#A34D14',
  pink: '#A3144D',
  purple: '#644AC9',
  red: '#CB3A2A',
  yellow: '#846E15',
} as const

export const PALETTES: Record<string, Palette> = {
  dracula: { ...CLASSIC, label: 'Dracula', background: '#282A36', selection: '#44475A', comment: '#6272A4' },
  alucard: { ...ALUCARD, label: 'Alucard', background: '#FFFBEB', selection: '#CFCFDE', comment: '#6C664B' },
}

export const DEFAULT_VARIANT = 'dracula'

export function resolveVariant(text: string): string | undefined {
  const id = text.trim().toLowerCase()

  return id in PALETTES ? id : undefined
}

/**
 * Reads what follows `/dracula`: a variant, an animation switch, or both in any
 * order. `dracula on`, `alucard animated` and `animation off` all work, and a
 * bare `animation` toggles.
 */
export function parseArgs(text: string): { variant?: string; animation?: 'on' | 'off' | 'toggle' } {
  // Punctuation is dropped, so a pasted `dracula | animation on` works too.
  const words = text.toLowerCase().split(/[^a-z0-9-]+/).filter(word => word !== '')
  const rest = words.filter(word => !/^(on|off|animat(ion|ions|ed|e))$/.test(word))
  const names = words.some(word => /^animat/.test(word))
  const animation = words.includes('off')
    ? 'off'
    : words.includes('on') || words.includes('animated') || words.includes('animate')
      ? 'on'
      : names
        ? 'toggle'
        : undefined

  return { ...(rest.length > 0 && { variant: rest.join(' ') }), ...(animation && { animation }) }
}

/** Typeahead rows for the word being typed after `/dracula`: variants first, then the switch. */
export function suggest(text: string, token: string): { text: string; description: string }[] {
  if (!/^\/dracula\s/.test(text)) {
    return []
  }
  const typed = token.toLowerCase()
  const rows = [
    ...Object.entries(PALETTES).map(([id, palette]) => ({ text: id, description: `${palette.label} (${palette.mode})` })),
    { text: 'animation', description: 'Animated backdrop: follow with on or off' },
    { text: 'on', description: 'Animation on' },
    { text: 'off', description: 'Animation off' },
  ]

  return rows.filter(row => row.text.startsWith(typed) && row.text !== typed)
}
