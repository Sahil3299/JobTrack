import api from './api.js'

function compactParams(params = {}) {
  return Object.fromEntries(Object.entries(params).filter(([, value]) => value !== '' && value !== null && value !== undefined))
}

export const listApplications = (params) => api.get('/applications', { params: compactParams(params) }).then((res) => res.data.data)
export const getApplication = (id) => api.get(`/applications/${id}`).then((res) => res.data.data)
export const createApplication = (data) => api.post('/applications', data).then((res) => res.data.data.application)
export const updateApplication = (id, data) => api.put(`/applications/${id}`, data).then((res) => res.data.data.application)
export const deleteApplication = (id) => api.delete(`/applications/${id}`)
export const exportApplications = (params) => api.get('/applications/export', { params: compactParams(params), responseType: 'blob' })
