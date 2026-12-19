import { beforeEach, describe, expect, it, vi } from 'vitest'
import api from './api.js'
import { exportApplications, listApplications } from './application.service.js'

vi.mock('./api.js', () => ({ default: { get: vi.fn() } }))

describe('application query serialization', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    api.get.mockResolvedValue({ data: { data: { applications: [], pagination: {} } } })
  })

  it('omits empty filter values while retaining active search and paging values', async () => {
    const result = await listApplications({
      search: 'hack',
      status: '',
      priority: '',
      employmentType: '',
      workArrangement: '',
      sort: 'newest',
      page: 1,
      limit: 12
    })

    expect(api.get).toHaveBeenCalledWith('/applications', {
      params: { search: 'hack', sort: 'newest', page: 1, limit: 12 }
    })
    expect(result.applications).toEqual([])
  })

  it('uses the same compact query for CSV export', async () => {
    await exportApplications({ search: '', status: 'Applied', priority: '', sort: 'company' })

    expect(api.get).toHaveBeenCalledWith('/applications/export', {
      params: { status: 'Applied', sort: 'company' },
      responseType: 'blob'
    })
  })
})
