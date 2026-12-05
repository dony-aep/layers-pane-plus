import { useMemo } from 'react'
import { useApp } from '../context/AppContext'

/** Serialize an argument into a safe ExtendScript literal (prevents injection). */
const arg = (v: unknown): string => JSON.stringify(v)

export type MarkerTarget = 'layer' | 'comp'

const SUCCESS_MESSAGES: Record<string, string> = {
  createTextLayer: 'Text layer added',
  createSolidLayer: 'Solid added',
  createLight: 'Light added',
  createCamera: 'Camera added',
  createNullObject: 'Null added',
  createShapeLayer: 'Shape layer added',
  createAdjustmentLayer: 'Adjustment layer added',
  deleteLayer: 'Layers deleted',
  duplicateLayer: 'Layers duplicated',
  createLayerSequence: 'Sequence created',
  splitLayersAtCurrentTime: 'Layers split',
  precomposeSelectedLayers: 'Layers precomposed',
  addMarker: 'Marker added',
  removeAllMarkers: 'Markers removed',
}

/**
 * Typed wrapper around the ExtendScript host namespace.
 * UI components call these methods instead of building eval strings by hand.
 */
export function useHost() {
  const { evalScript, reportSuccess } = useApp()

  return useMemo(() => {
    const call = async (name: string, ...args: unknown[]) => {
      const reply = await evalScript(`${name}(${args.map(arg).join(', ')})`)
      if (reply === 'ok' && SUCCESS_MESSAGES[name]) reportSuccess(SUCCESS_MESSAGES[name])
      return reply
    }

    return {
      // Layer creation
      createTextLayer: (text = '') => call('createTextLayer', text),
      createSolidLayer: () => call('createSolidLayer'),
      createLight: () => call('createLight'),
      createCamera: () => call('createCamera'),
      createNullObject: () => call('createNullObject'),
      createShapeLayer: () => call('createShapeLayer'),
      createAdjustmentLayer: () => call('createAdjustmentLayer'),

      // Editing
      deleteLayer: () => call('deleteLayer'),
      duplicateLayer: (effects: boolean, expressions: boolean, copies: number) =>
        call('duplicateLayer', effects, expressions, copies),
      createLayerSequence: () => call('createLayerSequence'),
      splitLayersAtCurrentTime: () => call('splitLayersAtCurrentTime'),
      precomposeSelectedLayers: () => call('precomposeSelectedLayers'),
      addMarker: (target: MarkerTarget, numbered: boolean) => call('addMarker', target, numbered),
      removeAllMarkers: (target: MarkerTarget) => call('removeAllMarkers', target),
      getMarkers: (target: MarkerTarget) => call('getMarkers', target),
      moveMarker: (target: MarkerTarget, index: number, time: number, layerId: number | null = null) =>
        call('moveMarker', target, index, time, layerId),
      moveAllMarkers: (target: MarkerTarget, time: number, layerId: number | null = null) =>
        call('moveAllMarkers', target, time, layerId),
      createNewCompositionNative: () => call('createNewCompositionNative'),
      openCompSettings: () => call('openCompSettings'),
      openLayerSettings: () => call('openLayerSettings'),

      // Misc / settings
      getSettings: (keys: string[]) => call('getSettings', keys),
      saveSetting: (key: string, value: string | boolean | number) =>
        call('saveSetting', key, value),
    }
  }, [evalScript, reportSuccess])
}
