<script setup>
import { useRoute } from 'vue-router'
import {
  HomeFilled,
  Pointer,
  Edit,
  Grid,
  ArrowDown,
  ChatDotRound,
  PriceTag,
  CircleCheck,
  Calendar,
  Switch,
  Menu,
} from '@element-plus/icons-vue'

const route = useRoute()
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
          <el-menu-item index="/demo/button">
            <el-icon><Pointer /></el-icon>
            <span>ProButton 按钮</span>
          </el-menu-item>
          <el-menu-item index="/demo/input">
            <el-icon><Edit /></el-icon>
            <span>ProInput 输入框</span>
          </el-menu-item>
          <el-menu-item index="/demo/table">
            <el-icon><Grid /></el-icon>
            <span>ProTable 表格</span>
          </el-menu-item>
          <el-menu-item index="/demo/select">
            <el-icon><ArrowDown /></el-icon>
            <span>ProSelect 选择器</span>
          </el-menu-item>
          <el-menu-item index="/demo/dialog">
            <el-icon><ChatDotRound /></el-icon>
            <span>ProDialog 对话框</span>
          </el-menu-item>
          <el-menu-item index="/demo/tag">
            <el-icon><PriceTag /></el-icon>
            <span>ProTag 状态标签</span>
          </el-menu-item>
          <el-menu-item index="/demo/radio">
            <el-icon><CircleCheck /></el-icon>
            <span>ProRadioGroup 单选</span>
          </el-menu-item>
          <el-menu-item index="/demo/datepicker">
            <el-icon><Calendar /></el-icon>
            <span>ProDatePicker 日期</span>
          </el-menu-item>
          <el-menu-item index="/demo/switch">
            <el-icon><Switch /></el-icon>
            <span>ProSwitch 开关</span>
          </el-menu-item>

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
      </el-header>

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

.app-layout__header {
  display: flex;
  align-items: center;
  border-bottom: 1px solid var(--el-border-color-light);
  background: var(--el-bg-color);
}

.app-layout__header-title {
  font-weight: 500;
}

.app-layout__main {
  background: var(--el-fill-color-lighter);
}
</style>
