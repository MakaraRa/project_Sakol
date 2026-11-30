
import { mount, RouterLinkStub } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import App from '../App.vue'

describe('App', () => {
  it('mounts and renders the Sakol navigation', () => {
    const wrapper = mount(App, {
      global: {
        stubs: {
          RouterLink: RouterLinkStub,
          RouterView: true,
        },
      },
    })

    expect(wrapper.text()).toContain('Sakol')
    expect(wrapper.text()).toContain('Universities')
    expect(wrapper.text()).toContain('Majors')
    expect(wrapper.text()).toContain('Scholarships')
    expect(wrapper.text()).toContain('Saved')
  })
})
