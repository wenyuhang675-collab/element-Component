import { createWebHistory, createRouter } from 'vue-router'


const routes = [
  { path: '/',
    name: 'demo1',
    component: () => import('../components/demo1.vue')
  },
  {
    path:'/Container',
    name:'Container',
    component: () => import('../components/Container.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router