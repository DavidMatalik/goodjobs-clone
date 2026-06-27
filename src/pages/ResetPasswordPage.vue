<template>
  <main class="reset-page">
    <RouterLink to="/">
      <img :src="goodJobsLogo" alt="goodjobs-logo" />
    </RouterLink>
    <h1>
      Bitte gib die E-Mail Adresse deines Accounts an. Wir werden dir per
      E-Mail Informationen zusenden, wie du dein Passwort zurücksetzen kannst.
    </h1>
    <form class="reset-form" @submit.prevent="handleSubmit">
      <v-text-field
        class="email-input-field"
        v-model="email"
        label="E-Mail"
        variant="underlined"
        :error-messages="errors.email"
      />
      <GoodjobsButton theme="black" type="submit" width="250px">
        Passwort zurücksetzen
      </GoodjobsButton>
    </form>
  </main>
</template>

<script setup>
import { useForm, useField } from 'vee-validate'
import * as yup from 'yup'
import { useRouter } from 'vue-router'
import { useToast } from 'vue-toastification'
import { useAuthStore } from '../stores/auth'
import GoodjobsButton from '../components/GoodjobsButton.vue'
import goodJobsLogo from '../img/goodjobs-logo.svg'

const auth = useAuthStore()
const router = useRouter()
const toast = useToast()

const schema = yup.object({
  email: yup.string().email('Ungültige E-Mail').required('E-Mail benötigt'),
})

const { handleSubmit: validate, errors } = useForm({ validationSchema: schema })
const { value: email } = useField('email')

const handleSubmit = validate((values) => {
  auth.resetPassword(values.email)
    .then(() => {
      router.push('/login')
      toast('E-Mail zum Passwort zurücksetzen gesendet!')
    })
    .catch(() => toast.error('Angegebene E-Mail ist nicht hinterlegt'))
})
</script>

<style lang="scss">
@import '../assets/mixins.scss';

.reset-page {
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 90vh;
  padding-top: 10vh;

  img {
    width: 200px;
    margin-bottom: 40px;
  }

  h1 {
    font-size: 1.1rem;
    font-family: 'Gordita-Bold';
    line-height: 2rem;
    width: 300px;
    margin-bottom: 30px;

    @include respond(mobile) {
      width: 400px;
    }
  }

  .reset-form {
    display: flex;
    flex-direction: column;
    width: 300px;

    @include respond(mobile) {
      width: 400px;
    }

    .email-input-field {
      margin-bottom: 50px;
    }
  }
}
</style>
