import { listResumes } from '../../services/resumeService'

const state = {
  items: [],
  total: 0,
  page: 1,
  pageSize: 8,
}

const getters = {
  items: s => s.items,
  total: s => s.total,
}

const mutations = {
  SET_LIST(state, payload) {
    state.items = payload.items
    state.total = payload.total
  },
  SET_PAGE(state, page) {
    state.page = page
  }
}

const actions = {
  async fetchList({ commit, state }) {
    const res = await listResumes({ page: state.page, size: state.pageSize })
    commit('SET_LIST', res.data)
  }
}

export default { namespaced: true, state, getters, mutations, actions }
