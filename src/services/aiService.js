import api from './api'

export function analyzeResume(payload) {
  return api.post('/ai/analyze', payload)
}

export function modifyResume(payload) {
  return api.post('/ai/modify', payload)
}

export function generateResume(payload) {
  return api.post('/ai/generate', payload)
}
