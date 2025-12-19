import Vue from 'vue'
import Vuex from 'vuex'

import auth from './modules/auth'
import resumes from './modules/resumes'
import editor from './modules/editor'

Vue.use(Vuex)

export default new Vuex.Store({
  modules: {
    auth,
    resumes,
    editor,
  }
})
