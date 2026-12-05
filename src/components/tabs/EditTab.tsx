import { useState } from 'react'
import { Button } from 'react-aria-components'
import { CopyPlus, Scissors, ChartGantt, SquareStack, Trash2, MonitorCog, Settings2 } from 'lucide-react'
import { AddMarkerIcon, FindMarkersIcon, NewCompIcon } from '../icons/CreationIcons'
import { ToolCell } from '../ui/ToolCell'
import { ToolSheet } from '../ui/ToolSheet'
import { Checkbox } from '../ui/Checkbox'
import { Counter } from '../ui/Counter'
import { RadioRow } from '../ui/RadioRow'
import { MarkersTool } from '../ui/MarkersTool'
import { useHost, type MarkerTarget } from '../../hooks/useHost'
import { useSettings } from '../../hooks/useSettings'
import { toolSummary } from '../../lib/toolSummary'
import styles from './tabs.module.css'

export function EditTab() {
  const host = useHost()
  const [open, setOpen] = useState<string | null>(null)
  const [dup, setDup] = useState({ effects: true, expressions: true, copies: 1 })
  const [target, setTarget] = useState<MarkerTarget>('comp')
  const { values, set } = useSettings({
    showDeleteConfirmation: 'true', reverseSequence: 'false', deleteSplitPart: 'false',
    trimDirection: 'left', additionalFrames: '0',
    numberCompMarkers: 'true', numberLayerMarkers: 'false',
  })
  const toggle = (id: string) => setOpen((value) => value === id ? null : id)
  const bool = (key: keyof typeof values) => values[key] === 'true'
  const markerNumberSetting = target === 'comp' ? 'numberCompMarkers' : 'numberLayerMarkers'
  const numbered = bool(markerNumberSetting)

  return (
    <div className={styles.group}>
      <section className={styles.section} aria-labelledby="layer-title">
        <h2 id="layer-title" className={styles.sectionTitle}>Layer</h2>
        <ToolSheet layout="layer" open={open} toggle={toggle} tools={[
          {
            id: 'duplicate', icon: CopyPlus, label: 'Duplicate',
            summary: toolSummary({ tool: 'duplicate', copies: dup.copies }),
            onPress: () => host.duplicateLayer(dup.effects, dup.expressions, dup.copies),
            options: <>
              <Checkbox label="Include effects" isSelected={dup.effects} onChange={(v) => setDup((d) => ({ ...d, effects: v }))} />
              <Checkbox label="Include expressions" isSelected={dup.expressions} onChange={(v) => setDup((d) => ({ ...d, expressions: v }))} />
              <Counter label="Copies" value={dup.copies} min={1} max={100} onChange={(v) => setDup((d) => ({ ...d, copies: v }))} />
            </>,
          },
          {
            id: 'split', icon: Scissors, label: 'Split', onPress: host.splitLayersAtCurrentTime,
            summary: toolSummary({ tool: 'split', deleteSplitPart: bool('deleteSplitPart'), trimDirection: values.trimDirection }),
            options: <>
              <Checkbox label="Auto delete split" isSelected={bool('deleteSplitPart')} onChange={(v) => set('deleteSplitPart', String(v))} />
              {bool('deleteSplitPart') && <>
                <RadioRow label="Trim" value={values.trimDirection} onChange={(v) => set('trimDirection', v)}
                  options={[{ value: 'left', label: 'Trim Left' }, { value: 'right', label: 'Trim Right' }]} />
                <Counter label="Frames" value={Number(values.additionalFrames) || 0} min={0} max={100} onChange={(v) => set('additionalFrames', String(v))} />
              </>}
            </>,
          },
          {
            id: 'sequence', icon: ChartGantt, label: 'Sequence', onPress: host.createLayerSequence,
            summary: toolSummary({ tool: 'sequence', reverseSequence: bool('reverseSequence') }),
            options: <Checkbox label="Reverse order" isSelected={bool('reverseSequence')} onChange={(v) => set('reverseSequence', String(v))} />,
          },
          { id: 'precompose', icon: SquareStack, label: 'Precompose', onPress: host.precomposeSelectedLayers },
        ]} />
      </section>
      <section className={styles.section} aria-labelledby="markers-title">
        <h2 id="markers-title" className={styles.sectionTitle}>Markers</h2>
        <ToolSheet open={open} toggle={toggle} tools={[
          {
            id: 'markers', icon: AddMarkerIcon, label: 'Add marker', onPress: () => host.addMarker(target, numbered),
            summary: toolSummary({ tool: 'marker', target, numbered }),
            options: <>
              <RadioRow label="Target" value={target} onChange={(v) => setTarget(v as MarkerTarget)}
                options={[{ value: 'comp', label: 'Comp' }, { value: 'layer', label: 'Layer' }]} />
              <Checkbox label="Number markers" isSelected={numbered} onChange={(v) => set(markerNumberSetting, String(v))} />
              <Button className={styles.drawerBtn} onPress={() => host.removeAllMarkers(target)}>
                <Trash2 size={16} strokeWidth={1.75} aria-hidden="true" />Remove all markers
              </Button>
            </>,
          },
          { id: 'find', icon: FindMarkersIcon, label: 'Find markers', trigger:
            <MarkersTool target={target}><ToolCell icon={FindMarkersIcon} label="Find markers" /></MarkersTool> },
        ]} />
      </section>
      <section className={styles.section} aria-labelledby="comp-title">
        <h2 id="comp-title" className={styles.sectionTitle}>Comp</h2>
        <ToolSheet layout="comp" tools={[
          { id: 'newcomp', icon: NewCompIcon, label: 'New comp', onPress: host.createNewCompositionNative },
          { id: 'compsettings', icon: MonitorCog, label: 'Comp settings', onPress: host.openCompSettings },
          { id: 'layersettings', icon: Settings2, label: 'Layer settings', onPress: host.openLayerSettings },
        ]} />
      </section>
      <ToolSheet layout="delete" open={open} toggle={toggle} tools={[{
        id: 'delete', icon: Trash2, label: 'Delete layers', horizontal: true, onPress: host.deleteLayer,
        summary: toolSummary({ tool: 'delete', showDeleteConfirmation: bool('showDeleteConfirmation') }),
        options: <Checkbox label="Show confirmation" isSelected={bool('showDeleteConfirmation')} onChange={(v) => set('showDeleteConfirmation', String(v))} />,
      }]} />
    </div>
  )
}
