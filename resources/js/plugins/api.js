import api from './axios'

export default {
  install(app) {
    // Let Options API use this.axios
    app.config.globalProperties.axios = api

    // Let Composition API use inject
    app.provide('axios', api)
  }
}
