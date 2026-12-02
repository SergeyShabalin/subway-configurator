const VISITOR_STORAGE_KEY = 'analytics-visitor-id'
const SESSION_STORAGE_KEY = 'analytics-session-id'

const toHex = (byte: number) => byte.toString(16).padStart(2, '0')

// randomUUID доступен только в защищённом контексте (https, localhost),
// поэтому для http по локальной сети есть запасной вариант
const createId = (): string =>
  typeof crypto.randomUUID === 'function'
    ? crypto.randomUUID()
    : Array.from(crypto.getRandomValues(new Uint8Array(16)), toHex).join('')

const getOrCreateId = (getStorage: () => Storage, key: string): string => {
  try {
    const storage = getStorage()
    const existing = storage.getItem(key)
    if (existing) return existing

    const id = createId()
    storage.setItem(key, id)
    return id
  } catch {
    return createId()
  }
}

/** Постоянный случайный идентификатор браузера. Не связан с IP и личными данными. */
export const getVisitorId = (): string =>
  getOrCreateId(() => window.localStorage, VISITOR_STORAGE_KEY)

/** Идентификатор сессии: живёт, пока открыта вкладка. */
export const getSessionId = (): string =>
  getOrCreateId(() => window.sessionStorage, SESSION_STORAGE_KEY)
