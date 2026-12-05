const RELEASES_URL = 'https://github.com/dony-aep/layers-pane-plus/releases'
export const UPDATE_API_URL = 'https://api.github.com/repos/dony-aep/layers-pane-plus/releases/latest'
const TIMEOUT_MS = 8000

export interface UpdateResult {
  status: 'checking' | 'current' | 'available' | 'failed'
  latestVersion: string | null
  releaseUrl: string | null
  checkedAt: Date | null
  message: string | null
}

export const CHECKING: UpdateResult = {
  status: 'checking', latestVersion: null, releaseUrl: null, checkedAt: null, message: null,
}

function parseVersion(value: unknown): number[] | null {
  if (typeof value !== 'string' || !/^v?\d+\.\d+\.\d+$/.test(value)) return null
  const parts = value.replace(/^v/, '').split('.').map(Number)
  return parts.every(Number.isSafeInteger) ? parts : null
}

/** Stable release versions only. Invalid tags must never announce an update. */
export function isNewer(current: string, latest: string): boolean {
  const a = parseVersion(current)
  const b = parseVersion(latest)
  if (!a || !b) return false
  for (let i = 0; i < 3; i++) {
    if (a[i] !== b[i]) return b[i] > a[i]
  }
  return false
}

/** A public, unauthenticated request. Errors stay in Settings and never block tools. */
export async function checkForUpdates(currentVersion: string): Promise<UpdateResult> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)
  let message = 'Check your connection and try again.'
  try {
    const response = await fetch(UPDATE_API_URL, {
      headers: { Accept: 'application/vnd.github+json' },
      signal: controller.signal,
      cache: 'no-store',
      credentials: 'omit',
    })
    if (response.status === 403 || response.status === 429) {
      message = 'GitHub is limiting requests. Try again later.'
    } else if (response.status === 404) {
      message = 'No published release found on GitHub. Try again later.'
    }
    if (!response.ok) throw new Error('GitHub ' + response.status)
    const data: unknown = await response.json()
    if (!data || typeof data !== 'object' || !('tag_name' in data) ||
        !parseVersion(data.tag_name) || !parseVersion(currentVersion) ||
        ('draft' in data && data.draft) || ('prerelease' in data && data.prerelease)) {
      message = 'GitHub returned an unreadable release. Try again later.'
      throw new Error('Invalid release')
    }
    const tag = data.tag_name as string
    return {
      status: isNewer(currentVersion, tag) ? 'available' : 'current',
      latestVersion: tag.replace(/^v/, ''),
      // Keep the destination on this repository, regardless of other response fields.
      releaseUrl: `${RELEASES_URL}/tag/${encodeURIComponent(tag)}`,
      checkedAt: new Date(),
      message: null,
    }
  } catch {
    return { status: 'failed', latestVersion: null, releaseUrl: null, checkedAt: null, message }
  } finally {
    clearTimeout(timer)
  }
}
