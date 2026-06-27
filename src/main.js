import { createApp } from 'vue'
import { createPinia } from 'pinia'
import Toast from 'vue-toastification'
import 'vue-toastification/dist/index.css'
import App from './App.vue'
import router from './router'
import vuetify from './plugins/vuetify'
import './assets/global.scss'

const app = createApp(App)
app.use(createPinia())
app.use(router)
app.use(vuetify)
app.use(Toast, { position: 'top-center' })
app.mount('#app')
