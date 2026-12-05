import { Button } from 'react-aria-components'
import { ChevronDown } from 'lucide-react'
import type { ToolIcon } from '../icons/types'
import styles from '../tabs/tabs.module.css'

export interface ToolCellProps {
  icon: ToolIcon
  label: string
  summary?: string
  onPress?: () => void
  onToggle?: () => void
  expanded?: boolean
  optionsId?: string
  horizontal?: boolean
}

export function ToolCell({ icon: Icon, label, summary, onPress, onToggle, expanded, optionsId, horizontal }: ToolCellProps) {
  return (
    <div className={`${styles.cell}${onToggle ? ` ${styles.hasOptions}` : ''}${expanded ? ` ${styles.open}` : ''}${horizontal ? ` ${styles.horizontal}` : ''}`}>
      <Button className={styles.cellButton} onPress={onPress}>
        <Icon size={horizontal ? 20 : 22} strokeWidth={1.75} aria-hidden="true" />
        <span className={styles.cellLabel}>{label}</span>
        {summary && <span className={styles.summary}>{summary}</span>}
      </Button>
      {onToggle && (
        <Button className={styles.corner} aria-label={`${label} options`} aria-expanded={!!expanded}
          aria-controls={expanded ? optionsId : undefined} onPress={onToggle}>
          <ChevronDown size={15} strokeWidth={1.75} aria-hidden="true" />
        </Button>
      )}
    </div>
  )
}
