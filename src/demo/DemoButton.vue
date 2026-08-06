<template>
  <div class="demo-page">
    <h2>ProButton 按钮封装</h2>

    <el-card shadow="never" class="demo-block">
      <template #header>基础用法（默认主色、统一尺寸）</template>
      <ProButton>默认按钮</ProButton>
      <ProButton type="success">成功按钮</ProButton>
      <ProButton type="warning">警告按钮</ProButton>
      <ProButton type="danger">危险按钮</ProButton>
      <ProButton type="info">信息按钮</ProButton>
      <ProButton plain>朴素按钮</ProButton>
      <ProButton round>圆角按钮</ProButton>
    </el-card>

    <el-card shadow="never" class="demo-block">
      <template #header>尺寸</template>
      <ProButton size="large">大按钮</ProButton>
      <ProButton>默认按钮</ProButton>
      <ProButton size="small">小按钮</ProButton>
    </el-card>

    <el-card shadow="never" class="demo-block">
      <template #header>autoLoading —— 点击自动 loading，防重复提交</template>
      <p class="demo-block__desc">
        开启 autoLoading 后，点击按钮自动进入 loading 状态，等待 @click 回调（支持 Promise）完成后自动恢复。
      </p>
      <ProButton :auto-loading="true" @click="simulateRequest">模拟请求 2 秒</ProButton>
      <ProButton :auto-loading="true" type="success" @click="simulateRequest">
        模拟请求 2 秒（成功）
      </ProButton>
    </el-card>
  </div>
</template>

<script setup>
import { ElMessage } from 'element-plus'

// 模拟异步请求，返回 Promise —— autoLoading 会等待其完成
function simulateRequest() {
  return new Promise((resolve) => {
    setTimeout(() => {
      ElMessage.success('请求完成')
      resolve()
    }, 2000)
  })
}
</script>

<style scoped>
.demo-block {
  margin-bottom: 20px;
}

.demo-block :deep(.el-button) {
  margin: 0 12px 12px 0;
}

.demo-block__desc {
  color: var(--el-text-color-secondary);
  font-size: 13px;
  margin-top: 0;
}
</style>
