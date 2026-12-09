import { useAsyncAction } from '@/components/canvas/shared/useAsyncAction'
import type { ChangeEvent } from 'react'
import { useState } from 'react'
import type { DeleteScope, EditStationData, StationChanges } from '../../types'

interface UseEditStationModalParams {
  station: EditStationData
  initialLabelVisible: boolean
  onClose: () => void
  onSave: (changes: StationChanges) => Promise<void>
  onDelete: (scope: DeleteScope) => Promise<void>
  onSaveError: (error: unknown) => void
  onDeleteError: (error: unknown) => void
  confirmDelete: () => boolean
}

export const useEditStationModal = ({
  station,
  initialLabelVisible,
  onClose,
  onSave,
  onDelete,
  onSaveError,
  onDeleteError,
  confirmDelete,
}: UseEditStationModalParams) => {
  const { stationName: initialName, lineOptions } = station

  const [stationName, setStationName] = useState(initialName)
  const [isLabelVisible, setIsLabelVisible] = useState(initialLabelVisible)
  const [isTransferModalOpen, setIsTransferModalOpen] = useState(false)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)

  const saveAction = useAsyncAction({ onError: onSaveError })
  const deleteAction = useAsyncAction({ onError: onDeleteError })

  // Один общий флаг, как раньше: пока идёт сохранение или удаление, всё заблокировано
  const isLoading = saveAction.isLoading || deleteAction.isLoading

  const isNameChanged = stationName !== initialName
  const isLabelChanged = isLabelVisible !== initialLabelVisible

  const isSaveDisabled = isLoading || !stationName.trim() || (!isNameChanged && !isLabelChanged)

  const handleNameChange = (e: ChangeEvent<HTMLInputElement>) => {
    setStationName(e.target.value)
  }

  const handleLabelVisibilityChange = (checked: boolean) => {
    setIsLabelVisible(checked)
  }

  const handleSave = async () => {
    if (isSaveDisabled) return

    const changes: StationChanges = {}
    if (isNameChanged) changes.name = stationName.trim()
    if (isLabelChanged) changes.isLabelVisible = isLabelVisible

    await saveAction.run(async () => {
      await onSave(changes)
      onClose()
    })
  }

  const runDelete = async (scope: DeleteScope) => {
    await deleteAction.run(async () => {
      await onDelete(scope)
      setIsDeleteModalOpen(false)
      onClose()
    })
  }

  const handleDelete = async () => {
    if (lineOptions.length > 1) {
      setIsDeleteModalOpen(true)
      return
    }

    if (!confirmDelete()) return

    await runDelete({ type: 'all' })
  }

  const closeDeleteModal = () => {
    setIsDeleteModalOpen(false)
  }

  const openTransferModal = () => {
    setIsTransferModalOpen(true)
  }

  const closeTransferModal = async () => {
    setIsTransferModalOpen(false)
  }

  return {
    state: {
      stationName,
      isLabelVisible,
      isLoading,
      isSaveDisabled,
      isTransferModalOpen,
      isDeleteModalOpen,
    },
    actions: {
      handleNameChange,
      handleLabelVisibilityChange,
      handleSave,
      handleDelete,
      runDelete,
      closeDeleteModal,
      openTransferModal,
      closeTransferModal,
    },
  }
}
