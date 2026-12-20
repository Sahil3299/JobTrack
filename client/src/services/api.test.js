import { describe, expect, it } from 'vitest'
import { normalizeApiBaseUrl } from './api.js'

describe('API base URL normalization', () => {
  it('adds the API path to a bare backend origin', () => {
    expect(normalizeApiBaseUrl('https://jobtrack-api.onrender.com')).toBe('https://jobtrack-api.onrender.com/api')
  })

  it('preserves an existing API path and removes trailing slashes', () => {
    expect(normalizeApiBaseUrl('https://jobtrack-api.onrender.com/api/')).toBe('https://jobtrack-api.onrender.com/api')
  })
})
