<template>
  <div class="demo-page">
    <h2>ProRadioGroup / ProCheckboxGroup 封装</h2>

    <el-card shadow="never" class="demo-block">
      <template #header>单选框组（options 声明式）</template>
      <ProRadioGroup v-model="radioValue" :options="options" />
      <p class="demo-block__result">当前选中：{{ radioValue }}</p>
    </el-card>

    <el-card shadow="never" class="demo-block">
      <template #header>复选框组（绑定数组）</template>
      <ProCheckboxGroup v-model="checkboxValues" :options="options" />
      <p class="demo-block__result">当前选中：{{ checkboxValues.join('、') || '（空）' }}</p>
    </el-card>

    <el-card shadow="never" class="demo-block">
      <template #header>按钮形态（透传 button 属性）</template>
      <ProRadioGroup v-model="radioValue" :options="options" button />
      <ProCheckboxGroup v-model="checkboxValues" :options="options" button />
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const options = [
  { label: '苹果', value: 'apple' },
  { label: '香蕉', value: 'banana' },
  { label: '橙子', value: 'orange', disabled: true },
]

const radioValue = ref('apple')
const checkboxValues = ref(['apple'])
</script>

<style scoped>
.demo-block {
  margin-bottom: 20px;
}

.demo-block :deep(.el-radio-group),
.demo-block :deep(.el-checkbox-group) {
  margin: 0 12px 12px 0;
}

.demo-block__result {
  margin: 8px 0 0;
  color: var(--el-color-primary);
}
</style>
