import type { IconProps } from './types'

export function TextIcon({ size = 24, strokeWidth = 1.75, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" focusable="false">
      <path d="M4 5h11"/><path d="M9.5 5v14"/><path d="M19 9v10"/><path d="M17.5 9h3"/><path d="M17.5 19h3"/>
    </svg>
  )
}

export function SolidIcon({ size = 24, strokeWidth = 1.75, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" focusable="false">
      <rect x="3" y="3" width="18" height="18" rx="2"/><path d="M4 12.5 12.5 4"/><path d="M4.5 19.5l15-15"/><path d="M11.5 20 20 11.5"/>
    </svg>
  )
}

export function NullIcon({ size = 24, strokeWidth = 1.75, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" focusable="false">
      <rect x="3" y="3" width="18" height="18" rx="1.5"/><circle cx="12" cy="12" r="2.5"/><path d="M12 6v2.5"/><path d="M12 15.5V18"/><path d="M6 12h2.5"/><path d="M15.5 12H18"/>
    </svg>
  )
}

export function LightIcon({ size = 24, strokeWidth = 1.75, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" focusable="false">
      <path d="M9.5 17v-1.2c0-.9-.5-1.6-1.2-2.3a5.5 5.5 0 1 1 7.4 0c-.7.7-1.2 1.4-1.2 2.3V17"/><path d="M9.5 17h5"/><path d="M10.5 20.5h3"/><path d="M3 10h1.5"/><path d="M19.5 10H21"/><path d="m4.9 3.9 1.1 1.1"/><path d="m19.1 3.9-1.1 1.1"/>
    </svg>
  )
}

export function CameraIcon({ size = 24, strokeWidth = 1.75, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" focusable="false">
      <circle cx="6" cy="6.5" r="2"/><circle cx="11" cy="6.5" r="2"/><rect x="2.5" y="10" width="11" height="8" rx="1.5"/><path d="M13.5 12.5l7-3.5v10l-7-3.5"/>
    </svg>
  )
}

export function ShapeIcon({ size = 24, strokeWidth = 1.75, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" focusable="false">
      <path d="M12 3l2.47 6.1 6.56.35-5.1 4.14 1.7 6.36L12 16.4l-5.63 3.55 1.7-6.36-5.1-4.14 6.56-.35Z"/>
    </svg>
  )
}

export function AdjustmentIcon({ size = 24, strokeWidth = 1.75, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18Z" fill="currentColor"/>
    </svg>
  )
}

export function AddMarkerIcon({ size = 24, strokeWidth = 1.75, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" focusable="false">
      <path d="M5 3.5h8v7l-4 4-4-4Z"/><path d="M3 20h18"/><path d="M18.5 4v6"/><path d="M15.5 7h6"/>
    </svg>
  )
}

export function NewCompIcon({ size = 24, strokeWidth = 1.75, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" focusable="false">
      <path d="M14 7.5H4.5a2 2 0 0 0-2 2V18a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4.5"/><path d="M19 2.5v6"/><path d="M16 5.5h6"/>
    </svg>
  )
}

export function FindMarkersIcon({ size = 24, strokeWidth = 1.75, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" focusable="false">
      <path d="M3 19h18"/><path d="M4 6h5v4.5L6.5 13 4 10.5Z"/><circle cx="16" cy="9" r="3.5"/><path d="M18.5 11.5 21 14"/>
    </svg>
  )
}
