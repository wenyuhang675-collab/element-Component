import { createWebHistory, createRouter } from 'vue-router'

const routes = [
  { path: '/', name: 'home', component: () => import('../demo/DemoHome.vue') },
  { path: '/demo/button', name: 'demo-button', component: () => import('../demo/DemoButton.vue') },
  { path: '/demo/input', name: 'demo-input', component: () => import('../demo/DemoInput.vue') },
  { path: '/demo/table', name: 'demo-table', component: () => import('../demo/DemoTable.vue') },
  { path: '/demo/select', name: 'demo-select', component: () => import('../demo/DemoSelect.vue') },
  { path: '/demo/dialog', name: 'demo-dialog', component: () => import('../demo/DemoDialog.vue') },
  { path: '/demo/tag', name: 'demo-tag', component: () => import('../demo/DemoTag.vue') },
  { path: '/demo/radio', name: 'demo-radio', component: () => import('../demo/DemoRadio.vue') },
  { path: '/demo/datepicker', name: 'demo-datepicker', component: () => import('../demo/DemoDatePicker.vue') },
  { path: '/demo/switch', name: 'demo-switch', component: () => import('../demo/DemoSwitch.vue') },
  // 保留原有学习示例页面
  { path: '/Container', name: 'Container', component: () => import('../components/Container.vue') },
  { path: '/demo1', name: 'demo1', component: () => import('../components/demo1.vue') },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
