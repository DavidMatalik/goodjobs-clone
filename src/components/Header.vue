<template>
  <header>
    <nav>
      <RouterLink to="/">
        <img :src="goodjobsLogo" alt="goodjobs logo" />
      </RouterLink>
      <RouterLink class="header-jobs-link" to="/jobs">Jobs</RouterLink>
    </nav>
    <div>
      <span v-if="!auth.loading && auth.user" class="header-logout" @click="handleLogout">
        Logout
      </span>
      <RouterLink v-else-if="!auth.loading" class="header-login" to="/login">
        Login
      </RouterLink>
    </div>
  </header>
</template>

<script setup>
import { useToast } from 'vue-toastification'
import goodjobsLogo from '../img/goodjobs-logo.svg'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()
const toast = useToast()

async function handleLogout() {
  await auth.logout()
  toast('Tschüss, bis bald!')
}
</script>

<style lang="scss">
header {
  display: flex;
  justify-content: space-between;
  font-size: 1rem;
  font-weight: bolder;
  margin-bottom: 80px;
  padding: 30px 50px 0 50px;

  nav {
    img {
      width: 110px;
    }

    .header-jobs-link {
      text-decoration: none;
      color: black;
      margin-left: 30px;
    }

    .header-jobs-link:hover {
      text-decoration: underline;
    }
  }

  .header-login {
    text-decoration: none;
    color: black;
    padding-top: 4px;

    &:hover {
      text-decoration: underline;
    }
  }

  .header-logout {
    text-decoration: none;
    color: black;
    padding-top: 4px;

    &:hover {
      text-decoration: underline;
      cursor: pointer;
    }
  }
}
</style>
