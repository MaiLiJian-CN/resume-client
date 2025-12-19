<template>
  <div class="auth-page">
    <el-card class="auth-card">
      <h3 class="title">注册</h3>
      <el-form :model="form" :rules="rules" ref="form" label-position="top">
        <el-form-item label="用户名（手机号/邮箱）" prop="username">
          <el-input v-model="form.username" autocomplete="off" />
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input type="password" v-model="form.password" show-password />
        </el-form-item>
        <el-form-item label="确认密码" prop="confirm">
          <el-input type="password" v-model="form.confirm" show-password />
        </el-form-item>
        <el-form-item label="验证码" prop="code">
          <el-input v-model="form.code" style="width:60%" />
          <el-button style="margin-left:8px" :disabled="sending || countdown>0" @click="sendCode">{{ countdown>0? countdown+'s' : '获取验证码' }}</el-button>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" :loading="loading" @click="onSubmit" style="width:100%">注册</el-button>
        </el-form-item>
        <div style="text-align:center">
          <el-link @click="goLogin">返回登录</el-link>
        </div>
      </el-form>
    </el-card>
  </div>
</template>

<script>
import { register, sendCode } from '../services/authService'
export default {
  data() {
    return {
      form: { username: '', password: '', confirm: '', code: '' },
      loading: false,
      sending: false,
      countdown: 0,
      rules: {
        username: [{ required: true, message: '请输入用户名', trigger: 'blur' }, { type: 'string', min: 3, message: '请输入正确用户名', trigger: 'blur' }],
        password: [{ required: true, message: '请输入密码', trigger: 'blur' }, { min: 6, max: 16, message: '密码6-16位', trigger: 'blur' }],
        confirm: [{ required: true, message: '请确认密码', trigger: 'blur' }, { validator: (rule, value, cb) => { if (value !== this.form.password) cb(new Error('两次密码不一致')); else cb() }, trigger: 'blur' }],
        code: [{ required: true, message: '请输入验证码', trigger: 'blur' }]
      }
    }
  },
  methods: {
    async sendCode() {
      if (!this.form.username) { this.$message.warning('请输入手机号或邮箱'); return }
      this.sending = true
      try {
        await sendCode({ username: this.form.username, type: 'register' })
        this.countdown = 60
        const t = setInterval(() => { this.countdown--; if (this.countdown<=0) { clearInterval(t) } }, 1000)
      } catch (e) {
        this.$message.error('发送验证码失败')
      } finally { this.sending = false }
    },
    async onSubmit() {
      this.$refs.form.validate(async valid => {
        if (!valid) return
        this.loading = true
        try {
          await register(this.form)
          this.$message.success('注册成功，跳转登录')
          this.$router.push({ name: 'Login' })
        } catch (e) {
          this.$message.error((e.response && e.response.data && e.response.data.message) || '注册失败')
        } finally { this.loading = false }
      })
    },
    goLogin() { this.$router.push({ name: 'Login' }) }
  }
}
</script>

<style scoped>
.auth-page { display:flex; height:100vh; align-items:center; justify-content:center; background:#f5f7fa }
.auth-card { width:460px }
.title { text-align:center }
</style>
