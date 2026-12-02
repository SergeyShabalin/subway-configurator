export type DeviceType = 'desktop' | 'mobile' | 'tablet' | 'bot'

const BOT_PATTERN = /bot|crawl|spider|slurp|headless|lighthouse|preview/i
const TABLET_PATTERN = /ipad|tablet|android(?!.*mobile)/i
const MOBILE_PATTERN = /mobi|iphone|ipod|android/i

export const resolveDeviceType = (userAgent: string): DeviceType => {
  if (BOT_PATTERN.test(userAgent)) return 'bot'
  if (TABLET_PATTERN.test(userAgent)) return 'tablet'
  if (MOBILE_PATTERN.test(userAgent)) return 'mobile'
  return 'desktop'
}
