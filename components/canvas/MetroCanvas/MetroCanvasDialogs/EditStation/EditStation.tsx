'use client'

import { EditStationModal } from './EditStationModal/EditStationModal'
import { useEditStationActions } from './hooks/useEditStationActions'
import { useSelectedStationData } from './hooks/useSelectedStationData'
import { useStationLabelVisibility } from './hooks/useStationLabelVisibility'

interface EditStationProps {
  isOpen: boolean
  stationId: string | null
  onClose: () => void
  reloadData: () => Promise<void>
}

export const EditStation = ({ isOpen, stationId, onClose, reloadData }: EditStationProps) => {
  const station = useSelectedStationData(stationId)
  const isLabelVisible = useStationLabelVisibility(station?.fromVisualId)
  const { saveChanges, deleteStation } = useEditStationActions(
    stationId,
    station?.fromVisualId,
    reloadData
  )

  if (!station) return null

  return (
    <EditStationModal
      key={stationId ?? 'empty'}
      isOpen={isOpen}
      onClose={onClose}
      stationId={stationId}
      station={station}
      initialLabelVisible={isLabelVisible}
      onSave={saveChanges}
      onDelete={deleteStation}
    />
  )
}
