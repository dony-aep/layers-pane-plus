import { useCallback, useEffect, useRef, useState } from 'react'
import { CHECKING, checkForUpdates, type UpdateResult } from '../lib/updates'

export interface UpdateInfo extends UpdateResult {
  recheck: () => void
}

// One check per panel session, including development's StrictMode remount.
// Opening Settings again reuses it; only an explicit retry makes another request.
const checks = new Map<string, Promise<UpdateResult>>()

export function useUpdateChecker(currentVersion: string): UpdateInfo {
  const [result, setResult] = useState<UpdateResult>(CHECKING)
  const [attempt, setAttempt] = useState(0)
  const busy = useRef(true)

  useEffect(() => {
    let active = true
    busy.current = true
    let request = checks.get(currentVersion)
    if (!request) {
      request = checkForUpdates(currentVersion)
      checks.set(currentVersion, request)
    }
    request.then((next) => {
      if (active) {
        busy.current = false
        setResult(next)
      }
    })
    return () => { active = false }
  }, [currentVersion, attempt])

  const recheck = useCallback(() => {
    if (busy.current) return
    busy.current = true
    checks.delete(currentVersion)
    setResult(CHECKING)
    setAttempt((n) => n + 1)
  }, [currentVersion])

  return { ...result, recheck }
}
