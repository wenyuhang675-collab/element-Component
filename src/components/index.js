// 组件库统一出口
// 使用方式：
//  1. 脚手架内部：vite 已通过 unplugin-vue-components 自动按需导入（无需手动注册）
//  2. 构建为组件库对外发布时：app.use(ProComponents) 或按需 import { ProButton } from '@/components'

import ProButton from './ProButton/index.vue'
import ProInput from './ProInput/index.vue'
import ProTable from './ProTable/index.vue'
import ProSelect from './ProSelect/index.vue'
import ProDialog from './ProDialog/index.vue'
import ProTag from './ProTag/index.vue'
import ProRadioGroup from './ProRadioGroup/index.vue'
import ProCheckboxGroup from './ProCheckboxGroup/index.vue'
import ProDatePicker from './ProDatePicker/index.vue'
import ProSwitch from './ProSwitch/index.vue'
import ProForm from './ProForm/index.vue'
import ProPopconfirm from './ProPopconfirm/index.vue'
import ProBreadcrumb from './ProBreadcrumb/index.vue'
import ProUpload from './ProUpload/index.vue'
import ProSearch from './ProSearch/index.vue'
import ProPage from './ProPage/index.vue'
import ProDrawer from './ProDrawer/index.vue'
import ProSteps from './ProSteps/index.vue'
import ProTree from './ProTree/index.vue'
import ProCascader from './ProCascader/index.vue'
import ProDescriptions from './ProDescriptions/index.vue'
import ProTabs from './ProTabs/index.vue'
import ProResult from './ProResult/index.vue'
import ProTimeline from './ProTimeline/index.vue'
import ProSkeleton from './ProSkeleton/index.vue'
import ProBadge from './ProBadge/index.vue'
import ProCollapse from './ProCollapse/index.vue'
import ProProgress from './ProProgress/index.vue'
import ProCard from './ProCard/index.vue'
import ProStatistic from './ProStatistic/index.vue'
import ProEmpty from './ProEmpty/index.vue'
import ProAvatar from './ProAvatar/index.vue'
import ProAlert from './ProAlert/index.vue'
import ProInputNumber from './ProInputNumber/index.vue'
import ProRate from './ProRate/index.vue'
import ProTransfer from './ProTransfer/index.vue'

// 在此注册的组件会通过 install 全局注册
const components = {
  ProButton,
  ProInput,
  ProTable,
  ProSelect,
  ProDialog,
  ProTag,
  ProRadioGroup,
  ProCheckboxGroup,
  ProDatePicker,
  ProSwitch,
  ProForm,
  ProPopconfirm,
  ProBreadcrumb,
  ProUpload,
  ProSearch,
  ProPage,
  ProDrawer,
  ProSteps,
  ProTree,
  ProCascader,
  ProDescriptions,
  ProTabs,
  ProResult,
  ProTimeline,
  ProSkeleton,
  ProBadge,
  ProCollapse,
  ProProgress,
}

/** 全局注册：app.use(ProComponents) */
export function install(app) {
  Object.entries(components).forEach(([name, component]) => {
    app.component(name, component)
  })
}

export {
  ProButton,
  ProInput,
  ProTable,
  ProSelect,
  ProDialog,
  ProTag,
  ProRadioGroup,
  ProCheckboxGroup,
  ProDatePicker,
  ProSwitch,
  ProForm,
  ProPopconfirm,
  ProBreadcrumb,
  ProUpload,
  ProSearch,
  ProPage,
  ProDrawer,
  ProSteps,
  ProTree,
  ProCascader,
  ProDescriptions,
  ProTabs,
  ProResult,
  ProTimeline,
  ProSkeleton,
  ProBadge,
  ProCollapse,
  ProProgress,
}

export default { install }
