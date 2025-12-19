import { login as apiLogin, getProfile } from '../../services/authService'

const state = {
  token: localStorage.getItem('token') || null,
  user: JSON.parse(localStorage.getItem('user') || 'null'),
}

const getters = {
  token: s => s.token,
  user: s => s.user,
}

const mutations = {
  SET_TOKEN(state, token) {
    state.token = token
    if (token) localStorage.setItem('token', token)
    else localStorage.removeItem('token')
  },
  SET_USER(state, user) {
    state.user = user
    if (user) localStorage.setItem('user', JSON.stringify(user))
    else localStorage.removeItem('user')
  }
}

const actions = {
  async login({ commit }, payload) {
    const res = await apiLogin(payload)
    const token = res.data.token
    commit('SET_TOKEN', token)
    // fetch profile
    try {
      const profileRes = await getProfile()
      commit('SET_USER', profileRes.data)
    } catch (e) {
      // ignore
    }
  },
  logout({ commit }) {
    commit('SET_TOKEN', null)
    commit('SET_USER', null)
  }
}

export default { namespaced: true, state, getters, mutations, actions }
