import api from './api.js'
export const listApplications = (params) => api.get('/applications', { params }).then((res) => res.data.data)
export const getApplication = (id) => api.get(`/applications/${id}`).then((res) => res.data.data)
export const createApplication = (data) => api.post('/applications', data).then((res) => res.data.data.application)
export const updateApplication = (id, data) => api.put(`/applications/${id}`, data).then((res) => res.data.data.application)
export const deleteApplication = (id) => api.delete(`/applications/${id}`)
export const exportApplications = (params) => api.get('/applications/export', { params, responseType: 'blob' })
