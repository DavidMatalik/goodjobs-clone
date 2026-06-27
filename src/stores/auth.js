import { defineStore } from 'pinia'
import { ref } from 'vue'
import {
  addUserChangeListener,
  loginUserWithEmail,
  loginUserWithGithub,
  registerNewUser,
  sendResetEmail,
  signOutUser,
} from '../services/services'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const loading = ref(true)

  function init() {
    addUserChangeListener(
      (u) => { user.value = u },
      (l) => { loading.value = l }
    )
  }

  async function login(email, password) {
    return loginUserWithEmail(email, password)
  }

  async function loginWithGithub() {
    return loginUserWithGithub()
  }

  async function register(email, password) {
    return registerNewUser(email, password)
  }

  async function resetPassword(email) {
    return sendResetEmail(email)
  }

  async function logout() {
    return signOutUser()
  }

  return { user, loading, init, login, loginWithGithub, register, resetPassword, logout }
})
