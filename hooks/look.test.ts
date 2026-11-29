import { expect, test } from 'claude-code/testing'

import { makeLook } from './look'
import { PALETTES, resolveVariant } from './palettes'
import { makeScene } from './scene'

test('Desktop paints every variant, still and animated', () => {
  for (const [id, palette] of Object.entries(PALETTES)) {
    for (const isAnimated of [false, true]) {
      const { problems } = makeLook(id, palette, isAnimated)
      expect(problems.filter(line => line.startsWith("Desktop won't paint"))).toEqual([])
    }
    expect(makeScene(palette).length).toBeLessThan(131072)
  }
})

test('names resolve', () => {
  expect(resolveVariant(' Alucard ')).toBe('alucard')
  expect(resolveVariant('nosferatu')).toBe(undefined)
})
