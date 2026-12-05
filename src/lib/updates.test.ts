import { afterEach, describe, expect, it, vi } from 'vitest'
import { checkForUpdates, isNewer, UPDATE_API_URL } from './updates'

afterEach(() => {
  vi.unstubAllGlobals()
  vi.useRealTimers()
})

describe('release versions', () => {
  it.each([
    ['4.1.1', 'v4.2.0', true],
    ['4.9.0', 'v4.10.0', true],
    ['4.9.9', 'v5.0.0', true],
    ['4.2.0', 'v4.2.1', true],
    ['4.2.0', 'v4.2.0', false],
    ['4.2.0', 'v4.1.1', false],
    ['4.2.0', 'release-5.0.0', false],
    ['4.2.0', 'v5.0.0-beta.1', false],
    ['4.2.0', '', false],
    ['invalid', 'v5.0.0', false],
  ])('compares %s to %s', (current, latest, expected) => {
    expect(isNewer(current, latest)).toBe(expected)
  })
})

function reply(data: unknown, status = 200) {
  const fetcher = vi.fn().mockResolvedValue({ ok: status === 200, status, json: async () => data })
  vi.stubGlobal('fetch', fetcher)
  return fetcher
}

describe('GitHub update check', () => {
  it('announces a newer release and keeps the destination on this repository', async () => {
    vi.useFakeTimers()
    const fetcher = reply({ tag_name: 'v4.3.0', html_url: 'https://other.example/download' })
    const result = await checkForUpdates('4.2.0')
    expect(result).toMatchObject({
      status: 'available', latestVersion: '4.3.0',
      releaseUrl: 'https://github.com/dony-aep/layers-pane-plus/releases/tag/v4.3.0', message: null,
    })
    expect(result.checkedAt).toBeInstanceOf(Date)
    expect(fetcher).toHaveBeenCalledWith(UPDATE_API_URL, expect.objectContaining({ credentials: 'omit', cache: 'no-store' }))
    expect(vi.getTimerCount()).toBe(0)
  })

  it.each(['v4.2.0', 'v4.1.1'])('does not offer to downgrade from the installed version to %s', async (tag) => {
    reply({ tag_name: tag })
    expect((await checkForUpdates('4.2.0')).status).toBe('current')
  })

  it.each([null, {}, { tag_name: 43 }, { tag_name: 'release-next' },
    { tag_name: 'v5.0.0-beta.1' }, { tag_name: 'v5.0.0', prerelease: true },
    { tag_name: 'v5.0.0', draft: true }])('does not report malformed, draft or prerelease data as current: %j', async (data) => {
    reply(data)
    expect(await checkForUpdates('4.2.0')).toMatchObject({ status: 'failed', releaseUrl: null, checkedAt: null })
  })

  it.each([403, 429])('explains a GitHub request limit (%s)', async (status) => {
    reply({}, status)
    expect(await checkForUpdates('4.2.0')).toMatchObject({ status: 'failed', message: 'GitHub is limiting requests. Try again later.' })
  })

  it('treats a missing release as a failed check', async () => {
    reply({}, 404)
    expect(await checkForUpdates('4.2.0')).toMatchObject({ status: 'failed', message: 'No published release found on GitHub. Try again later.' })
  })

  it('allows recovery after a network failure', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('offline')))
    expect((await checkForUpdates('4.2.0')).status).toBe('failed')
    reply({ tag_name: 'v4.3.0' })
    expect((await checkForUpdates('4.2.0')).status).toBe('available')
  })

  it('stops waiting after eight seconds', async () => {
    vi.useFakeTimers()
    vi.stubGlobal('fetch', vi.fn((_url, options: RequestInit) => new Promise((_resolve, reject) => {
      options.signal?.addEventListener('abort', () => reject(new Error('aborted')))
    })))
    const request = checkForUpdates('4.2.0')
    await vi.advanceTimersByTimeAsync(8000)
    expect((await request).status).toBe('failed')
    expect(vi.getTimerCount()).toBe(0)
  })
})
