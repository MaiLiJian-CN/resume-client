import axios from 'axios'

const instance = axios.create({
  baseURL: process.env.VUE_APP_API_BASE_URL || '/api',
  timeout: 20000,
})

// request interceptor: attach token
instance.interceptors.request.use(config => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
}, error => Promise.reject(error))

// response interceptor: handle auth errors globally
instance.interceptors.response.use(response => response, error => {
  if (error.response) {
    const status = error.response.status
    if (status === 401) {
      // clear token and redirect to login
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
  }
  return Promise.reject(error)
})

export default instance
