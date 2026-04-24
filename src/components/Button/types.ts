import type { PropType } from 'vue'

export type ButtonType = 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'ghost'

export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

export type ButtonShape = 'rounded' | 'pill' | 'square'

export const buttonProps = {
  type: {
    type: String as PropType<ButtonType>,
    default: 'primary',
    validator: (value: string) =>
      ['primary', 'secondary', 'success', 'warning', 'danger', 'ghost'].includes(value)
  },
  size: {
    type: String as PropType<ButtonSize>,
    default: 'md',
    validator: (value: string) =>
      ['xs', 'sm', 'md', 'lg', 'xl'].includes(value)
  },
  shape: {
    type: String as PropType<ButtonShape>,
    default: 'rounded',
    validator: (value: string) =>
      ['rounded', 'pill', 'square'].includes(value)
  },
  disabled: {
    type: Boolean,
    default: false
  },
  loading: {
    type: Boolean,
    default: false
  },
  block: {
    type: Boolean,
    default: false
  },
  outline: {
    type: Boolean,
    default: false
  },
  text: {
    type: Boolean,
    default: false
  }
} as const

export const buttonEmits = {
  click: (evt: MouseEvent) => evt instanceof MouseEvent
} as const

export type ButtonProps = typeof buttonProps
export type ButtonEmits = typeof buttonEmits
