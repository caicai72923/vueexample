import { reactive } from 'vue'

const state = reactive({
  username: '',
  isAdmin: false,
  isLoggedIn: false
})

export function login(username, password) {
  state.username = username
  state.isAdmin = username === 'admin'
  state.isLoggedIn = true
}

export function logout() {
  state.username = ''
  state.isAdmin = false
  state.isLoggedIn = false
}

export function getUserState() {
  return state
}