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
  { path: '/demo/search', name: 'demo-search', component: () => import('../demo/DemoSearch.vue'), meta: { title: 'ProSearch' } },
  { path: '/demo/page', name: 'demo-page', component: () => import('../demo/DemoPage.vue'), meta: { title: 'ProPage' } },
  { path: '/demo/drawer', name: 'demo-drawer', component: () => import('../demo/DemoDrawer.vue'), meta: { title: 'ProDrawer' } },
  { path: '/demo/steps', name: 'demo-steps', component: () => import('../demo/DemoSteps.vue'), meta: { title: 'ProSteps' } },
  { path: '/demo/tree', name: 'demo-tree', component: () => import('../demo/DemoTree.vue'), meta: { title: 'ProTree' } },
  { path: '/demo/cascader', name: 'demo-cascader', component: () => import('../demo/DemoCascader.vue'), meta: { title: 'ProCascader' } },
  { path: '/demo/descriptions', name: 'demo-descriptions', component: () => import('../demo/DemoDescriptions.vue'), meta: { title: 'ProDescriptions' } },
  { path: '/demo/tabs', name: 'demo-tabs', component: () => import('../demo/DemoTabs.vue'), meta: { title: 'ProTabs' } },
  { path: '/demo/result', name: 'demo-result', component: () => import('../demo/DemoResult.vue'), meta: { title: 'ProResult' } },
  { path: '/demo/timeline', name: 'demo-timeline', component: () => import('../demo/DemoTimeline.vue'), meta: { title: 'ProTimeline' } },
  { path: '/demo/skeleton', name: 'demo-skeleton', component: () => import('../demo/DemoSkeleton.vue'), meta: { title: 'ProSkeleton' } },
  { path: '/demo/badge', name: 'demo-badge', component: () => import('../demo/DemoBadge.vue'), meta: { title: 'ProBadge' } },
  { path: '/demo/collapse', name: 'demo-collapse', component: () => import('../demo/DemoCollapse.vue'), meta: { title: 'ProCollapse' } },
  { path: '/demo/progress', name: 'demo-progress', component: () => import('../demo/DemoProgress.vue'), meta: { title: 'ProProgress' } },
  // 保留原有学习示例页面
  { path: '/Container', name: 'Container', component: () => import('../components/Container.vue') },
  { path: '/demo1', name: 'demo1', component: () => import('../components/demo1.vue') },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
