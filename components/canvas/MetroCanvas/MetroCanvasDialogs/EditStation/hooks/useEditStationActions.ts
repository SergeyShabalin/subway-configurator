import { stationsService, visualsService } from '@/src/lib/services'
import type { DeleteScope, StationChanges } from '../types'

export const useEditStationActions = (
  stationId: string | null,
  visualId: string | undefined,
  reloadData: () => Promise<void>
) => {
  const saveChanges = async (changes: StationChanges) => {
    if (!stationId) return

    if (changes.name !== undefined) {
      await stationsService.updateName(stationId, changes.name)
    }

    if (changes.isLabelVisible !== undefined && visualId) {
      await visualsService.updateLabelHidden(visualId, !changes.isLabelVisible)
    }

    await reloadData()
  }

  const deleteStation = async (scope: DeleteScope) => {
    if (!stationId) return

    if (scope.type === 'line') {
      await stationsService.deleteFromLine(scope.stationId)
    } else {
      await stationsService.delete(stationId)
    }

    await reloadData()
  }

  return { saveChanges, deleteStation }
}
