import { ArrowUpRight, CircleArrowUp, CircleCheck, CircleAlert, LoaderCircle, RefreshCw } from 'lucide-react'
import { Button } from 'react-aria-components'
import { useApp } from '../../context/AppContext'
import type { UpdateInfo } from '../../hooks/useUpdateChecker'
import styles from './UpdatesSection.module.css'

export function UpdatesSection({ update }: { update: UpdateInfo }) {
  const { openURL, version } = useApp()
  const { status, latestVersion, releaseUrl, checkedAt } = update
  const available = status === 'available'
  const checking = status === 'checking'
  const Icon = checking ? LoaderCircle : available ? CircleArrowUp : status === 'current' ? CircleCheck : CircleAlert
  const title = checking ? 'Checking for updates…' : available ? `v${latestVersion} is available` :
    status === 'current' ? 'Up to date' : 'Couldn’t check for updates'
  const time = checkedAt && `${String(checkedAt.getHours()).padStart(2, '0')}:${String(checkedAt.getMinutes()).padStart(2, '0')}`

  return (
    <div className={styles.updates}>
      <div className={styles.state} role="status" aria-live="polite">
        <Icon size={18} strokeWidth={1.75} className={checking ? styles.spin : undefined} aria-hidden="true" />
        <div className={styles.text}>
          <p className={styles.title}>{title}</p>
          <p className={styles.detail}>Installed v{version}{status === 'current' && time ? ` · Checked at ${time}` : ''}</p>
        </div>
      </div>
      {status === 'failed' && <p className={styles.message}>{update.message}</p>}
      {available && <p className={styles.message}>Download and install the new version from GitHub.</p>}
      {available ? (
        <Button className={styles.download} onPress={() => releaseUrl && openURL(releaseUrl)}>
          View release <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
        </Button>
      ) : (
        <Button className={styles.retry} onPress={update.recheck} isDisabled={checking}>
          <RefreshCw size={13} strokeWidth={1.75} aria-hidden="true" />
          {checking ? 'Checking…' : status === 'failed' ? 'Try again' : 'Check again'}
        </Button>
      )}
    </div>
  )
}
