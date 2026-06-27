<template>
  <RouterView />
</template>

<script setup>
import { watch } from 'vue'
import { useAuthStore } from './stores/auth'
import { useJobsStore } from './stores/jobs'
import { getUserFavorites } from './services/services'

const auth = useAuthStore()
const jobs = useJobsStore()

auth.init()

watch(() => auth.user, async (user) => {
  if (user) {
    jobs.favoriteJobs = await getUserFavorites()
  } else {
    jobs.favoriteJobs = null
  }
})
</script>
