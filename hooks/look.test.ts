import { expect, test } from 'claude-code/testing'

import { makeLook } from './look'
import { PALETTES, parseArgs, resolveVariant, suggest } from './palettes'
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

test('a variant and the animation switch combine in any order', () => {
  expect(parseArgs('')).toEqual({})
  expect(parseArgs('alucard')).toEqual({ variant: 'alucard' })
  expect(parseArgs('dracula on')).toEqual({ variant: 'dracula', animation: 'on' })
  expect(parseArgs('dracula animated')).toEqual({ variant: 'dracula', animation: 'on' })
  expect(parseArgs('animation off alucard')).toEqual({ variant: 'alucard', animation: 'off' })
  expect(parseArgs('Animation')).toEqual({ animation: 'toggle' })
  expect(parseArgs('dracula | animation on')).toEqual({ variant: 'dracula', animation: 'on' })
  expect(parseArgs('nosferatu on')).toEqual({ variant: 'nosferatu', animation: 'on' })
})

test('variant names are suggested only after /dracula', () => {
  expect(suggest('/dracula al', 'al').map(row => row.text)).toEqual(['alucard'])
  expect(suggest('/dracula alucard an', 'an').map(row => row.text)).toEqual(['animation'])
  expect(suggest('/dracula o', 'o').map(row => row.text)).toEqual(['on', 'off'])
  expect(suggest('/dracula alucard', 'alucard')).toEqual([])
  expect(suggest('tell me about dracula al', 'al')).toEqual([])
})
