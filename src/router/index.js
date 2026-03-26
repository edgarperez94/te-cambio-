import { createRouter, createWebHashHistory } from 'vue-router'
import InicioView from '@/views/InicioView.vue'
import EnviarView from '@/views/EnviarView.vue'

const routes = [
  { path: '/',       component: InicioView },
  { path: '/enviar', component: EnviarView },
  { path: '/:pathMatch(.*)*', redirect: '/' }
]

export default createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior() { return { top: 0 } }
})
