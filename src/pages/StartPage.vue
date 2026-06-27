<template>
  <div class="start-page">
    <div class="start-search-top-content">
      <Header />
      <section class="start-page-search">
        <h1>Finde einen Job mit Sinn</h1>
        <h3>Wir bieten dir soziale und nachhaltige Arbeit.</h3>
        <JobSearch />
      </section>
    </div>

    <section v-if="!auth.user" class="start-page-no-user">
      <h2>Das ist GoodJobs</h2>
      <p>
        GoodJobs ist Deutschlands größte Plattform für nachhaltige und soziale
        Jobs. Gemeinsam mit unseren Partnerorganisationen und unserer Community
        möchten wir die Arbeitswelt verändern – weg von reinem Profitstreben,
        hin zu mehr Leidenschaft für das, was zählt: Sinnvolles Handeln für den
        Erhalt unseres Planeten und die Chance auf ein gutes Leben für alle!
      </p>
      <h2>Unsere Vision für die Zukunft</h2>
      <p>
        Wir wünschen uns eine Welt, in der alle Menschen mit ihrem GoodJob etwas
        Gutes bewirken und dabei glücklich und zufrieden sind. Eine Welt, in der
        alle Arbeitgeber nachhaltige Unternehmensziele und eine wertschätzende
        Organisationskultur verfolgen.
      </p>
      <h2>Unsere Mission</h2>
      <p>
        Wir möchten zeigen, dass es diese Jobs wirklich gibt und sie kein Traum
        bleiben müssen. Denn für fast jeden "herkömmlichen" Job gibt es
        mittlerweile ein Gegenstück im Themenfeld der Nachhaltigkeit oder im
        sozialen Bereich. Damit alle nachhaltigen und sozialen Arbeitgeber ihre
        positive Wirkung maximieren können, bieten wir ihnen eine Plattform und
        verhelfen ihnen zu den motiviertesten Mitarbeiter*innen. Wir informieren
        und inspirieren unsere Community regelmäßig mit Inhalten zu Themen wie
        New Work, Nachhaltigkeit im Job und Zukunft der Arbeit. GoodJobs ist
        mehr als eine Jobbörse: Wir bieten eine Perspektive für eine bessere
        Zukunft – für Jobsuchende, Organisationen und uns alle.
      </p>
    </section>

    <section v-if="auth.user" class="start-page-favorites">
      <JobResult title="Deine Job-Favoriten" :jobs="jobs.favoriteJobs" />
      <p v-if="jobs.favoriteJobs && jobs.favoriteJobs.length === 0" class="no-favorites-text">
        Bisher hast du noch keine Favoriten. Beim Anschauen der Jobs kannst du
        auf das Herz-Symbol klicken. Dadurch speicherst du einen Job als
        Favoriten. Durch nochmaliges Klicken auf das Herz-Symbol entfernst du
        diesen Job wieder von deinen Job-Favoriten.
      </p>
    </section>
  </div>
</template>

<script setup>
import { useAuthStore } from '../stores/auth'
import { useJobsStore } from '../stores/jobs'
import Header from '../components/Header.vue'
import JobSearch from '../components/JobSearch.vue'
import JobResult from '../components/JobResult.vue'

const auth = useAuthStore()
const jobs = useJobsStore()
</script>

<style lang="scss">
@import '../assets/mixins.scss';

.start-page {
  .start-search-top-content {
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

    .start-page-search {
      padding: 20px 50px 50px 50px;

      @include respond(large-tablet) {
        padding-right: 250px;
        padding-left: 100px;
      }

      h1 {
        font-family: Gordita-Bold-Italic;
        font-size: 2.5rem;
        line-height: 2.8rem;
        text-transform: uppercase;
        margin-bottom: 20px;

        @include respond(large-tablet) {
          font-size: 5rem;
          line-height: 5.5rem;
        }
      }

      h3 {
        font-size: 1rem;
        font-weight: bold;
        margin-bottom: 60px;

        @include respond(large-tablet) {
          font-size: 1.2rem;
        }
      }
    }
  }

  .no-favorites-text {
    padding: 0 50px;
    font-size: 1.1rem;
    line-height: 1.4rem;
    margin-top: -30px;
  }

  .start-page-no-user {
    padding: 0 50px 50px 50px;

    h2 {
      font-size: 1.8rem;
      font-family: Gordita-Bold;
      margin-bottom: 30px;
      margin-top: 50px;
    }

    p {
      font-size: 1.1rem;
      line-height: 1.4rem;
    }
  }
}
</style>
