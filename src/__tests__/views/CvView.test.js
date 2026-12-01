import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { mount } from '@vue/test-utils'
import CvView from '../../views/CvView.vue'

vi.mock('vue-router', () => ({
  useRoute: () => ({ query: {} }),
  useRouter: () => ({ replace: vi.fn() }),
}))

describe('CvView - work experience', () => {
  let wrapper

  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(2026, 10, 20))
    wrapper = mount(CvView, {
      global: { stubs: { 'router-link': { template: '<a><slot /></a>' } } },
    })
  })

  afterEach(() => {
    wrapper.unmount()
    vi.useRealTimers()
  })

  it('shows the latest MIS engineer entry first', () => {
    const [latest, previous] = wrapper.findAll('.cv-timeline-entry')

    expect(latest.find('.cv-job-title').text()).toBe('MIS 工程師')
    expect(latest.find('.cv-job-company').text()).toBe(
      '元健大和直販事業股份有限公司 · 資訊部門'
    )
    expect(latest.find('.cv-job-summary').text()).toBe(
      '負責公司內部系統與網路維運、資安防護，以及內部流程自動化。'
    )
    expect(latest.findAll('.cv-chip').map(chip => chip.text())).toEqual([
      '系統與網路維運',
      '資安與備份',
      '流程自動化',
    ])
    expect(latest.find('.cv-timeline-date').text()).toContain(
      '2026.11 - Present'
    )

    expect(previous.find('.cv-job-company').text()).toBe(
      '瀚霖智動銷售科技有限公司 · 系統維運與安全部門'
    )
    expect(previous.find('.cv-job-summary').exists()).toBe(true)
    expect(previous.findAll('.cv-job-highlights li')).toHaveLength(1)
    expect(previous.findAll('.cv-chip').map(chip => chip.text())).toContain(
      'PHP'
    )
  })
})
