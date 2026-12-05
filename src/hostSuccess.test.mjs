import { readFileSync } from 'node:fs'
import vm from 'node:vm'
import { describe, expect, it, vi } from 'vitest'

const source = readFileSync(new URL('../public/jsx/scripts.jsx', import.meta.url), 'utf8')
const actions = [
  'createTextLayer', 'createSolidLayer', 'createLight', 'createCamera', 'createNullObject',
  'createShapeLayer', 'createAdjustmentLayer', 'deleteLayer', 'duplicateLayer',
  'createLayerSequence', 'splitLayersAtCurrentTime', 'precomposeSelectedLayers',
  'addMarker', 'removeAllMarkers',
]
const dialogActions = [
  ['createSolidLayer', 2038], ['createLight', 2563], ['createCamera', 2564],
]

function host({ selectedLayers = [], settings = {}, confirm = true, active = true } = {}) {
  class CompItem {}
  const comp = Object.assign(new CompItem(), { selectedLayers, numLayers: selectedLayers.length, time: 1, frameRate: 30, layers: [] })
  const scope = {
    CompItem,
    MarkerValue: class { constructor(comment) { this.comment = comment } },
    alert: vi.fn(),
    confirm: vi.fn(() => confirm),
    app: {
      project: { activeItem: active ? comp : null, numItems: 1 },
      settings: {
        haveSetting: (_section, key) => Object.prototype.hasOwnProperty.call(settings, key),
        getSetting: (_section, key) => settings[key],
      },
      beginUndoGroup: vi.fn(),
      endUndoGroup: vi.fn(),
      executeCommand: vi.fn(),
    },
  }
  vm.createContext(scope)
  vm.runInContext(source, scope)
  return { scope, comp }
}

function markerProperty(comments = []) {
  return {
    numKeys: comments.length,
    keyValue: vi.fn((index) => ({ comment: comments[index - 1] })),
    setValueAtTime: vi.fn(),
  }
}

describe('addMarker numbering', () => {
  it.each([
    ['comp', true, '2'],
    ['comp', false, ''],
    ['layer', true, '2'],
    ['layer', false, ''],
  ])('adds to %s with numbered=%s and comment %j', (target, numbered, comment) => {
    const layerMarkers = markerProperty(['1'])
    const layer = { property: vi.fn(() => layerMarkers) }
    const { scope, comp } = host({ selectedLayers: [layer] })
    comp.markerProperty = markerProperty(target === 'comp' ? ['1', '3'] : ['1', '2', '3'])
    const destination = target === 'comp' ? comp.markerProperty : layerMarkers
    const other = target === 'comp' ? layerMarkers : comp.markerProperty

    expect(scope.addMarker(target, numbered)).toBe('ok')
    expect(destination.setValueAtTime).toHaveBeenCalledExactlyOnceWith(comp.time, expect.objectContaining({ comment }))
    expect(other.setValueAtTime).not.toHaveBeenCalled()
    expect(other.keyValue).not.toHaveBeenCalled()
    if (!numbered) expect(destination.keyValue).not.toHaveBeenCalled()
    if (target === 'layer') expect(layer.property).toHaveBeenCalledExactlyOnceWith('Marker')
    expect(scope.alert).not.toHaveBeenCalled()
    expect(scope.app.beginUndoGroup).toHaveBeenCalledExactlyOnceWith('Add Marker')
    expect(scope.app.endUndoGroup).toHaveBeenCalledOnce()
  })

  it.each([
    [[], 1],
    [['3', '1'], 2],
    [['3', '2'], 1],
    [['3', '1', '2'], 4],
    [['1', '1', '2', '4'], 3],
    [['1', '0', '-2', '2.0', '2 notes', ' 2', '2 ', '', '3'], 2],
    [['01', '002', '3'], 4],
  ])('chooses the first missing positive number from %j', (comments, expected) => {
    const { scope } = host()
    expect(scope.lpNextMarkerNumber(markerProperty(comments))).toBe(expected)
  })

  it.each([undefined, null, 'true', 'false', 0, 1])('keeps legacy defaults for a non-boolean: %s', (numbered) => {
    const layerMarkers = markerProperty(['1'])
    const { scope, comp } = host({ selectedLayers: [{ property: () => layerMarkers }] })
    comp.markerProperty = markerProperty(['1', '3'])
    for (const target of ['comp', 'layer']) {
      const reply = numbered === undefined ? scope.addMarker(target) : scope.addMarker(target, numbered)
      expect(reply).toBe('ok')
    }
    expect(comp.markerProperty.setValueAtTime).toHaveBeenCalledExactlyOnceWith(comp.time, expect.objectContaining({ comment: '2' }))
    expect(layerMarkers.setValueAtTime).toHaveBeenCalledExactlyOnceWith(comp.time, expect.objectContaining({ comment: '' }))
    expect(layerMarkers.keyValue).not.toHaveBeenCalled()
  })

  describe.each([false, true])('validation with numbered=%s', (numbered) => {
    it.each([
      [0, 'No layer selected. Select one layer to add a marker.'],
      [2, 'Multiple layers selected. Select only one layer to add a marker.'],
    ])('keeps the alert and failure reply for %i selected layers', (count, message) => {
      const markers = markerProperty(['1'])
      const selectedLayers = Array.from({ length: count }, () => ({ property: vi.fn(() => markers) }))
      const { scope, comp } = host({ selectedLayers })
      comp.markerProperty = markerProperty()
      expect(scope.addMarker('layer', numbered)).toBeUndefined()
      expect(scope.alert).toHaveBeenCalledExactlyOnceWith(message)
      expect(markers.setValueAtTime).not.toHaveBeenCalled()
      expect(comp.markerProperty.setValueAtTime).not.toHaveBeenCalled()
      for (const layer of selectedLayers) expect(layer.property).not.toHaveBeenCalled()
      expect(scope.app.endUndoGroup).toHaveBeenCalledOnce()
    })
  })
})

describe('host success replies', () => {
  describe.each(dialogActions)('%s native dialog (%i)', (name, command) => {
    it.each([false, true])('reports success only when a layer is created: %s', (created) => {
      const { scope, comp } = host()
      scope.app.executeCommand.mockImplementation(() => { if (created) comp.numLayers++ })
      expect(scope[name]()).toBe(created ? 'ok' : undefined)
      expect(scope.app.executeCommand).toHaveBeenCalledExactlyOnceWith(command)
      expect(scope.app.endUndoGroup).toHaveBeenCalledOnce()
    })

    describe.each([
      { autoParentLayers: 'true' },
      { matchNewLayerDuration: 'true' },
      { autoParentLayers: 'true', matchNewLayerDuration: 'true' },
    ])('per-selection dialogs with %j', (settings) => {
      it.each([
        [false, false], [true, true], [true, false], [false, true],
      ])('reports success if any dialog creates a layer: %s, %s', (first, second) => {
        const layers = [0, 1].map(() => ({
          selected: true, parent: null, inPoint: 2, outPoint: 8, setParentWithJump: vi.fn(),
        }))
        const { scope, comp } = host({ selectedLayers: layers.slice(), settings })
        Object.defineProperty(comp, 'selectedLayers', { get: () => layers.filter((layer) => layer.selected) })
        const outcomes = [first, second]
        scope.app.executeCommand.mockImplementation(() => {
          if (!outcomes.shift()) return
          for (const layer of layers) layer.selected = false
          layers.push({ selected: true, moveBefore: vi.fn() })
          comp.numLayers++
        })
        expect(scope[name]()).toBe(first || second ? 'ok' : undefined)
        expect(comp.numLayers).toBe(2 + Number(first) + Number(second))
        expect(scope.app.executeCommand.mock.calls).toEqual([[command], [command]])
        expect(scope.app.endUndoGroup).toHaveBeenCalledOnce()
        expect(comp.time).toBe(1)
      })
    })
  })

  it.each([false, true])('reports precompose success only when a project item is created: %s', (created) => {
    const { scope, comp } = host({ selectedLayers: [{}] })
    scope.app.executeCommand.mockImplementation(() => { if (created) scope.app.project.numItems++ })
    expect(scope.precomposeSelectedLayers()).toBe(created ? 'ok' : undefined)
    expect(scope.app.executeCommand).toHaveBeenCalledExactlyOnceWith(2071)
    expect(scope.app.endUndoGroup).toHaveBeenCalledOnce()
    expect(comp.numLayers).toBe(1)
  })

  it.each(actions)('%s keeps the missing-composition failure reply', (name) => {
    const { scope } = host({ active: false })
    expect(scope[name]()).toBeUndefined()
    expect(scope.alert).toHaveBeenCalledOnce()
    expect(scope.app.beginUndoGroup).not.toHaveBeenCalled()
  })

  it('only reports deletion after removing the selected layers', () => {
    const selectedLayers = [{ remove: vi.fn() }, { remove: vi.fn() }]
    const cancelled = host({ selectedLayers, confirm: false })
    expect(cancelled.scope.deleteLayer()).toBeUndefined()
    expect(selectedLayers[0].remove).not.toHaveBeenCalled()
    expect(cancelled.scope.app.beginUndoGroup).not.toHaveBeenCalled()

    const accepted = host({ selectedLayers })
    expect(accepted.scope.deleteLayer()).toBe('ok')
    for (const layer of selectedLayers) expect(layer.remove).toHaveBeenCalledOnce()
    expect(accepted.scope.app.endUndoGroup).toHaveBeenCalledOnce()
  })

  it('keeps no-selection failures for delete, duplicate, sequence and precompose', () => {
    for (const name of ['deleteLayer', 'duplicateLayer', 'createLayerSequence', 'precomposeSelectedLayers']) {
      const { scope } = host()
      expect(scope[name]()).toBeUndefined()
      expect(scope.alert).toHaveBeenCalledOnce()
    }
  })

  it('preserves the text helper layer object used to match duration', () => {
    const selected = { inPoint: 2, outPoint: 8 }
    const { scope, comp } = host({ selectedLayers: [selected], settings: { matchNewLayerDuration: 'true' } })
    const setValue = vi.fn()
    const textLayer = { property: () => ({ setValue }), moveBefore: vi.fn() }
    comp.layers.addText = () => textLayer
    expect(scope.createTextLayer('Hello')).toBe('ok')
    expect(setValue).toHaveBeenCalledWith('Hello')
    expect(textLayer.moveBefore).toHaveBeenCalledWith(selected)
    expect(textLayer.inPoint).toBe(2)
    expect(textLayer.outPoint).toBe(8)
  })

  it('reports duplication after selecting the copies', () => {
    const copies = []
    const original = { index: 1, selected: true, duplicate: () => {
      const copy = { selected: false }
      copies.push(copy)
      return copy
    } }
    const { scope } = host({ selectedLayers: [original] })
    expect(scope.duplicateLayer(true, true, 2)).toBe('ok')
    expect(original.selected).toBe(false)
    expect(copies).toHaveLength(2)
    expect(copies.every((copy) => copy.selected)).toBe(true)
  })

  it('keeps marker validation failures and reports successful writes', () => {
    const { scope, comp } = host()
    comp.markerProperty = { numKeys: 0, setValueAtTime: vi.fn(), removeKey: vi.fn() }
    expect(scope.removeAllMarkers('comp')).toBeUndefined()
    expect(scope.addMarker('layer')).toBeUndefined()
    expect(scope.removeAllMarkers('layer')).toBeUndefined()
    expect(scope.addMarker('comp')).toBe('ok')
    expect(comp.markerProperty.setValueAtTime).toHaveBeenCalledOnce()
    comp.markerProperty.numKeys = 3
    expect(scope.removeAllMarkers('comp')).toBe('ok')
    expect(comp.markerProperty.removeKey.mock.calls).toEqual([[3], [2], [1]])
  })

  it('keeps the no-confirmation setting and uses the immediate native creation commands', () => {
    const layer = { remove: vi.fn() }
    const { scope } = host({ selectedLayers: [layer], settings: { showDeleteConfirmation: 'false' }, confirm: false })
    expect(scope.deleteLayer()).toBe('ok')
    expect(scope.confirm).not.toHaveBeenCalled()
    for (const [name, command] of [
      ['createNullObject', 2767], ['createShapeLayer', 3736], ['createAdjustmentLayer', 2279],
    ]) {
      expect(scope[name]()).toBe('ok')
      expect(scope.app.executeCommand).toHaveBeenLastCalledWith(command)
    }
  })
})
