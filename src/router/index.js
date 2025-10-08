import { createRouter, createWebHistory } from 'vue-router'
import VIf from '../views/VIf.vue'
import VShow from '../views/VShow.vue'
import VFor from '../views/VFor.vue'
import VBindKey from '../views/VBindKey.vue'

const routes = [
  { path: '/v-if', component: VIf },
  { path: '/v-show', component: VShow },
  { path: '/v-for', component: VFor },
  { path: '/v-bind-key', component: VBindKey }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
