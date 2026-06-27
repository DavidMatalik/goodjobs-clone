<template>
  <main class="registration-page">
    <RouterLink to="/">
      <img :src="goodJobsLogo" alt="goodjobs-logo" />
    </RouterLink>
    <h1>Wir freuen uns auf dich. Registrier dich jetzt.</h1>
    <form class="registration-form" @submit.prevent="handleSubmit">
      <v-text-field
        class="email-input-field"
        v-model="email"
        label="E-Mail"
        variant="underlined"
        :error-messages="errors.email"
      />
      <v-text-field
        class="password-input-field"
        v-model="password"
        label="Passwort"
        variant="underlined"
        type="password"
        :error-messages="errors.password"
      />
      <v-text-field
        class="confirm-password-input-field"
        v-model="confirmPassword"
        label="Passwort bestätigen"
        variant="underlined"
        type="password"
        :error-messages="errors.confirmPassword"
      />
      <GoodjobsButton theme="black" type="submit">Register</GoodjobsButton>
    </form>
  </main>
</template>

<script setup>
import { useForm, useField } from 'vee-validate'
import * as yup from 'yup'
import { useToast } from 'vue-toastification'
import { useAuthStore } from '../stores/auth'
import GoodjobsButton from '../components/GoodjobsButton.vue'
import goodJobsLogo from '../img/goodjobs-logo.svg'

const auth = useAuthStore()
const toast = useToast()

const schema = yup.object({
  email: yup.string().email('Ungültige E-Mail').required('E-Mail benötigt'),
  password: yup.string()
    .required('Passwort benötigt')
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])(?=.{8,})/,
      'Muss 8 Zeichen, einen Großbuchstabe, einen Kleinbuchstaben, eine Zahl und ein Sonderzeichen enthalten'
    ),
  confirmPassword: yup.string()
    .required('Passwort benötigt')
    .oneOf([yup.ref('password')], 'Passwörter müssen gleich sein'),
})

const { handleSubmit: validate, errors, resetForm } = useForm({ validationSchema: schema })
const { value: email } = useField('email')
const { value: password } = useField('password')
const { value: confirmPassword } = useField('confirmPassword')

const handleSubmit = validate((values) => {
  auth.register(values.email, values.password)
    .then(() => toast('Dein Account wurde erfolgreich angelegt!'))
    .catch(() => {
      resetForm()
      toast.error('Leider gab es einen Fehler bei deinem Registrations-Versuch')
    })
})
</script>

<style lang="scss">
@import '../assets/mixins.scss';

.registration-page {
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
    font-size: 1.5rem;
    font-family: 'Gordita-Bold';
    line-height: 2rem;
    width: 300px;
    margin-bottom: 40px;

    @include respond(mobile) {
      width: 400px;
    }
  }

  .registration-form {
    display: flex;
    flex-direction: column;
    width: 300px;

    @include respond(mobile) {
      width: 400px;
    }

    .email-input-field {
      margin-bottom: 30px;
    }

    .password-input-field {
      margin-bottom: 30px;
    }

    .confirm-password-input-field {
      margin-bottom: 60px;
    }
  }
}
</style>
