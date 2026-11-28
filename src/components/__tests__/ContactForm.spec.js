import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
import { useLocaleStore } from '@/stores/locale.js'
import ContactForm from '@/components/ContactForm.vue'

beforeEach(() => {
  localStorage.setItem('locale', 'en')
})

function mountForm() {
  return mount(ContactForm, { global: { plugins: [createPinia()] } })
}

describe('ContactForm accessibility', () => {
  it('associates every field with a label via for/id', () => {
    const wrapper = mountForm()
    const fields = wrapper.findAll('input, textarea')
    expect(fields.length).toBe(5)
    fields.forEach((field) => {
      const id = field.attributes('id')
      expect(id).toBeTruthy()
      expect(wrapper.find(`label[for="${id}"]`).exists()).toBe(true)
    })
  })

  it('marks an invalid email with aria-invalid and aria-describedby', async () => {
    const wrapper = mountForm()
    const email = wrapper.find('input[type="email"]')
    await email.setValue('not-an-email')
    await email.trigger('blur')
    expect(email.attributes('aria-invalid')).toBe('true')
    const describedBy = email.attributes('aria-describedby')
    expect(describedBy).toBeTruthy()
    expect(wrapper.find(`#${describedBy}`).text()).toBe('Invalid email format')
  })

  it('clears aria-invalid when the field becomes valid', async () => {
    const wrapper = mountForm()
    const email = wrapper.find('input[type="email"]')
    await email.setValue('not-an-email')
    await email.trigger('blur')
    expect(email.attributes('aria-invalid')).toBe('true')
    await email.setValue('guest@example.com')
    await email.trigger('blur')
    expect(email.attributes('aria-invalid')).toBe('false')
  })

  it('keeps the submit button type=submit', () => {
    const wrapper = mountForm()
    expect(wrapper.find('button[type="submit"]').exists()).toBe(true)
  })

  it('updates labels when the locale switches', async () => {
    const pinia = createPinia()
    const wrapper = mount(ContactForm, { global: { plugins: [pinia] } })
    expect(wrapper.text()).toContain('Full Name')
    useLocaleStore(pinia).setLocale('id')
    await wrapper.vm.$nextTick()
    expect(wrapper.text()).toContain('Nama Lengkap')
  })
})
