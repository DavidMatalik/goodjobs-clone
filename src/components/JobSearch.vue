<template>
  <form @submit.prevent="handleSubmit">
    <v-text-field
      class="job-input-field"
      v-model="jobTitle"
      label="Jobtitel"
      variant="underlined"
    />
    <div class="search-button-wrapper">
      <GoodjobsButton theme="black" type="submit">Jobs finden</GoodjobsButton>
    </div>
  </form>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { getAllJobs, getMatchingJobs } from '../services/services'
import { useJobsStore } from '../stores/jobs'
import GoodjobsButton from './GoodjobsButton.vue'

const router = useRouter()
const route = useRoute()
const jobs = useJobsStore()
const jobTitle = ref('')

async function handleSubmit() {
  if (route.path !== '/jobs') router.push('/jobs')

  const matchingJobs = await getMatchingJobs(jobTitle.value)
  if (matchingJobs.length >= 1) {
    jobs.jobSearchMatch = true
    jobs.searchedJobs = matchingJobs
  } else {
    jobs.jobSearchMatch = false
    jobs.searchedJobs = await getAllJobs()
  }
}
</script>

<style lang="scss">
@import '../assets/mixins.scss';

form {
  display: flex;
  flex-direction: column;

  @include respond(tablet) {
    flex-direction: row;
    width: 100%;
    max-width: 600px;
  }

  .job-input-field {
    margin-bottom: 30px;
    width: 250px;

    @include respond(tablet) {
      margin-bottom: 50px;
      width: calc(100% - 180px);
    }
  }

  .search-button-wrapper {
    margin-left: 0 !important;

    @include respond(tablet) {
      margin-left: 30px !important;
    }
  }
}
</style>
