import { createMemoryHistory, createRouter } from 'vue-router'


const routes = [
  { path: '/demo1', component: () => import('../components/demo1.vue') },
]

const router = createRouter({
  history: createMemoryHistory(),
  routes,
})

export default router