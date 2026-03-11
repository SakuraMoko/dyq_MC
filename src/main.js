import Vue from 'vue'
import App from './App.vue'
import router from './route/routes'
import './plugins/element'
Vue.config.productionTip = false

// Vue.use(Vuerouter)
// const router = new Vuerouter({
//   routes
// })

new Vue({
  router,
  render: h => h(App),
}).$mount('#app')
