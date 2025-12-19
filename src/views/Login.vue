<template>
  <div class="login-page">
    <el-card class="login-card">
      <h3 class="title">登录</h3>
      <el-form :model="form" :rules="rules" ref="form" label-position="top">
        <el-form-item label="用户名（手机号/邮箱）" prop="username">
          <el-input v-model="form.username" autocomplete="off" />
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input type="password" v-model="form.password" show-password />
        </el-form-item>
        <el-form-item>
          <el-checkbox v-model="remember">记住用户名</el-checkbox>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" :loading="loading" @click="onSubmit" style="width:100%">登录</el-button>
        </el-form-item>
        <div style="text-align:center">
          <el-link type="primary" @click="goRegister">注册账号</el-link>
          <el-link style="margin-left:16px" @click="goForgot">忘记密码</el-link>
        </div>
      </el-form>
    </el-card>
  </div>
</template>

<script>
import { mapActions } from 'vuex'
export default {
  data() {
    return {
      form: { username: '', password: '' },
      remember: false,
      loading: false,
      rules: {
        username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
        password: [{ required: true, message: '请输入密码', trigger: 'blur' }, { min: 6, message: '密码不能少于6位', trigger: 'blur' }]
      }
    }
  },
  created() {
    const saved = localStorage.getItem('savedUsername')
    if (saved) this.form.username = saved
  },
  methods: {
    ...mapActions('auth', ['login']),
    async onSubmit() {
      this.$refs.form.validate(async valid => {
        if (!valid) return
        this.loading = true
        try {
          await this.login(this.form)
          if (this.remember) localStorage.setItem('savedUsername', this.form.username)
          else localStorage.removeItem('savedUsername')
          this.$router.push({ name: 'ResumeList' })
        } catch (e) {
          this.$message.error((e.response && e.response.data && e.response.data.message) || '登录失败')
        } finally {
          this.loading = false
        }
      })
    },
    goRegister() { this.$router.push({ name: 'Register' }) },
    goForgot() { this.$router.push({ name: 'Forgot' }) }
  }
}
</script>

<style scoped>
.login-page { display:flex; height:100vh; align-items:center; justify-content:center; background:#f5f7fa }
.login-card { width:420px }
.title { text-align:center }
</style>
