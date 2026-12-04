import type { LineValueSpec } from '@/src/lib/styles/lineValue'
import styles from './LabelStyleTab.module.css'

interface LineRangeFieldProps {
  label: string
  spec: LineValueSpec
  value: number
  disabled?: boolean
  onChange: (value: number) => void
}

export const LineRangeField = ({
  label,
  spec,
  value,
  disabled = false,
  onChange,
}: LineRangeFieldProps) => (
  <div className={styles.field}>
    <span className={styles.label}>{label}</span>
    <input
      type="range"
      className={styles.range}
      min={spec.min}
      max={spec.max}
      step={spec.step}
      value={value}
      disabled={disabled}
      onChange={(e) => onChange(Number(e.target.value))}
    />
  </div>
)
