import { describe, it, expect, vi } from 'vitest'
import { installPointerEventFallback } from './pointerEventFallback'
import { isVirtualPointerEvent } from 'react-aria/private/utils/isVirtualEvent'
import { addWindowFocusTracking, getInteractionModality, isFocusVisible } from 'react-aria/private/interactions/useFocusVisible'

// Node has EventTarget and Event but no DOM. This stub is enough to observe what the
// fallback dispatches. Native (trusted) pointer events cannot be faked from a test.
class FakePointerEvent extends Event {
  constructor(type: string, init: Record<string, unknown>) {
    const { bubbles, cancelable, composed, ...rest } = init
    super(type, { bubbles, cancelable, composed } as EventInit)
    Object.assign(this, rest)
  }
}

function setup() {
  const win = Object.assign(new EventTarget(), { PointerEvent: FakePointerEvent })
  installPointerEventFallback(win as unknown as Window & typeof globalThis)
  const seen: Record<string, unknown>[] = []
  const record = (e: Event) => seen.push(e as unknown as Record<string, unknown>)
  win.addEventListener('pointerdown', record)
  win.addEventListener('pointerup', record)
  const mouse = (type: string, props: Record<string, number>) =>
    win.dispatchEvent(Object.assign(new Event(type), props))
  return { win, seen, mouse }
}

describe('installPointerEventFallback', () => {
  it('re-emits pointerdown with the mouse coordinates and non-zero pressure', () => {
    const { seen, mouse } = setup()
    mouse('mousedown', { clientX: 122, clientY: 186, button: 0, buttons: 1, detail: 1 })
    expect(seen).toHaveLength(1)
    expect(seen[0]).toMatchObject({
      type: 'pointerdown',
      pointerType: 'mouse',
      clientX: 122,
      clientY: 186,
      button: 0,
      width: 2,
      height: 2,
      pressure: 0.5,
    })
  })

  it('re-emits pointerup with zero pressure', () => {
    const { seen, mouse } = setup()
    mouse('mouseup', { clientX: 5, clientY: 6, button: 0, buttons: 0, detail: 1 })
    expect(seen).toHaveLength(1)
    expect(seen[0]).toMatchObject({ type: 'pointerup', pressure: 0 })
  })

  it('keeps re-emitting after its own untrusted pointer events', () => {
    const { seen, mouse } = setup()
    mouse('mousedown', { button: 0, buttons: 1, detail: 1 })
    mouse('mouseup', { button: 0, buttons: 0, detail: 1 })
    mouse('mousedown', { button: 0, buttons: 1, detail: 1 })
    expect(seen.map((e) => e.type)).toEqual(['pointerdown', 'pointerup', 'pointerdown'])
  })

  it.each([0, 1])('keeps both mouse phases non-virtual with detail %i', (detail) => {
    const { seen, mouse } = setup()
    mouse('mousedown', { button: 0, buttons: 1, detail })
    mouse('mouseup', { button: 0, buttons: 0, detail })
    expect(seen).toHaveLength(2)
    for (const event of seen) {
      expect(isVirtualPointerEvent(event as unknown as PointerEvent)).toBe(false)
    }
  })

  it('hides keyboard focus for fallback mouse input and restores it on Tab', () => {
    const { win, mouse } = setup()
    // Share one event target for window/document: no DOM or native focus is simulated.
    // This exercises react-aria's actual modality listeners with the fallback events.
    Object.assign(win, { defaultView: win, readyState: 'complete', HTMLElement: class { focus() {} } })
    vi.stubGlobal('window', win)
    vi.stubGlobal('document', win)
    vi.stubGlobal('PointerEvent', FakePointerEvent)
    const stopTracking = addWindowFocusTracking()
    const tab = () => win.dispatchEvent(Object.assign(new Event('keydown'), { key: 'Tab' }))
    try {
      tab()
      expect(isFocusVisible()).toBe(true)
      mouse('mousedown', { button: 0, buttons: 1, detail: 1 })
      mouse('mouseup', { button: 0, buttons: 0, detail: 1 })
      expect(getInteractionModality()).toBe('pointer')
      expect(isFocusVisible()).toBe(false)
      tab()
      expect(getInteractionModality()).toBe('keyboard')
      expect(isFocusVisible()).toBe(true)
    } finally {
      stopTracking()
      vi.unstubAllGlobals()
    }
  })
})
