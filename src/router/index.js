import { createWebHistory, createRouter } from 'vue-router'

const routes = [
  { path: '/', name: 'home', component: () => import('../demo/DemoHome.vue'), meta: { title: '首页' } },
  { path: '/demo/button', name: 'demo-button', component: () => import('../demo/DemoButton.vue'), meta: { title: 'ProButton' } },
  { path: '/demo/input', name: 'demo-input', component: () => import('../demo/DemoInput.vue'), meta: { title: 'ProInput' } },
  { path: '/demo/table', name: 'demo-table', component: () => import('../demo/DemoTable.vue'), meta: { title: 'ProTable' } },
  { path: '/demo/select', name: 'demo-select', component: () => import('../demo/DemoSelect.vue'), meta: { title: 'ProSelect' } },
  { path: '/demo/dialog', name: 'demo-dialog', component: () => import('../demo/DemoDialog.vue'), meta: { title: 'ProDialog' } },
  { path: '/demo/tag', name: 'demo-tag', component: () => import('../demo/DemoTag.vue'), meta: { title: 'ProTag' } },
  { path: '/demo/radio', name: 'demo-radio', component: () => import('../demo/DemoRadio.vue'), meta: { title: 'ProRadioGroup / ProCheckboxGroup' } },
  { path: '/demo/datepicker', name: 'demo-datepicker', component: () => import('../demo/DemoDatePicker.vue'), meta: { title: 'ProDatePicker' } },
  { path: '/demo/switch', name: 'demo-switch', component: () => import('../demo/DemoSwitch.vue'), meta: { title: 'ProSwitch' } },
  { path: '/demo/form', name: 'demo-form', component: () => import('../demo/DemoForm.vue'), meta: { title: 'ProForm' } },
  { path: '/demo/popconfirm', name: 'demo-popconfirm', component: () => import('../demo/DemoPopconfirm.vue'), meta: { title: 'ProPopconfirm' } },
  { path: '/demo/breadcrumb', name: 'demo-breadcrumb', component: () => import('../demo/DemoBreadcrumb.vue'), meta: { title: 'ProBreadcrumb' } },
  { path: '/demo/upload', name: 'demo-upload', component: () => import('../demo/DemoUpload.vue'), meta: { title: 'ProUpload' } },
  // 保留原有学习示例页面
  { path: '/Container', name: 'Container', component: () => import('../components/Container.vue') },
  { path: '/demo1', name: 'demo1', component: () => import('../components/demo1.vue') },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
