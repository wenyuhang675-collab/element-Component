<template>
  <div class="demo-page">
    <h2>ProRate 评分封装</h2>

    <el-card shadow="never" class="demo-block">
      <template #header>交互评分（v-model / 半星 / 文字）</template>
      <div class="demo-rate__item">
        <ProRate v-model="score" allow-half show-text />
        <span class="demo-rate__tip">当前评分：{{ score }}</span>
      </div>
    </el-card>

    <el-card shadow="never" class="demo-block">
      <template #header>只读展示（详情页星级）</template>
      <ProRate :model-value="4.5" disabled show-text />
    </el-card>

    <el-card shadow="never" class="demo-block">
      <template #header>自定义最大分 & 辅助文字</template>
      <ProRate v-model="star3" :max="7" allow-half show-text :texts="['极差', '很差', '差', '一般', '好', '很好', '极佳']" />
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const score = ref(3.5)
const star3 = ref(5)
</script>

<style scoped>
.demo-block {
  margin-bottom: 20px;
}

.demo-rate__item {
  display: flex;
  align-items: center;
  gap: 16px;
}

.demo-rate__tip {
  color: var(--el-color-primary);
}
</style>
