<template>
  <main class="login-page">
    <RouterLink to="/">
      <img :src="goodJobsLogo" alt="goodjobs-logo" />
    </RouterLink>
    <h1>Willkommen zurück. <br /> Log dich ein.</h1>
    <div class="register-hint">
      <p>Noch keinen goodJobs Account?</p>
      <RouterLink to="/register">Registrier dich jetzt</RouterLink>
    </div>
    <form class="login-form" @submit.prevent="handleSubmit">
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
      <GoodjobsButton theme="black" width="250px" type="submit">Login</GoodjobsButton>
      <div
        class="github-button-wrapper"
        @mouseenter="githubLogo = githubLogoWhite"
        @mouseleave="githubLogo = githubLogoBlack"
      >
        <GoodjobsButton theme="black" width="250px" type="button" @click="handleGithub">
          <img class="github-logo" :src="githubLogo" alt="Github Logo" />
          Login with Github
        </GoodjobsButton>
      </div>
    </form>
    <RouterLink to="/reset-password">Passwort vergessen?</RouterLink>
  </main>
</template>

<script setup>
import { ref } from 'vue'
import { useForm, useField } from 'vee-validate'
import * as yup from 'yup'
import { useToast } from 'vue-toastification'
import { useAuthStore } from '../stores/auth'
import GoodjobsButton from '../components/GoodjobsButton.vue'
import goodJobsLogo from '../img/goodjobs-logo.svg'
import githubLogoBlackSrc from '../img/github-logo-black.svg'
import githubLogoWhiteSrc from '../img/github-logo-white.svg'

const auth = useAuthStore()
const toast = useToast()

const githubLogo = ref(githubLogoBlackSrc)
const githubLogoBlack = githubLogoBlackSrc
const githubLogoWhite = githubLogoWhiteSrc

const schema = yup.object({
  email: yup.string().email('Ungültige E-Mail').required('E-Mail benötigt'),
  password: yup.string()
    .required('Passwort benötigt')
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])(?=.{8,})/,
      'Muss 8 Zeichen, einen Großbuchstabe, einen Kleinbuchstaben, eine Zahl und ein Sonderzeichen enthalten'
    ),
})

const { handleSubmit: validate, errors, resetForm } = useForm({ validationSchema: schema })
const { value: email } = useField('email')
const { value: password } = useField('password')

const handleSubmit = validate(async (values) => {
  auth.login(values.email, values.password).catch(() => {
    resetForm()
    toast.error('Leider gab es einen Fehler bei deinem Login-Versuch')
  })
})

function handleGithub() {
  auth.loginWithGithub()
}
</script>

<style lang="scss">
@import '../assets/mixins.scss';

.login-page {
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
    margin-bottom: 30px;

    @include respond(mobile) {
      width: 400px;
    }
  }

  .register-hint {
    width: 300px;
    margin-bottom: 30px;

    @include respond(mobile) {
      width: 400px;
    }
  }

  .login-form {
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
      margin-bottom: 60px;
    }
  }

  .github-button-wrapper {
    display: flex;
    justify-content: center;

    .github-logo {
      position: relative;
      right: 20px;
      top: 18px;
      width: 30px;
    }
  }

  a {
    font-family: 'Gordita-Bold';
    color: #1aa9a8;
    line-height: 1.8rem;
  }
}
</style>
