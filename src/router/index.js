import { createWebHistory, createRouter } from 'vue-router'

const routes = [
  { path: '/', name: 'home', component: () => import('../demo/DemoHome.vue'), meta: { title: '首页' } },

  // ==================== 数据录入 ====================
  { path: '/demo/button', name: 'demo-button', component: () => import('../demo/DemoButton.vue'), meta: { title: 'ProButton', group: '数据录入' } },
  { path: '/demo/input', name: 'demo-input', component: () => import('../demo/DemoInput.vue'), meta: { title: 'ProInput', group: '数据录入' } },
  { path: '/demo/select', name: 'demo-select', component: () => import('../demo/DemoSelect.vue'), meta: { title: 'ProSelect', group: '数据录入' } },
  { path: '/demo/datepicker', name: 'demo-datepicker', component: () => import('../demo/DemoDatePicker.vue'), meta: { title: 'ProDatePicker', group: '数据录入' } },
  { path: '/demo/radio', name: 'demo-radio', component: () => import('../demo/DemoRadio.vue'), meta: { title: 'ProRadioGroup / ProCheckboxGroup', group: '数据录入' } },
  { path: '/demo/switch', name: 'demo-switch', component: () => import('../demo/DemoSwitch.vue'), meta: { title: 'ProSwitch', group: '数据录入' } },
  { path: '/demo/cascader', name: 'demo-cascader', component: () => import('../demo/DemoCascader.vue'), meta: { title: 'ProCascader', group: '数据录入' } },
  { path: '/demo/input-number', name: 'demo-input-number', component: () => import('../demo/DemoInputNumber.vue'), meta: { title: 'ProInputNumber', group: '数据录入' } },
  { path: '/demo/transfer', name: 'demo-transfer', component: () => import('../demo/DemoTransfer.vue'), meta: { title: 'ProTransfer', group: '数据录入' } },

  // ==================== 数据展示 ====================
  { path: '/demo/table', name: 'demo-table', component: () => import('../demo/DemoTable.vue'), meta: { title: 'ProTable', group: '数据展示' } },
  { path: '/demo/tag', name: 'demo-tag', component: () => import('../demo/DemoTag.vue'), meta: { title: 'ProTag', group: '数据展示' } },
  { path: '/demo/tree', name: 'demo-tree', component: () => import('../demo/DemoTree.vue'), meta: { title: 'ProTree', group: '数据展示' } },
  { path: '/demo/descriptions', name: 'demo-descriptions', component: () => import('../demo/DemoDescriptions.vue'), meta: { title: 'ProDescriptions', group: '数据展示' } },
  { path: '/demo/timeline', name: 'demo-timeline', component: () => import('../demo/DemoTimeline.vue'), meta: { title: 'ProTimeline', group: '数据展示' } },
  { path: '/demo/badge', name: 'demo-badge', component: () => import('../demo/DemoBadge.vue'), meta: { title: 'ProBadge', group: '数据展示' } },
  { path: '/demo/progress', name: 'demo-progress', component: () => import('../demo/DemoProgress.vue'), meta: { title: 'ProProgress', group: '数据展示' } },
  { path: '/demo/collapse', name: 'demo-collapse', component: () => import('../demo/DemoCollapse.vue'), meta: { title: 'ProCollapse', group: '数据展示' } },
  { path: '/demo/statistic', name: 'demo-statistic', component: () => import('../demo/DemoStatistic.vue'), meta: { title: 'ProStatistic', group: '数据展示' } },
  { path: '/demo/avatar', name: 'demo-avatar', component: () => import('../demo/DemoAvatar.vue'), meta: { title: 'ProAvatar', group: '数据展示' } },
  { path: '/demo/empty', name: 'demo-empty', component: () => import('../demo/DemoEmpty.vue'), meta: { title: 'ProEmpty', group: '数据展示' } },
  { path: '/demo/rate', name: 'demo-rate', component: () => import('../demo/DemoRate.vue'), meta: { title: 'ProRate', group: '数据展示' } },

  // ==================== 反馈 ====================
  { path: '/demo/popconfirm', name: 'demo-popconfirm', component: () => import('../demo/DemoPopconfirm.vue'), meta: { title: 'ProPopconfirm', group: '反馈' } },
  { path: '/demo/dialog', name: 'demo-dialog', component: () => import('../demo/DemoDialog.vue'), meta: { title: 'ProDialog', group: '反馈' } },
  { path: '/demo/drawer', name: 'demo-drawer', component: () => import('../demo/DemoDrawer.vue'), meta: { title: 'ProDrawer', group: '反馈' } },
  { path: '/demo/result', name: 'demo-result', component: () => import('../demo/DemoResult.vue'), meta: { title: 'ProResult', group: '反馈' } },
  { path: '/demo/skeleton', name: 'demo-skeleton', component: () => import('../demo/DemoSkeleton.vue'), meta: { title: 'ProSkeleton', group: '反馈' } },
  { path: '/demo/alert', name: 'demo-alert', component: () => import('../demo/DemoAlert.vue'), meta: { title: 'ProAlert', group: '反馈' } },

  // ==================== 导航 ====================
  { path: '/demo/breadcrumb', name: 'demo-breadcrumb', component: () => import('../demo/DemoBreadcrumb.vue'), meta: { title: 'ProBreadcrumb', group: '导航' } },
  { path: '/demo/steps', name: 'demo-steps', component: () => import('../demo/DemoSteps.vue'), meta: { title: 'ProSteps', group: '导航' } },
  { path: '/demo/tabs', name: 'demo-tabs', component: () => import('../demo/DemoTabs.vue'), meta: { title: 'ProTabs', group: '导航' } },

  // ==================== 业务组件 ====================
  { path: '/demo/form', name: 'demo-form', component: () => import('../demo/DemoForm.vue'), meta: { title: 'ProForm', group: '业务组件' } },
  { path: '/demo/page', name: 'demo-page', component: () => import('../demo/DemoPage.vue'), meta: { title: 'ProPage', group: '业务组件' } },
  { path: '/demo/search', name: 'demo-search', component: () => import('../demo/DemoSearch.vue'), meta: { title: 'ProSearch', group: '业务组件' } },
  { path: '/demo/upload', name: 'demo-upload', component: () => import('../demo/DemoUpload.vue'), meta: { title: 'ProUpload', group: '业务组件' } },
  { path: '/demo/card', name: 'demo-card', component: () => import('../demo/DemoCard.vue'), meta: { title: 'ProCard', group: '业务组件' } },

  // 保留原有学习示例页面（无 group，面包屑不体现中间层级）
  { path: '/Container', name: 'Container', component: () => import('../components/Container.vue') },
  { path: '/demo1', name: 'demo1', component: () => import('../components/demo1.vue') },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
