<template>
  <div class="demo-page">
    <h2>ProProgress 进度条封装</h2>

    <el-card shadow="never" class="demo-block">
      <template #header>任务进度（动态更新 + 语义化状态）</template>

      <div class="demo-progress__item">
        <span class="demo-progress__label">正在下载：</span>
        <ProProgress :percentage="download" :stroke-width="10" />
      </div>
      <div class="demo-progress__item">
        <span class="demo-progress__label">已完成任务：</span>
        <ProProgress :percentage="80" status="success" />
      </div>
      <div class="demo-progress__item">
        <span class="demo-progress__label">磁盘容量：</span>
        <ProProgress :percentage="65" status="warning" text-inside :stroke-width="16" />
      </div>
      <div class="demo-progress__item">
        <span class="demo-progress__label">上传失败：</span>
        <ProProgress :percentage="50" status="exception" />
      </div>

      <div class="demo-progress__actions">
        <el-button @click="download = Math.max(0, download - 10)">-10%</el-button>
        <el-button type="primary" @click="download = Math.min(100, download + 10)">+10%</el-button>
        <span class="demo-progress__tip">当前下载进度：{{ download }}%</span>
      </div>
    </el-card>

    <el-card shadow="never" class="demo-block">
      <template #header>环形 & 仪表盘</template>

      <div class="demo-progress__circle">
        <ProProgress type="circle" :percentage="75" status="success" :width="130" :stroke-width="10">
          <template #default="{ percentage }">
            <span class="demo-progress__circle-text">{{ percentage }}%</span>
          </template>
        </ProProgress>

        <ProProgress type="circle" :percentage="45" :width="130" :stroke-width="10">
          <template #default="{ percentage }">
            <span class="demo-progress__circle-text">{{ percentage }}%</span>
          </template>
        </ProProgress>

        <ProProgress type="dashboard" :percentage="90" status="warning" :width="130" :stroke-width="10">
          <template #default="{ percentage }">
            <span class="demo-progress__circle-text">{{ percentage }}%</span>
          </template>
        </ProProgress>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const download = ref(35)
</script>

<style scoped>
.demo-block {
  margin-bottom: 20px;
}

.demo-progress__item {
  display: flex;
  align-items: center;
  margin-bottom: 16px;
}

.demo-progress__item:last-of-type {
  margin-bottom: 0;
}

.demo-progress__label {
  width: 90px;
  flex-shrink: 0;
  color: var(--el-text-color-secondary);
  font-size: 13px;
}

.demo-progress__item :deep(.el-progress) {
  flex: 1;
}

.demo-progress__actions {
  margin-top: 16px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.demo-progress__tip {
  color: var(--el-color-primary);
}

.demo-progress__circle {
  display: flex;
  gap: 40px;
}

.demo-progress__circle-text {
  font-size: 18px;
  font-weight: 600;
}
</style>
