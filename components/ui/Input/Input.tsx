import type { InputHTMLAttributes, ReactNode, RefObject } from 'react'
import { useId } from 'react'
import styles from './Input.module.css'

type InputType = 'text' | 'email' | 'password' | 'color' | 'file' | 'checkbox'

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  type?: InputType
  label?: string
  children?: ReactNode
  ref?: RefObject<HTMLInputElement | null>
}

const INPUT_CLASSES: Record<InputType, string> = {
  text: styles.input,
  email: styles.input,
  password: styles.input,
  color: styles.colorInput,
  file: styles.fileInput,
  checkbox: styles.checkbox,
}

const Input = ({ type = 'text', label, children, className, ref, ...props }: InputProps) => {
  const inputId = useId()
  const isFile = type === 'file'
  const isCheckbox = type === 'checkbox'

  const inputElement = (
    <input
      id={inputId}
      type={isCheckbox ? 'checkbox' : type}
      className={INPUT_CLASSES[type]}
      ref={ref}
      {...props}
    />
  )

  if (isFile) {
    const wrapperClassName = [styles.fileWrapper, className].filter(Boolean).join(' ')
    return (
      <>
        {label && (
          <label className={styles.label} htmlFor={inputId}>
            {label}
          </label>
        )}
        <label className={wrapperClassName}>
          {inputElement}
          {children}
        </label>
      </>
    )
  }

  if (isCheckbox) {
    const wrapperClassName = [styles.checkboxWrapper, className].filter(Boolean).join(' ')
    return (
      <label className={wrapperClassName} htmlFor={inputId}>
        {inputElement}
        {label && <span className={styles.checkboxLabel}>{label}</span>}
        {children}
      </label>
    )
  }

  return (
    <>
      {label && (
        <label className={styles.label} htmlFor={inputId}>
          {label}
        </label>
      )}
      <input
        id={inputId}
        type={type}
        className={[INPUT_CLASSES[type], className].filter(Boolean).join(' ')}
        ref={ref}
        {...props}
      />
    </>
  )
}

export { Input }
