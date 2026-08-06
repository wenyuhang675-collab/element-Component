<template>
  <div class="demo-page">
    <h2>ProInputNumber 数字输入框封装</h2>

    <el-card shadow="never" class="demo-block">
      <template #header>库存数量（min=1 / max=99）</template>
      <p class="demo-input-number__row">
        <span class="demo-input-number__label">购买数量：</span>
        <ProInputNumber v-model="count" :min="1" :max="99" />
        <span class="demo-input-number__tip">当前值：{{ count }}</span>
      </p>
    </el-card>

    <el-card shadow="never" class="demo-block">
      <template #header>金额（小数精度 / 步进）</template>
      <p class="demo-input-number__row">
        <span class="demo-input-number__label">拨款金额：</span>
        <ProInputNumber v-model="amount" :min="0" :max="100000" :step="100" :precision="2" />
        <span class="demo-input-number__tip">当前值：{{ amount }}</span>
      </p>
    </el-card>

    <el-card shadow="never" class="demo-block">
      <template #header>控件靠右（controls-position="right"）</template>
      <ProInputNumber v-model="rightCount" :min="0" :max="50" controls-position="right" placeholder="请输入件数" />
    </el-card>

    <el-card shadow="never" class="demo-block">
      <template #header>只读禁用</template>
      <ProInputNumber :model-value="42" disabled />
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const count = ref(1)
const amount = ref(5000)
const rightCount = ref(10)
</script>

<style scoped>
.demo-block {
  margin-bottom: 20px;
}

.demo-input-number__row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 0;
}

.demo-input-number__label {
  flex-shrink: 0;
  color: var(--el-text-color-secondary);
  font-size: 13px;
}

.demo-input-number__tip {
  color: var(--el-color-primary);
}
</style>
