import { expect, it } from 'vitest'
import { toolSummary } from './toolSummary'

it('summarizes singular and plural duplicate counts, including the maximum', () => {
  expect(toolSummary({ tool: 'duplicate', copies: 1 })).toBe('1 copy')
  expect(toolSummary({ tool: 'duplicate', copies: 2 })).toBe('2 copies')
  expect(toolSummary({ tool: 'duplicate', copies: 100 })).toBe('100 copies')
})

it('only shows the trim direction when auto delete is enabled', () => {
  for (const trimDirection of ['left', 'right']) {
    expect(toolSummary({ tool: 'split', deleteSplitPart: false, trimDirection })).toBe('Keeps both')
    expect(toolSummary({ tool: 'split', deleteSplitPart: true, trimDirection })).toBe(`Trims ${trimDirection}`)
  }
})

it('summarizes both sequence orders, marker targets and confirmation states', () => {
  expect(toolSummary({ tool: 'sequence', reverseSequence: false })).toBe('In order')
  expect(toolSummary({ tool: 'sequence', reverseSequence: true })).toBe('Reversed')
  expect(toolSummary({ tool: 'marker', target: 'comp', numbered: true })).toBe('Comp, numbered')
  expect(toolSummary({ tool: 'marker', target: 'comp', numbered: false })).toBe('Comp')
  expect(toolSummary({ tool: 'marker', target: 'layer', numbered: true })).toBe('Layer, numbered')
  expect(toolSummary({ tool: 'marker', target: 'layer', numbered: false })).toBe('Layer')
  expect(toolSummary({ tool: 'delete', showDeleteConfirmation: true })).toBe('Asks first')
  expect(toolSummary({ tool: 'delete', showDeleteConfirmation: false })).toBe('No prompt')
})
