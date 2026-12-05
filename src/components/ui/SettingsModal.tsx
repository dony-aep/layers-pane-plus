import { ArrowUpRight, BookOpen, Check, Copy, Globe, Settings, X } from 'lucide-react'
import { useId, useRef, useState } from 'react'
import {
  Button, Dialog, DialogTrigger, Modal, ModalOverlay, Heading,
  Switch,
} from 'react-aria-components'
import { useApp } from '../../context/AppContext'
import { useSettings } from '../../hooks/useSettings'
import type { UpdateInfo } from '../../hooks/useUpdateChecker'
import { UpdatesSection } from './UpdatesSection'
import styles from './SettingsModal.module.css'

const LINK = 'donyaep.vercel.app/'

function Content({ close, update }: { close: () => void; update: UpdateInfo }) {
  const { openURL } = useApp()
  const { values, set, ready } = useSettings({ autoParentLayers: 'false', matchNewLayerDuration: 'false' })
  const [copied, setCopied] = useState(false)
  const linkRef = useRef<HTMLInputElement>(null)
  const id = useId()

  const copy = async () => {
    let ok = false
    try {
      await navigator.clipboard.writeText(LINK)
      ok = true
    } catch {
      // CEP rejects the async clipboard API with NotAllowedError, even on a click (seen on
      // After Effects 2026), so copy from the read-only field instead.
      const input = linkRef.current
      if (input) {
        input.select()
        ok = document.execCommand('copy')
      }
    }
    if (!ok) return
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <>
      <div className={styles.header}>
        <Heading slot="title" className={styles.title}>Settings</Heading>
        <Button className={styles.iconButton} onPress={close} aria-label="Close settings">
          <X size={16} strokeWidth={1.75} aria-hidden="true" />
        </Button>
      </div>

      <div className={styles.body}>
        <section className={styles.section} aria-labelledby={`${id}-creation`}>
          <h3 id={`${id}-creation`} className={styles.sectionTitle}>
            When a layer is selected and you create one
          </h3>
          <div className={styles.sheet}>
            <Switch className={styles.option}
              isSelected={values.autoParentLayers === 'true'} isDisabled={!ready}
              onChange={(selected) => set('autoParentLayers', String(selected))}
              aria-labelledby={`${id}-parent-label`} aria-describedby={`${id}-parent-description`}>
              <span className={styles.optionText}>
                <span id={`${id}-parent-label`} className={styles.optionLabel}>Parent the selection to it</span>
                <span id={`${id}-parent-description`} className={styles.description}>
                  The new layer goes above each selected layer and becomes its parent.
                </span>
              </span>
              <span className={styles.track} aria-hidden="true" />
            </Switch>
            <Switch className={styles.option}
              isSelected={values.matchNewLayerDuration === 'true'} isDisabled={!ready}
              onChange={(selected) => set('matchNewLayerDuration', String(selected))}
              aria-labelledby={`${id}-duration-label`} aria-describedby={`${id}-duration-description`}>
              <span className={styles.optionText}>
                <span id={`${id}-duration-label`} className={styles.optionLabel}>Match its duration</span>
                <span id={`${id}-duration-description`} className={styles.description}>
                  The new layer starts and ends where the selected layer does.
                </span>
              </span>
              <span className={styles.track} aria-hidden="true" />
            </Switch>
          </div>
          <p className={styles.note}>
            Works with every layer type. Changes are saved as you make them.
          </p>
        </section>

        <section className={styles.section} aria-labelledby={`${id}-updates`}>
          <h3 id={`${id}-updates`} className={styles.sectionTitle}>Updates</h3>
          <UpdatesSection update={update} />
        </section>

        <section className={styles.section} aria-labelledby={`${id}-help`}>
          <h3 id={`${id}-help`} className={styles.sectionTitle}>Help</h3>
          <div className={styles.sheet}>
            <Button className={styles.helpLink}
              onPress={() => openURL('https://toolsbydonyaep.vercel.app/extension/layers-pane-plus')}>
              <BookOpen size={16} strokeWidth={1.75} aria-hidden="true" />
              <span className={styles.helpLabel}>Documentation</span>
              <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
            </Button>
            <div className={styles.websiteRow}>
              <Button className={styles.helpLink} onPress={() => openURL(`https://${LINK}`)}>
                <Globe size={16} strokeWidth={1.75} aria-hidden="true" />
                <span className={styles.helpLabel}>donyaep.vercel.app</span>
                <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
              </Button>
              <Button className={styles.iconButton} onPress={copy} aria-label="Copy link">
                {copied
                  ? <Check size={14} strokeWidth={1.75} aria-hidden="true" />
                  : <Copy size={14} strokeWidth={1.75} aria-hidden="true" />}
              </Button>
            </div>
          </div>
          <input ref={linkRef} className={styles.copyInput} value={LINK} readOnly tabIndex={-1} aria-hidden="true" />
        </section>
      </div>

      <div className={styles.footer}>
        <span>Layers Pane Plus {__APP_VERSION__}</span>
        <span>Made by <strong>dony.</strong></span>
      </div>
    </>
  )
}

export function SettingsModal({ update }: { update: UpdateInfo }) {
  return (
    <DialogTrigger>
      <Button className={styles.gear} aria-label={`Open settings${update.status === 'available' ? ', update available' : ''}`}>
        <span className={styles.gearIcon}>
          <Settings size={18} strokeWidth={1.75} aria-hidden="true" />
          {update.status === 'available' && <span className={styles.updateDot} aria-hidden="true" />}
        </span>
        <span>Settings</span>
      </Button>
      <ModalOverlay className={styles.overlay} isDismissable>
        <Modal className={styles.modal}>
          <Dialog className={styles.dialog}>{({ close }) => <Content close={close} update={update} />}</Dialog>
        </Modal>
      </ModalOverlay>
    </DialogTrigger>
  )
}
