import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import Button from './Button.vue'
import type { ButtonType, ButtonSize, ButtonShape } from './types'

describe('Button Component', () => {
  describe('Rendering', () => {
    it('should render correctly', () => {
      const wrapper = mount(Button)
      expect(wrapper.find('button').exists()).toBe(true)
      expect(wrapper.text()).toBe('Button')
    })

    it('should render with custom text', () => {
      const wrapper = mount(Button, {
        slots: {
          default: 'Custom Text'
        }
      })
      expect(wrapper.text()).toBe('Custom Text')
    })

    it('should have primary type by default', () => {
      const wrapper = mount(Button)
      expect(wrapper.classes()).toContain('bg-primary-500')
    })

    it('should apply different types correctly', () => {
      const types: ButtonType[] = ['primary', 'secondary', 'success', 'warning', 'danger', 'ghost']

      types.forEach((type) => {
        const wrapper = mount(Button, {
          props: { type }
        })
        expect(wrapper.find('button').exists()).toBe(true)
      })
    })

    it('should apply different sizes correctly', () => {
      const sizeMap: Record<ButtonSize, string> = {
        xs: 'text-xs',
        sm: 'text-sm',
        md: 'text-sm',
        lg: 'text-base',
        xl: 'text-lg'
      }

      ;(Object.entries(sizeMap) as [ButtonSize, string][]).forEach(([size, expectedClass]) => {
        const wrapper = mount(Button, {
          props: { size }
        })
        expect(wrapper.classes()).toContain(expectedClass)
      })
    })

    it('should apply different shapes correctly', () => {
      const shapeMap: Record<ButtonShape, string> = {
        rounded: 'rounded-lg',
        pill: 'rounded-full',
        square: 'rounded-none'
      }

      ;(Object.entries(shapeMap) as [ButtonShape, string][]).forEach(([shape, expectedClass]) => {
        const wrapper = mount(Button, {
          props: { shape }
        })
        expect(wrapper.classes()).toContain(expectedClass)
      })
    })

    it('should apply outline variant correctly', () => {
      const wrapper = mount(Button, {
        props: { outline: true }
      })
      expect(wrapper.classes()).toContain('border-2')
      expect(wrapper.classes()).toContain('border-primary-500')
    })

    it('should apply text variant correctly', () => {
      const wrapper = mount(Button, {
        props: { text: true }
      })
      expect(wrapper.classes()).toContain('text-primary-500')
    })

    it('should be disabled when disabled prop is true', () => {
      const wrapper = mount(Button, {
        props: { disabled: true }
      })
      expect(wrapper.attributes('disabled')).toBeDefined()
    })

    it('should have block class when block prop is true', () => {
      const wrapper = mount(Button, {
        props: { block: true }
      })
      expect(wrapper.classes()).toContain('w-full')
    })
  })

  describe('Loading State', () => {
    it('should show loading icon when loading prop is true', () => {
      const wrapper = mount(Button, {
        props: { loading: true }
      })
      expect(wrapper.find('svg.animate-spin').exists()).toBe(true)
    })

    it('should be disabled when loading', () => {
      const wrapper = mount(Button, {
        props: { loading: true }
      })
      expect(wrapper.attributes('disabled')).toBeDefined()
    })
  })

  describe('Events', () => {
    it('should emit click event when clicked', async () => {
      const wrapper = mount(Button)

      await wrapper.trigger('click')

      expect(wrapper.emitted('click')).toBeTruthy()
      expect(wrapper.emitted('click')).toHaveLength(1)
    })

    it('should emit click event with MouseEvent', async () => {
      const wrapper = mount(Button)

      await wrapper.trigger('click')

      const emittedEvents = wrapper.emitted('click')
      expect(emittedEvents).toBeTruthy()
      expect(emittedEvents![0][0]).toBeInstanceOf(MouseEvent)
    })

    it('should NOT emit click when disabled', async () => {
      const wrapper = mount(Button, {
        props: { disabled: true }
      })

      await wrapper.trigger('click')

      expect(wrapper.emitted('click')).toBeFalsy()
    })

    it('should NOT emit click when loading', async () => {
      const wrapper = mount(Button, {
        props: { loading: true }
      })

      await wrapper.trigger('click')

      expect(wrapper.emitted('click')).toBeFalsy()
    })

    it('should handle click handler correctly', async () => {
      const handleClick = vi.fn()
      const wrapper = mount(Button, {
        props: {
          onClick: handleClick
        }
      })

      await wrapper.trigger('click')

      expect(wrapper.emitted('click')).toBeTruthy()
    })
  })

  describe('Slots', () => {
    it('should render default slot content', () => {
      const wrapper = mount(Button, {
        slots: {
          default: 'Click Me'
        }
      })
      expect(wrapper.text()).toBe('Click Me')
    })

    it('should render complex slot content', () => {
      const wrapper = mount(Button, {
        slots: {
          default: '<span class="custom-icon">Icon</span> Text'
        }
      })
      expect(wrapper.find('.custom-icon').exists()).toBe(true)
      expect(wrapper.text()).toContain('Icon')
      expect(wrapper.text()).toContain('Text')
    })

    it('should render default text when no slot provided', () => {
      const wrapper = mount(Button)
      expect(wrapper.text()).toBe('Button')
    })
  })

  describe('Accessibility', () => {
    it('should be a button element', () => {
      const wrapper = mount(Button)
      expect(wrapper.element.tagName).toBe('BUTTON')
    })

    it('should have btn-base class for consistent styling', () => {
      const wrapper = mount(Button)
      expect(wrapper.classes()).toContain('btn-base')
    })
  })
})
