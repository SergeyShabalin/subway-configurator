import { transfersService, type TransferStyle } from '@/src/lib/services/transfers.service'

/** Запись вида перехода в IndexedDB без ожидания: интерфейс уже обновлён в сторе. */
export const persistTransferStyle = (transferId: string, style: TransferStyle) => {
  transfersService
    .updateStyle(transferId, style)
    .catch((error) => console.error('Save transfer style failed:', error))
}
