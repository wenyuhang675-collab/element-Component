<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { HomeFilled, Edit, Grid, ChatDotRound, Guide, EditPen, Menu } from '@element-plus/icons-vue'

const route = useRoute()
const router = useRouter()

// 已封装组件总数（用于顶栏展示）
const componentCount = 36

/** 标签页导航：记录每次菜单跳转，自动添加为标签 */
const openedTabs = ref([])

watch(
  () => route.path,
  (path) => {
    if (path === '/') return // 首页不加入标签
    const title = route.meta?.title || path
    const exists = openedTabs.value.find((t) => t.path === path)
    if (!exists) {
      openedTabs.value.push({ path, title })
    }
  },
  { immediate: true },
)

/** 当前激活标签路径（el-tabs 的 v-model） */
const activeTab = computed(() => route.path)

/** 标签点击 → 路由跳转 */
function onTabClick(pane) {
  const path = pane.paneName
  if (path && path !== route.path) {
    router.push(path)
  }
}

/** 关闭标签：关闭当前激活项时自动回到上一个标签或首页 */
function onTabRemove(path) {
  const idx = openedTabs.value.findIndex((t) => t.path === path)
  if (idx === -1) return
  openedTabs.value.splice(idx, 1)
  if (route.path === path) {
    const target = openedTabs.value[Math.max(0, idx - 1)]
    if (target) {
      router.push(target.path)
    } else {
      router.push('/')
    }
  }
}
</script>

<template>
  <el-container class="app-layout">
    <!-- 侧边栏 -->
    <el-aside width="220px" class="app-layout__aside">
      <div class="app-layout__logo">EP Pro 脚手架</div>
      <el-scrollbar>
        <el-menu :default-active="route.path" router>
          <el-menu-item index="/">
            <el-icon><HomeFilled /></el-icon>
            <span>首页</span>
          </el-menu-item>

          <el-sub-menu index="input-group">
            <template #title>
              <el-icon><Edit /></el-icon>
              <span>数据录入</span>
            </template>
            <el-menu-item index="/demo/input">ProInput 输入框</el-menu-item>
            <el-menu-item index="/demo/button">ProButton 按钮</el-menu-item>
            <el-menu-item index="/demo/select">ProSelect 选择器</el-menu-item>
            <el-menu-item index="/demo/datepicker">ProDatePicker 日期</el-menu-item>
            <el-menu-item index="/demo/radio">ProRadioGroup 单选</el-menu-item>
            <el-menu-item index="/demo/switch">ProSwitch 开关</el-menu-item>
            <el-menu-item index="/demo/cascader">ProCascader 级联</el-menu-item>
            <el-menu-item index="/demo/input-number">ProInputNumber 数字</el-menu-item>
            <el-menu-item index="/demo/transfer">ProTransfer 穿梭框</el-menu-item>
          </el-sub-menu>

          <el-sub-menu index="display-group">
            <template #title>
              <el-icon><Grid /></el-icon>
              <span>数据展示</span>
            </template>
            <el-menu-item index="/demo/table">ProTable 表格</el-menu-item>
            <el-menu-item index="/demo/tag">ProTag 状态标签</el-menu-item>
            <el-menu-item index="/demo/tree">ProTree 树</el-menu-item>
            <el-menu-item index="/demo/descriptions">ProDescriptions 详情</el-menu-item>
            <el-menu-item index="/demo/timeline">ProTimeline 时间线</el-menu-item>
            <el-menu-item index="/demo/badge">ProBadge 徽章</el-menu-item>
            <el-menu-item index="/demo/progress">ProProgress 进度</el-menu-item>
            <el-menu-item index="/demo/collapse">ProCollapse 折叠</el-menu-item>
            <el-menu-item index="/demo/statistic">ProStatistic 统计</el-menu-item>
            <el-menu-item index="/demo/avatar">ProAvatar 头像</el-menu-item>
            <el-menu-item index="/demo/empty">ProEmpty 空状态</el-menu-item>
            <el-menu-item index="/demo/rate">ProRate 评分</el-menu-item>
          </el-sub-menu>

          <el-sub-menu index="feedback-group">
            <template #title>
              <el-icon><ChatDotRound /></el-icon>
              <span>反馈</span>
            </template>
            <el-menu-item index="/demo/dialog">ProDialog 对话框</el-menu-item>
            <el-menu-item index="/demo/drawer">ProDrawer 抽屉</el-menu-item>
            <el-menu-item index="/demo/popconfirm">ProPopconfirm 确认</el-menu-item>
            <el-menu-item index="/demo/result">ProResult 结果页</el-menu-item>
            <el-menu-item index="/demo/skeleton">ProSkeleton 骨架屏</el-menu-item>
            <el-menu-item index="/demo/alert">ProAlert 警告</el-menu-item>
          </el-sub-menu>

          <el-sub-menu index="nav-group">
            <template #title>
              <el-icon><Guide /></el-icon>
              <span>导航</span>
            </template>
            <el-menu-item index="/demo/breadcrumb">ProBreadcrumb 面包屑</el-menu-item>
            <el-menu-item index="/demo/steps">ProSteps 步骤条</el-menu-item>
            <el-menu-item index="/demo/tabs">ProTabs 标签页</el-menu-item>
          </el-sub-menu>

          <el-sub-menu index="business-group">
            <template #title>
              <el-icon><EditPen /></el-icon>
              <span>业务组件</span>
            </template>
            <el-menu-item index="/demo/page">ProPage 列表页</el-menu-item>
            <el-menu-item index="/demo/search">ProSearch 查询</el-menu-item>
            <el-menu-item index="/demo/form">ProForm 表单</el-menu-item>
            <el-menu-item index="/demo/upload">ProUpload 上传</el-menu-item>
            <el-menu-item index="/demo/card">ProCard 卡片</el-menu-item>
          </el-sub-menu>

          <el-sub-menu index="legacy">
            <template #title>
              <el-icon><Menu /></el-icon>
              <span>原始学习示例</span>
            </template>
            <el-menu-item index="/Container">Container 布局</el-menu-item>
            <el-menu-item index="/demo1">demo1 按钮</el-menu-item>
          </el-sub-menu>
        </el-menu>
      </el-scrollbar>
    </el-aside>

    <el-container>
      <!-- 顶栏 -->
      <el-header class="app-layout__header">
        <span class="app-layout__header-title">Element Plus 二次封装脚手架</span>
        <span class="app-layout__header-count">共 {{ componentCount }} 个封装组件</span>
      </el-header>

      <!-- 标签页导航栏 -->
      <div v-if="openedTabs.length" class="app-layout__tabs">
        <el-tabs
          :model-value="activeTab"
          type="card"
          closable
          @tab-click="onTabClick"
          @tab-remove="onTabRemove"
        >
          <el-tab-pane
            v-for="tab in openedTabs"
            :key="tab.path"
            :label="tab.title"
            :name="tab.path"
            :closable="tab.path !== '/'"
          />
        </el-tabs>
      </div>

      <!-- 面包屑 -->
      <div class="app-layout__breadcrumb">
        <ProBreadcrumb />
      </div>

      <!-- 内容区 -->
      <el-main class="app-layout__main">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<style scoped>
.app-layout {
  height: 100vh;
}

.app-layout__aside {
  border-right: 1px solid var(--el-border-color-light);
}

.app-layout__logo {
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 16px;
  color: var(--el-color-primary);
  border-bottom: 1px solid var(--el-border-color-lighter);
}

.app-layout__aside :deep(.el-menu) {
  border-right: none;
}

/* ========== 顶栏 ========== */
.app-layout__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--el-border-color-light);
  background: var(--el-bg-color);
}

.app-layout__header-title {
  font-weight: 500;
}

.app-layout__header-count {
  font-size: 13px;
  color: var(--el-text-color-secondary);
}

/* ========== 标签页导航栏 ========== */
.app-layout__tabs {
  background: var(--el-bg-color);
  padding: 0 16px;
}

/* 隐藏 el-tabs 顶部默认的底部线，视觉上与面包屑统一 */
.app-layout__tabs :deep(.el-tabs__header) {
  margin-bottom: 0;
}

.app-layout__tabs :deep(.el-tabs__nav-wrap::after) {
  height: 1px;
  background-color: var(--el-border-color-light);
}

/* ========== 面包屑 ========== */
.app-layout__breadcrumb {
  background: var(--el-bg-color);
  padding: 10px 20px 0;
}

/* ========== 内容区 ========== */
.app-layout__main {
  background: var(--el-fill-color-lighter);
}
</style>
