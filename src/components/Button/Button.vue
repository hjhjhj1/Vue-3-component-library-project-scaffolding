<script setup lang="ts">
import { computed } from 'vue'
import { buttonProps, buttonEmits, type ButtonType, type ButtonSize, type ButtonShape } from './types'

const props = defineProps(buttonProps)
const emit = defineEmits(buttonEmits)

const buttonClasses = computed(() => {
  const baseClass = 'btn-base'

  const sizeClasses: Record<ButtonSize, string> = {
    xs: 'px-2 py-1 text-xs',
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-5 py-2.5 text-base',
    xl: 'px-6 py-3 text-lg'
  }

  const shapeClasses: Record<ButtonShape, string> = {
    rounded: 'rounded-lg',
    pill: 'rounded-full',
    square: 'rounded-none'
  }

  const typeClasses: Record<ButtonType, { default: string; outline: string; text: string }> = {
    primary: {
      default: 'bg-primary-500 text-white hover:bg-primary-600 active:bg-primary-700 focus:ring-primary-500',
      outline: 'border-2 border-primary-500 text-primary-500 hover:bg-primary-50 active:bg-primary-100 focus:ring-primary-500',
      text: 'text-primary-500 hover:bg-primary-50 active:bg-primary-100 focus:ring-primary-500'
    },
    secondary: {
      default: 'bg-gray-500 text-white hover:bg-gray-600 active:bg-gray-700 focus:ring-gray-500',
      outline: 'border-2 border-gray-500 text-gray-500 hover:bg-gray-50 active:bg-gray-100 focus:ring-gray-500',
      text: 'text-gray-500 hover:bg-gray-50 active:bg-gray-100 focus:ring-gray-500'
    },
    success: {
      default: 'bg-green-500 text-white hover:bg-green-600 active:bg-green-700 focus:ring-green-500',
      outline: 'border-2 border-green-500 text-green-500 hover:bg-green-50 active:bg-green-100 focus:ring-green-500',
      text: 'text-green-500 hover:bg-green-50 active:bg-green-100 focus:ring-green-500'
    },
    warning: {
      default: 'bg-yellow-500 text-white hover:bg-yellow-600 active:bg-yellow-700 focus:ring-yellow-500',
      outline: 'border-2 border-yellow-500 text-yellow-500 hover:bg-yellow-50 active:bg-yellow-100 focus:ring-yellow-500',
      text: 'text-yellow-500 hover:bg-yellow-50 active:bg-yellow-100 focus:ring-yellow-500'
    },
    danger: {
      default: 'bg-red-500 text-white hover:bg-red-600 active:bg-red-700 focus:ring-red-500',
      outline: 'border-2 border-red-500 text-red-500 hover:bg-red-50 active:bg-red-100 focus:ring-red-500',
      text: 'text-red-500 hover:bg-red-50 active:bg-red-100 focus:ring-red-500'
    },
    ghost: {
      default: 'bg-transparent text-gray-700 hover:bg-gray-100 active:bg-gray-200 focus:ring-gray-500',
      outline: 'bg-transparent text-gray-700 hover:bg-gray-100 active:bg-gray-200 focus:ring-gray-500',
      text: 'bg-transparent text-gray-700 hover:bg-gray-100 active:bg-gray-200 focus:ring-gray-500'
    }
  }

  const typeClass = props.outline
    ? typeClasses[props.type].outline
    : props.text
    ? typeClasses[props.type].text
    : typeClasses[props.type].default

  const classes = [
    baseClass,
    sizeClasses[props.size],
    shapeClasses[props.shape],
    typeClass,
    props.block ? 'w-full' : ''
  ]

  return classes
})

const handleClick = (evt: MouseEvent) => {
  if (!props.disabled && !props.loading) {
    emit('click', evt)
  }
}
</script>

<template>
  <button
    :class="buttonClasses"
    :disabled="disabled || loading"
    @click="handleClick"
  >
    <span v-if="loading" class="mr-2">
      <svg class="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
    </span>
    <slot>
      <span>Button</span>
    </slot>
  </button>
</template>
