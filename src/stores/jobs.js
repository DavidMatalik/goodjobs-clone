import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useJobsStore = defineStore('jobs', () => {
  const searchedJobs = ref(null)
  const selectedJob = ref(null)
  const favoriteJobs = ref(null)
  const jobSearchMatch = ref(false)

  return { searchedJobs, selectedJob, favoriteJobs, jobSearchMatch }
})
