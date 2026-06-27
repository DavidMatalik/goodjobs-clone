<template>
  <div class="jobs-page">
    <Header />
    <section class="job-search">
      <h1>Such dich glücklich mit GoodJobs!</h1>
      <JobSearch />
    </section>
    <JobResult title="Job-Ergebnisse" :jobs="jobs.searchedJobs" />
  </div>
</template>

<script setup>
import { useJobsStore } from '../stores/jobs'
import Header from '../components/Header.vue'
import JobSearch from '../components/JobSearch.vue'
import JobResult from '../components/JobResult.vue'

const jobs = useJobsStore()
</script>

<style lang="scss">
@import '../assets/mixins.scss';

.jobs-page {
  background: no-repeat
      radial-gradient(
        circle closest-side at 58% 55%,
        rgba(240, 236, 230, 0) 0,
        rgba(240, 236, 230, 0) 13%,
        #f3f0ab 45%,
        #f3f0ab 52%,
        rgba(240, 236, 230, 0) 94%,
        rgba(240, 236, 230, 0) 100%
      ),
    no-repeat linear-gradient(45deg, #f3f0ab, white 40%, #f3f0ab 99%);

  h1 {
    font-size: 1.5rem;
    line-height: 2.2rem;
    font-family: Gordita-Bold;
    margin-bottom: 40px;
  }

  .job-search {
    padding: 0 50px;

    @include respond('mobile') {
      padding: 20px 50px 100px 50px;
    }
  }
}
</style>
