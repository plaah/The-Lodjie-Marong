import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { buttonVariants } from '@/components/ui/button/index.js'
import Button from '@/components/ui/button/Button.vue'

describe('buttonVariants Lodjie variants', () => {
  it('produces the brand variant classes', () => {
    const classes = buttonVariants({ variant: 'brand', size: 'default' })
    expect(classes).toContain('bg-deep-forest')
    expect(classes).toContain('text-cream')
    expect(classes).toContain('font-label')
    expect(classes).toContain('uppercase')
    expect(classes).toContain('tracking-[0.2em]')
  })

  it('produces the outline variant classes', () => {
    const classes = buttonVariants({ variant: 'outline' })
    expect(classes).toContain('border-2')
    expect(classes).toContain('border-deep-forest')
    expect(classes).toContain('hover:bg-deep-forest')
  })

  it('produces the light and hero variants', () => {
    expect(buttonVariants({ variant: 'light' })).toContain('bg-cream')
    expect(buttonVariants({ variant: 'hero' })).toContain('border-sage-wash')
  })

  it('supports the sm size used by the navbar', () => {
    expect(buttonVariants({ variant: 'brand', size: 'sm' })).toContain('px-6')
  })
})

describe('Button rendered classes (cn() end-to-end)', () => {
  const cases = [
    ['brand', 'text-cream'],
    ['outline', 'text-deep-forest'],
    ['light', 'text-deep-forest'],
    ['hero', 'text-sage-wash'],
  ]

  it.each(cases)('renders %s with its CTA color and custom font size', (variant, color) => {
    const wrapper = mount(Button, { props: { variant } })
    const classes = wrapper.classes()
    expect(classes).toContain(color)
    expect(classes).toContain('text-label')
    expect(classes).not.toContain('text-sm')
    wrapper.unmount()
  })
})
