import Vue from 'vue'
import Router from 'vue-router'
import store from '../store'

import Login from '../views/Login.vue'
import Register from '../views/Register.vue'
import Forgot from '../views/ForgotPassword.vue'
import ResumeList from '../views/ResumeList.vue'
import ResumeEditor from '../views/ResumeEditor.vue'

Vue.use(Router)

const router = new Router({
  mode: 'history',
  routes: [
    { path: '/login', name: 'Login', component: Login },
    { path: '/register', name: 'Register', component: Register },
    { path: '/forgot', name: 'Forgot', component: Forgot },
    { path: '/', redirect: '/resumes' },
    { path: '/resumes', name: 'ResumeList', component: ResumeList, meta: { requiresAuth: true } },
    { path: '/resumes/new', name: 'ResumeNew', component: ResumeEditor, meta: { requiresAuth: true } },
    { path: '/resumes/:id/edit', name: 'ResumeEdit', component: ResumeEditor, meta: { requiresAuth: true }, props: true },
  ]
})

router.beforeEach((to, from, next) => {
  const token = store.getters['auth/token']
  if (to.matched.some(r => r.meta.requiresAuth) && !token) {
    next({ name: 'Login' })
  } else {
    next()
  }
})

export default router
