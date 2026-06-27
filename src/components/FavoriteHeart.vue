<template>
  <img
    class="favorite-icon"
    :src="isFavorite ? heartFilled : heartEmpty"
    alt="Favorit"
    @click.stop.prevent="toggleFavorite"
  />
</template>

<script setup>
import { ref } from 'vue'
import heartEmpty from '../img/heart-empty.svg'
import heartFilled from '../img/heart-filled.svg'
import { addUserFavoriteToDb, removeUserFavoriteFromDb } from '../services/services'
import { useJobsStore } from '../stores/jobs'

const props = defineProps({ job: Object })
const jobs = useJobsStore()

const isFavorite = ref(
  jobs.favoriteJobs ? jobs.favoriteJobs.some((f) => f.id === props.job.id) : false
)

async function toggleFavorite() {
  if (isFavorite.value) {
    await removeUserFavoriteFromDb(props.job.id)
    jobs.favoriteJobs = jobs.favoriteJobs.filter((f) => f.id !== props.job.id)
    isFavorite.value = false
  } else {
    await addUserFavoriteToDb(props.job.id)
    jobs.favoriteJobs = jobs.favoriteJobs ? [...jobs.favoriteJobs, props.job] : [props.job]
    isFavorite.value = true
  }
}
</script>

<style lang="scss">
.favorite-icon {
  width: 40px;

  &:hover {
    width: 42px;
    cursor: pointer;
  }
}
</style>
