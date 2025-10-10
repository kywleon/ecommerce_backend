import '../css/app.css'
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { createPinia } from 'pinia'
import api  from './plugins/axios';


const app = createApp(App)

// axios.defaults.baseURL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000'

// 关键：挂到全局
// window.axios = axios

// Let Options API use this.$axios
app.config.globalProperties.$axios = api
// Let Composition API use inject
app.provide('axios', api)

app.use(router)
app.use(createPinia())
// app.use(ApiPlugin); // 挂载 axios 插件

app.mount('#app')