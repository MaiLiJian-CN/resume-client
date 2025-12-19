import api from './api'

export function login({ username, password }) {
  return api.post('/auth/login', { username, password })
}

export function register(payload) {
  return api.post('/auth/register', payload)
}

export function sendCode({ username, type }) {
  return api.post('/auth/sendCode', { username, type })
}

export function forgotPassword(payload) {
  return api.post('/auth/forgot', payload)
}

export function getProfile() {
  return api.get('/auth/profile')
}
