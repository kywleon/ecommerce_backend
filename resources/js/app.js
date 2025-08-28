import '../css/app.css'
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { createPinia } from 'pinia'
import axios from 'axios'

const app = createApp(App)

axios.defaults.baseURL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api'

// 关键：挂到全局
window.axios = axios

app.use(router)
app.use(createPinia())
app.mount('#app')