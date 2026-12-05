import { Checkbox as AriaCheckbox } from 'react-aria-components'
import { Check } from 'lucide-react'
import styles from './controls.module.css'

interface Props {
  label: string
  isSelected: boolean
  onChange: (selected: boolean) => void
}

export function Checkbox({ label, isSelected, onChange }: Props) {
  return (
    <AriaCheckbox className={styles.checkbox} isSelected={isSelected} onChange={onChange}>
      <span className={styles.box} aria-hidden="true">
        <Check size={11} strokeWidth={1.75} aria-hidden="true" />
      </span>
      <span>{label}</span>
    </AriaCheckbox>
  )
}
