<template>
  <section class="job-results">
    <h2>{{ title }}</h2>
    <RouterLink
      v-for="job in jobs"
      :key="job.id"
      to="/job-details"
      class="job-details-link"
      @click="selectJob(job)"
    >
      <div class="job-result">
        <div class="logo-description-wrapper">
          <div class="logo-wrapper">
            <img v-if="job.company.logoUrl" :src="job.company.logoUrl" alt="Logo" />
          </div>
          <div class="job-description">
            <p class="job-place">{{ job.place }}{{ job.remote ? ' | Remote möglich' : '' }}</p>
            <h3>{{ job.title }}</h3>
            <p class="job-company">{{ job.company.name }}</p>
            <p class="job-age">vor {{ getJobActuality(job.creationDate.seconds) }}</p>
          </div>
        </div>
        <div v-if="auth.user" class="favorite-icon-wrapper">
          <FavoriteHeart :job="job" />
        </div>
      </div>
    </RouterLink>
  </section>
</template>

<script setup>
import { useAuthStore } from '../stores/auth'
import { useJobsStore } from '../stores/jobs'
import { getJobActuality } from '../helpers/formatting'
import FavoriteHeart from './FavoriteHeart.vue'

defineProps({ title: String, jobs: Array })

const auth = useAuthStore()
const jobsStore = useJobsStore()

function selectJob(job) {
  jobsStore.selectedJob = job
}
</script>

<style lang="scss">
@import '../assets/mixins.scss';

.job-results {
  background: white;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 60px 0;

  h2 {
    font-size: 1.5rem;
    font-family: Gordita-Bold;
    margin-bottom: 20px;
  }

  .job-details-link {
    text-decoration: none;
    color: black;

    .job-result {
      display: flex;
      justify-content: space-between;
      padding: 30px 40px;
      max-width: 800px;
      width: 70vw;
      border: solid 1px black;
      border-radius: 5px;
      margin-bottom: 20px;
      box-shadow: 5px 5px;

      position: relative;
      top: 0;
      left: 0;
      transition: top ease 0.5s, left ease 0.5s;
      &:hover {
        top: -5px;
        left: -5px;
      }

      .logo-description-wrapper {
        display: flex;
        flex-direction: column;

        @include respond('tablet') {
          flex-direction: row;
        }

        .logo-wrapper {
          display: flex;
          align-items: center;
          min-height: 80px;

          img {
            margin-right: 50px;
          }
        }

        .job-description {
          display: flex;
          flex-direction: column;
          justify-content: space-between;

          .job-place {
            font-size: 0.8rem;
            color: grey;
            margin-bottom: 15px;
          }

          h3 {
            font-size: 1.2rem;
            line-height: 1.8rem;
            font-family: Gordita-Bold;
            margin-bottom: 10px;
          }

          .job-age {
            font-size: 0.8rem;
            color: #0dadad;
            margin-top: 20px;
          }
        }
      }

      .favorite-icon-wrapper {
        display: flex;
        justify-content: center;
        align-items: center;
        margin-right: 10px;
      }
    }
  }
}
</style>
