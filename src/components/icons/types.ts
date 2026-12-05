import type { ComponentType } from 'react'

export interface IconProps {
  size?: number | string
  strokeWidth?: number | string
  className?: string
  'aria-hidden'?: boolean | 'true' | 'false'
}

export type ToolIcon = ComponentType<IconProps>
