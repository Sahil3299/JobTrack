process.env.NODE_ENV = 'test'
process.env.JWT_SECRET = 'test-secret-for-jobtrack'

jest.mock('../models/User', () => ({ findById: jest.fn() }))
jest.mock('../models/Application', () => ({
  find: jest.fn(),
  countDocuments: jest.fn(),
  statuses: ['Applied', 'Under Review', 'Shortlisted', 'Interview Scheduled', 'Interview Completed', 'Offer Received', 'Rejected', 'Withdrawn']
}))

const request = require('supertest')
const jwt = require('jsonwebtoken')
const User = require('../models/User')
const Application = require('../models/Application')
const app = require('../app')

const userId = '507f1f77bcf86cd799439011'
const application = { _id: '507f1f77bcf86cd799439012', company: 'Hack Labs', jobTitle: 'Engineer' }
const query = {
  sort: jest.fn().mockReturnThis(),
  skip: jest.fn().mockReturnThis(),
  limit: jest.fn(),
  lean: jest.fn()
}

function authenticatedRequest(path = '/api/applications') {
  const token = jwt.sign({ sub: userId }, process.env.JWT_SECRET)
  return request(app).get(path).set('Authorization', `Bearer ${token}`)
}

describe('GET /api/applications', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    User.findById.mockResolvedValue({ _id: userId })
    query.sort.mockReturnThis()
    query.skip.mockReturnThis()
    query.limit.mockResolvedValue([application])
    query.lean.mockResolvedValue([application])
    Application.find.mockReturnValue(query)
    Application.countDocuments.mockResolvedValue(1)
  })

  test('accepts the page request with empty search and filter controls', async () => {
    const response = await authenticatedRequest().query({
      search: '',
      status: '',
      priority: '',
      employmentType: '',
      workArrangement: '',
      sort: 'newest',
      page: 1,
      limit: 12
    })

    expect(response.status).toBe(200)
    expect(response.body).toMatchObject({
      success: true,
      data: { applications: [application], pagination: { page: 1, limit: 12, total: 1, pages: 1 } }
    })
    expect(Application.find).toHaveBeenCalledWith({ userId })
  })

  test('applies search to company, job title, and location as literal text', async () => {
    const response = await authenticatedRequest().query({ search: 'hack' })

    expect(response.status).toBe(200)
    expect(Application.find).toHaveBeenCalledWith({
      userId,
      $or: ['company', 'jobTitle', 'location'].map((field) => ({ [field]: { $regex: 'hack', $options: 'i' } }))
    })

    await authenticatedRequest().query({ search: '[' })
    expect(Application.find).toHaveBeenLastCalledWith({
      userId,
      $or: ['company', 'jobTitle', 'location'].map((field) => ({ [field]: { $regex: '\\[', $options: 'i' } }))
    })
  })

  test.each([
    ['status', 'Under Review'],
    ['priority', 'High'],
    ['employmentType', 'Internship'],
    ['workArrangement', 'Remote']
  ])('accepts the %s filter', async (field, value) => {
    const response = await authenticatedRequest().query({ [field]: value })

    expect(response.status).toBe(200)
    expect(Application.find).toHaveBeenCalledWith({ userId, [field]: value })
  })

  test.each([
    ['newest', { applicationDate: -1, createdAt: -1 }],
    ['oldest', { applicationDate: 1 }],
    ['company', { company: 1, jobTitle: 1 }],
    ['status', { status: 1, applicationDate: -1 }]
  ])('supports the %s sort order', async (sort, expectedSort) => {
    const response = await authenticatedRequest().query({ sort })

    expect(response.status).toBe(200)
    expect(query.sort).toHaveBeenCalledWith(expectedSort)
  })

  test('applies application date range filters', async () => {
    const response = await authenticatedRequest().query({ from: '2026-01-01', to: '2026-01-31' })

    expect(response.status).toBe(200)
    expect(Application.find).toHaveBeenCalledWith({
      userId,
      applicationDate: {
        $gte: new Date('2026-01-01'),
        $lte: new Date('2026-01-31T23:59:59.999Z')
      }
    })
  })

  test('combines filters and applies sorting and pagination', async () => {
    Application.countDocuments.mockResolvedValue(5)
    const response = await authenticatedRequest().query({
      search: 'hack',
      status: 'Applied',
      priority: 'High',
      employmentType: 'Full-time',
      workArrangement: 'Hybrid',
      sort: 'company',
      page: 3,
      limit: 2
    })

    expect(response.status).toBe(200)
    expect(Application.find).toHaveBeenCalledWith({
      userId,
      $or: ['company', 'jobTitle', 'location'].map((field) => ({ [field]: { $regex: 'hack', $options: 'i' } })),
      status: 'Applied',
      priority: 'High',
      employmentType: 'Full-time',
      workArrangement: 'Hybrid'
    })
    expect(query.sort).toHaveBeenCalledWith({ company: 1, jobTitle: 1 })
    expect(query.skip).toHaveBeenCalledWith(4)
    expect(query.limit).toHaveBeenCalledWith(2)
    expect(response.body.data.pagination).toEqual({ page: 3, limit: 2, total: 5, pages: 3 })
  })

  test('returns an empty result consistently when there are no matches', async () => {
    query.limit.mockResolvedValue([])
    Application.countDocuments.mockResolvedValue(0)

    const response = await authenticatedRequest().query({ search: 'company-that-does-not-exist' })

    expect(response.status).toBe(200)
    expect(response.body).toMatchObject({
      success: true,
      data: { applications: [], pagination: { total: 0, pages: 1 } }
    })
  })

  test('rejects invalid filters with a clear API error', async () => {
    const response = await authenticatedRequest().query({ status: 'not-a-status' })

    expect(response.status).toBe(400)
    expect(response.body).toMatchObject({
      success: false,
      message: 'Invalid request parameters',
      errors: [expect.objectContaining({ field: 'status' })]
    })
    expect(Application.find).not.toHaveBeenCalled()
  })

  test('validates and applies export filters consistently', async () => {
    const response = await authenticatedRequest('/api/applications/export').query({ search: 'hack' })

    expect(response.status).toBe(200)
    expect(Application.find).toHaveBeenCalledWith({
      userId,
      $or: ['company', 'jobTitle', 'location'].map((field) => ({ [field]: { $regex: 'hack', $options: 'i' } }))
    })
    expect(query.lean).toHaveBeenCalled()
  })

  test('requires authentication and scopes results to the authenticated user', async () => {
    const unauthenticated = await request(app).get('/api/applications')

    expect(unauthenticated.status).toBe(401)
    expect(Application.find).not.toHaveBeenCalled()

    await authenticatedRequest().query({ search: 'hack' })
    expect(Application.find.mock.calls[0][0].userId).toBe(userId)
  })
})
