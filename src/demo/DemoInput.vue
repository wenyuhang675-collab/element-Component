<template>
  <div class="demo-page">
    <h2>ProInput 输入框封装</h2>

    <el-card shadow="never" class="demo-block">
      <template #header>基础用法（默认可清除、统一占位符）</template>
      <ProInput v-model="value1" style="width: 300px" />
    </el-card>

    <el-card shadow="never" class="demo-block">
      <template #header>v-model 绑定 + 实时回显</template>
      <ProInput v-model="value2" placeholder="自定义占位符，请输入姓名" style="width: 300px" />
      <p class="demo-block__result">当前值：{{ value2 || '（空）' }}</p>
    </el-card>

    <el-card shadow="never" class="demo-block">
      <template #header>属性透传（disabled、maxlength、prefix-icon 等）</template>
      <ProInput v-model="value3" disabled style="width: 300px" />
      <ProInput
        v-model="value4"
        maxlength="10"
        show-word-limit
        placeholder="最多 10 个字"
        style="width: 300px"
      />
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const value1 = ref('')
const value2 = ref('')
const value3 = ref('不可编辑')
const value4 = ref('')
</script>

<style scoped>
.demo-block {
  margin-bottom: 20px;
}

.demo-block :deep(.el-input) {
  margin: 0 12px 12px 0;
}

.demo-block__result {
  margin: 8px 0 0;
  color: var(--el-color-primary);
}
</style>
