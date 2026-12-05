import type { CSSProperties, ReactNode } from 'react'
import { ToolCell, type ToolCellProps } from './ToolCell'
import styles from '../tabs/tabs.module.css'

export interface SheetTool extends ToolCellProps {
  id: string
  options?: ReactNode
  trigger?: ReactNode
}

export function ToolSheet({ tools, open, toggle, layout = 'pair' }: {
  tools: SheetTool[]
  open?: string | null
  toggle?: (id: string) => void
  layout?: 'pair' | 'creation' | 'layer' | 'comp' | 'delete'
}) {
  const active = tools.findIndex((tool) => tool.id === open && tool.options)
  const owner = tools[active]
  return (
    <div className={`${styles.sheet} ${styles[`${layout}Sheet`] || ''}`}>
      {tools.map(({ id, options, trigger, ...props }, index) => (
        <div key={id} className={styles.slot} style={{ order: index + 1 }}>
          {trigger || <ToolCell {...props} expanded={open === id} optionsId={`options-${id}`}
            onToggle={options && toggle ? () => toggle(id) : undefined} />}
        </div>
      ))}
      {owner && (
        <div id={`options-${owner.id}`} className={styles.well} role="group" aria-label={`${owner.label} options`}
          style={{ '--drawer-order': (Math.floor(active / 2) + 1) * 2, '--drawer-row-order': active + 1 } as CSSProperties}>
          {owner.options}
        </div>
      )}
    </div>
  )
}
