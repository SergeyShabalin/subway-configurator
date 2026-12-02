// Порядок важен: первый найденный заголовок побеждает.
// Смена хостинга сводится к правке этого списка
// (Vercel: x-vercel-ip-country, Cloudflare: cf-ipcountry).
const COUNTRY_HEADERS = ['x-vercel-ip-country', 'cf-ipcountry'] as const

const COUNTRY_CODE_PATTERN = /^[A-Z]{2}$/

export const resolveCountry = (headers: Headers): string | null => {
  for (const name of COUNTRY_HEADERS) {
    const value = headers.get(name)?.toUpperCase()
    if (value && COUNTRY_CODE_PATTERN.test(value)) return value
  }

  return null
}
