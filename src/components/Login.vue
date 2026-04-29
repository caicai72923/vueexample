<template>
  <div class="login-container">
    <a-card title="Login" class="login-card">
      <a-form :model="formData" layout="vertical">
        <a-form-item label="Username">
          <a-input
            v-model:value="formData.username"
            placeholder="Enter username"
          />
        </a-form-item>
        <a-form-item label="Password">
          <a-input-password
            v-model:value="formData.password"
            placeholder="Enter password"
          />
        </a-form-item>
        <a-form-item>
          <a-button type="primary" block @click="handleLogin">
            Login
          </a-button>
        </a-form-item>
      </a-form>
      <p class="hint-text">
        <strong>Hint:</strong> Username "admin" grants admin privileges
      </p>
    </a-card>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import { login } from '../stores/user'

const router = useRouter()

const formData = reactive({
  username: '',
  password: ''
})

function handleLogin() {
  if (formData.username && formData.password) {
    login(formData.username, formData.password)
    router.push('/main')
  }
}
</script>

<style lang="less" scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.login-card {
  width: 100%;
  max-width: 400px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.hint-text {
  margin-top: 16px;
  font-size: 12px;
  color: #999;
  text-align: center;
}
</style>