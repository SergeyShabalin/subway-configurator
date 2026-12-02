import { analyticsEventsRepo } from '@/src/lib/analytics/server/analyticsEvents.repository'
import { resolveCountry } from '@/src/lib/analytics/server/resolveCountry'
import { resolveDeviceType } from '@/src/lib/analytics/server/resolveDeviceType'
import { validateAnalyticsPayload } from '@/src/lib/analytics/server/validatePayload'
import { NextResponse, type NextRequest } from 'next/server'

const respond = (status: number) => new NextResponse(null, { status })

const readBody = async (request: NextRequest): Promise<unknown> => {
  try {
    return await request.json()
  } catch {
    return null
  }
}

export async function POST(request: NextRequest) {
  const payload = validateAnalyticsPayload(await readBody(request))
  if (!payload) return respond(400)

  const deviceType = resolveDeviceType(request.headers.get('user-agent') ?? '')
  if (deviceType === 'bot') return respond(204)

  try {
    await analyticsEventsRepo.insert({
      ...payload,
      country: resolveCountry(request.headers),
      deviceType,
    })
  } catch (error) {
    console.error('Analytics insert failed:', error)
    return respond(500)
  }

  return respond(204)
}
