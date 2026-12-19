// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import ApplicationsPage from './ApplicationsPage.jsx'
import { listApplications } from '../services/application.service.js'

vi.mock('../services/application.service.js', () => ({
  createApplication: vi.fn(),
  deleteApplication: vi.fn(),
  exportApplications: vi.fn(),
  listApplications: vi.fn(),
  updateApplication: vi.fn()
}))

const application = {
  _id: '507f1f77bcf86cd799439012',
  company: 'Hack Labs',
  jobTitle: 'Engineer',
  status: 'Applied',
  priority: 'High',
  applicationDate: '2026-12-01',
  workArrangement: 'Remote'
}
const resultWithApplication = {
  applications: [application],
  pagination: { page: 1, pages: 1, total: 1 }
}
const emptyResult = {
  applications: [],
  pagination: { page: 1, pages: 1, total: 0 }
}

function renderPage() {
  return render(<MemoryRouter><ApplicationsPage /></MemoryRouter>)
}

describe('My Applications page', () => {
  afterEach(cleanup)

  beforeEach(() => {
    vi.clearAllMocks()
    listApplications.mockResolvedValue(resultWithApplication)
  })

  it('shows a loading state while the request is pending', () => {
    listApplications.mockReturnValue(new Promise(() => {}))
    renderPage()

    expect(screen.getByText('Loading applications…')).toBeTruthy()
  })

  it('loads search results and shows a useful empty state when none match', async () => {
    renderPage()
    await screen.findByText('Hack Labs')
    listApplications.mockResolvedValue(emptyResult)

    fireEvent.change(screen.getByPlaceholderText('Search company, role, or location'), {
      target: { value: 'hack' }
    })

    await waitFor(() => {
      expect(listApplications).toHaveBeenLastCalledWith(expect.objectContaining({ search: 'hack' }))
    }, { timeout: 2000 })
    expect(await screen.findByText('No applications match')).toBeTruthy()
  })

  it('sends application date range filters and exposes active filters', async () => {
    const { container } = renderPage()
    await screen.findByText('Hack Labs')

    fireEvent.change(container.querySelector('input[name="from"]'), { target: { value: '2026-01-01' } })
    fireEvent.change(container.querySelector('input[name="to"]'), { target: { value: '2026-01-31' } })

    await waitFor(() => {
      expect(listApplications).toHaveBeenLastCalledWith(expect.objectContaining({
        from: '2026-01-01',
        to: '2026-01-31'
      }))
    })
    expect(screen.getByRole('button', { name: /From: 2026-01-01/i })).toBeTruthy()
  })

  it('offers retry for network errors but not request validation errors', async () => {
    listApplications.mockRejectedValueOnce(new Error('Network Error'))
    const { unmount } = renderPage()

    expect(await screen.findByText('Could not load applications. Check your connection and try again.')).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Try again' })).toBeTruthy()
    unmount()

    const validationError = Object.assign(new Error('Invalid request parameters'), {
      response: { status: 400, data: { message: 'Invalid request parameters' } }
    })
    listApplications.mockRejectedValue(validationError)
    renderPage()

    expect(await screen.findByText('Invalid request parameters')).toBeTruthy()
    expect(screen.queryByRole('button', { name: 'Try again' })).toBeNull()
  })
})
