import { NumberField, Group, Input, Button } from 'react-aria-components'
import { Minus, Plus } from 'lucide-react'
import styles from './controls.module.css'

interface Props {
  label: string
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
}

export function Counter({ label, value, onChange, min = 0, max = 100 }: Props) {
  return (
    <NumberField
      className={styles.counter}
      aria-label={label}
      value={value}
      minValue={min}
      maxValue={max}
      onChange={(next) => onChange(Number.isNaN(next) ? min : next)}
    >
      <span className={styles.counterLabel}>{label}</span>
      <Group className={styles.stepper}>
        <Button slot="decrement" className={styles.stepBtn}>
          <Minus size={16} strokeWidth={1.75} aria-hidden="true" />
        </Button>
        <Input className={styles.stepInput} />
        <Button slot="increment" className={styles.stepBtn}>
          <Plus size={16} strokeWidth={1.75} aria-hidden="true" />
        </Button>
      </Group>
    </NumberField>
  )
}
