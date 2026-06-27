<template>
  <div v-if="job" class="job-details-page">
    <Header />
    <section class="job-detail-overview">
      <div class="job-short-description">
        <h1 class="job-title">{{ job.title }}</h1>
        <h3 class="job-company">{{ job.company.name }}</h3>
        <p class="job-keywords">
          vor {{ getJobActuality(job.creationDate.seconds) }} · {{ job.place }}
          {{ job.remote ? '| Remote möglich' : '' }}
          {{ job.tags.map((t) => `· ${t[0].toUpperCase()}${t.slice(1)}`).join(' ') }}
        </p>
        <GoodjobsButton theme="red" @click="open = true">Bewerben</GoodjobsButton>
      </div>
      <div class="icons-wrapper">
        <div class="company-logo-wrapper">
          <img v-if="job.company.logoUrl" :src="job.company.logoUrl" alt="company-logo" />
        </div>
        <div v-if="auth.user" class="favorite-icon-wrapper">
          <FavoriteHeart :job="job" />
        </div>
      </div>
    </section>

    <section class="job-detail-description">
      <div
        v-for="(section, i) in job.detailsDescription"
        :key="i"
        class="job-detail-paragraph"
      >
        <h2>{{ section.title }}</h2>
        <ul>
          <li v-for="(point, j) in section.points" :key="j">{{ point }}</li>
        </ul>
      </div>
    </section>

    <div class="bottom-button-wrapper">
      <GoodjobsButton theme="red" @click="open = true">Bewerben</GoodjobsButton>
    </div>

    <v-dialog v-model="open" max-width="500">
      <v-card>
        <v-card-title class="contact-popup-title">Bewerbung per E-Mail</v-card-title>
        <v-card-text class="contact-popup-description">
          Die Company, für die du dich bewerben willst, hat die E-Mail Adresse
          <strong>{{ job.company.email }}</strong> für Bewerbungen hinterlegt.
          Bewirb dich einfach direkt per E-Mail und verweise auch auf goodjobs dabei. Viel Erfolg!
        </v-card-text>
        <v-card-actions>
          <GoodjobsButton theme="black" @click="open = false">Alles klar</GoodjobsButton>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>

  <div v-else class="loading-spinner-wrapper">
    <v-progress-circular indeterminate />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { useJobsStore } from '../stores/jobs'
import { getJobActuality } from '../helpers/formatting'
import Header from '../components/Header.vue'
import GoodjobsButton from '../components/GoodjobsButton.vue'
import FavoriteHeart from '../components/FavoriteHeart.vue'

const auth = useAuthStore()
const jobsStore = useJobsStore()
const router = useRouter()
const open = ref(false)
const job = jobsStore.selectedJob

if (!job) router.replace('/')
</script>

<style lang="scss">
@import '../assets/mixins.scss';

.job-details-page {
  padding-bottom: 50px;
  max-width: 1200px;
  margin: 0 auto;

  .job-detail-overview {
    background: #efede5;
    display: flex;
    flex-direction: column-reverse;
    justify-content: space-between;
    padding: 50px 40px;
    margin: 0 40px 0 50px;
    border-radius: 5px;

    @include respond(tablet) {
      flex-direction: row;
    }

    .job-short-description {
      .job-title {
        font-size: 1.3rem;
        line-height: 1.7rem;
        font-family: Gordita-Bold;

        @include respond(large-tablet) {
          font-size: 1.5rem;
          line-height: 2.2rem;
        }
      }

      .job-company {
        font-size: 1.2rem;
        line-height: 1.5rem;
        font-family: Gordita-Medium;
        margin-bottom: 25px;

        @include respond(large-tablet) {
          font-size: 1.3rem;
          line-height: 1.6rem;
        }
      }

      .job-keywords {
        color: #4d5c66;
        margin-bottom: 30px;
        line-height: 1.5rem;

        @include respond(mobile) {
          padding-right: 50px;
        }
      }
    }

    .icons-wrapper {
      display: flex;
      flex-direction: row-reverse;
      justify-content: flex-end;

      .company-logo-wrapper {
        display: flex;
        align-items: center;
        justify-content: center;
        background: white;
        height: 90px;
        width: 190px;
        border-radius: 5px;
        margin-bottom: 30px;

        @include respond(tablet) {
          margin-bottom: 0;
        }

        img {
          width: 120px;
        }
      }

      .favorite-icon-wrapper {
        display: flex;
        justify-content: center;
        align-items: center;
        height: 90px;
        margin-right: 30px;
      }
    }
  }

  .job-detail-description {
    margin: 80px 40px 0 50px;

    .job-detail-paragraph {
      margin-bottom: 50px;

      h2 {
        font-family: Gordita-Bold;
        font-size: 1.2rem;
        margin-bottom: 20px;
        line-height: 1.7rem;

        @include respond(tablet) {
          line-height: 1.9rem;
          font-size: 1.5rem;
        }
      }

      ul {
        list-style-type: initial;
        margin-left: 20px;

        li {
          margin-bottom: 20px;
          line-height: 1.4rem;
        }
      }
    }
  }

  .bottom-button-wrapper {
    margin-left: 50px;
  }
}

.contact-popup-title {
  padding: 40px 0 20px 0 !important;
  text-align: center !important;
  font-family: Gordita-Bold !important;
}

.contact-popup-description {
  color: black !important;
  font-family: Gordita-Regular !important;
  font-size: 1.2rem !important;
  line-height: 1.5rem !important;
  padding: 0 15px !important;

  strong {
    font-weight: bolder;
  }
}
</style>
