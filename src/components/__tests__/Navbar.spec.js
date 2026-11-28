import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
import { createRouter, createMemoryHistory } from 'vue-router'
import Navbar from '@/components/Navbar.vue'

function makeRouter() {
  return createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', component: { template: '<div />' } },
      { path: '/about', component: { template: '<div />' } },
      { path: '/events', component: { template: '<div />' } },
      { path: '/contact', component: { template: '<div />' } }
    ]
  })
}

async function mountNavbar() {
  const router = makeRouter()
  await router.push('/')
  await router.isReady()
  return mount(Navbar, {
    attachTo: document.body,
    global: { plugins: [createPinia(), router] }
  })
}

describe('Navbar mobile menu', () => {
  it('marks the trigger as a dialog control', async () => {
    const wrapper = await mountNavbar()
    const trigger = wrapper.find('button[aria-expanded]')
    expect(trigger.exists()).toBe(true)
    expect(trigger.attributes('aria-expanded')).toBe('false')
    expect(trigger.attributes('aria-haspopup')).toBe('dialog')
    wrapper.unmount()
  })

  it('sets aria-expanded=true after opening the menu', async () => {
    const wrapper = await mountNavbar()
    const trigger = wrapper.find('button[aria-expanded]')
    await trigger.trigger('click')
    expect(trigger.attributes('aria-expanded')).toBe('true')
    wrapper.unmount()
  })
})
