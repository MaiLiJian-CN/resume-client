const state = {
  currentId: null,
  content: '',
  isDirty: false,
  lastSavedAt: null,
}

const getters = {
  content: s => s.content,
  isDirty: s => s.isDirty,
}

const mutations = {
  SET_CURRENT(state, id) { state.currentId = id },
  SET_CONTENT(state, content) { state.content = content; state.isDirty = true },
  MARK_SAVED(state) { state.isDirty = false; state.lastSavedAt = Date.now() },
}

const actions = {
}

export default { namespaced: true, state, getters, mutations, actions }
