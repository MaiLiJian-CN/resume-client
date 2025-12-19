import api from './api'

export function listResumes(params) {
  return api.get('/resumes', { params })
}

export function uploadResume(formData, onUploadProgress) {
  return api.post('/resumes/upload', formData, { headers: { 'Content-Type': 'multipart/form-data' }, onUploadProgress })
}

export function createResume(data) {
  return api.post('/resumes', data)
}

export function getResume(id) {
  return api.get(`/resumes/${id}`)
}

export function updateResume(id, data) {
  return api.put(`/resumes/${id}`, data)
}

export function deleteResume(id) {
  return api.delete(`/resumes/${id}`)
}

export function batchDelete(ids) {
  return api.post('/resumes/batch-delete', { ids })
}

export function exportResume(id, format = 'pdf') {
  return api.get(`/resumes/${id}/export`, { params: { format }, responseType: 'blob' })
}
