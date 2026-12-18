import api from './api.js'
export const listInterviews = (params) => api.get('/interviews', { params }).then((res) => res.data.data.interviews)
export const createInterview = (data) => api.post('/interviews', data).then((res) => res.data.data.interview)
export const updateInterview = (id, data) => api.put(`/interviews/${id}`, data).then((res) => res.data.data.interview)
export const deleteInterview = (id) => api.delete(`/interviews/${id}`)
