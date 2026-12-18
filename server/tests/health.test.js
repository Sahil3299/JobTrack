process.env.NODE_ENV = 'test'
process.env.JWT_SECRET = 'test-secret-for-jobtrack'
const request = require('supertest')
const app = require('../app')

describe('platform safeguards', () => {
  test('reports API health without database access', async () => {
    const response = await request(app).get('/api/health')
    expect(response.status).toBe(200)
    expect(response.body).toEqual({ status: 'ok', service: 'JobTrack API' })
  })
  test('rejects unauthenticated private requests', async () => {
    const response = await request(app).get('/api/applications')
    expect(response.status).toBe(401)
    expect(response.body.success).toBe(false)
  })
  test('validates malformed registration data before persistence', async () => {
    const response = await request(app).post('/api/auth/register').send({ name: '', email: 'invalid', password: 'short' })
    expect(response.status).toBe(400)
    expect(response.body.errors).toEqual(expect.arrayContaining([expect.objectContaining({ field: 'email' })]))
  })
  test('returns a safe JSON 404 response', async () => {
    const response = await request(app).get('/api/not-a-route')
    expect(response.status).toBe(404)
    expect(response.body).toMatchObject({ success: false })
  })
})
