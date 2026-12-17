'use client'

import { Input } from '@/components/ui/Input/Input'
import { MetroDataError, parseMetroData, saveMetroData } from '@/src/lib/metroImport'
import { useMetroStore } from '@/store'
import { useTranslations } from 'next-intl'
import { ChangeEvent, DragEvent, useRef, useState } from 'react'
import styles from './UploadJson.module.css'

interface UploadJsonProps {
  onSuccess?: () => void
  onError?: (error: Error) => void
}

type StatusType = 'success' | 'error' | 'info'

interface Status {
  type: StatusType
  message: string
}

export const UploadJson = ({ onSuccess, onError }: UploadJsonProps) => {
  const t = useTranslations('UploadJson')
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState<Status | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const loadData = useMetroStore((state) => state.loadData)

  const translateError = (error: unknown): string => {
    if (error instanceof MetroDataError) {
      return t(`errors.${error.key}`, error.params)
    }
    if (error instanceof Error) {
      return error.message
    }
    return t('errors.unknown')
  }

  const processFile = async (file: File) => {
    if (!file.name.endsWith('.json') && file.type !== 'application/json') {
      throw new MetroDataError('notJson')
    }

    setStatus({ type: 'info', message: t('status.reading') })

    const text = await file.text()
    const metroData = parseMetroData(JSON.parse(text))

    setStatus({ type: 'info', message: t('status.importing') })
    const summary = await saveMetroData(metroData)

    await loadData()

    setStatus({
      type: 'success',
      message: t('status.success', {
        lines: summary.lines,
        stations: summary.stations,
        visuals: summary.visuals,
      }),
    })

    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }

    onSuccess?.()

    setTimeout(() => {
      window.location.reload()
    }, 800)
  }

  const handleFile = async (file: File) => {
    setLoading(true)
    setStatus(null)

    try {
      await processFile(file)
    } catch (error) {
      console.error('Upload failed:', error)
      const message = translateError(error)

      setStatus({
        type: 'error',
        message: t('status.error', { message }),
      })

      onError?.(error instanceof Error ? error : new Error(message))
    } finally {
      setLoading(false)
    }
  }

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return
    await handleFile(file)
  }

  const handleDrop = async (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)

    const file = e.dataTransfer.files[0]
    if (!file) return
    await handleFile(file)
  }

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const buttonTitle = loading
    ? t('button.loading')
    : isDragging
      ? t('button.dragging')
      : t('button.idle')

  const statusClass = status
    ? status.type === 'success'
      ? styles.statusSuccess
      : status.type === 'error'
        ? styles.statusError
        : styles.statusInfo
    : ''

  return (
    <div
      className={styles.wrapper}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <Input
        ref={fileInputRef}
        type="file"
        accept=".json,application/json"
        onChange={handleFileChange}
        disabled={loading}
        className={`${styles.dropzone} ${
          isDragging ? styles.dropzoneDragging : ''
        } ${loading ? styles.dropzoneLoading : ''}`}
      >
        {loading && <span className={styles.spinner} />}
        {buttonTitle}
      </Input>

      {status && <div className={`${styles.status} ${statusClass}`}>{status.message}</div>}

      {isDragging && <div className={styles.dragOverlay}>{t('dragOverlay')}</div>}
    </div>
  )
}
