<template>
  <div class="demo-page">
    <h2>ProSelect 选择器封装</h2>

    <el-card shadow="never" class="demo-block">
      <template #header>基础用法（默认可清除、统一占位符）</template>
      <ProSelect
        v-model="value1"
        :options="statusOptions"
        style="width: 240px"
      />
    </el-card>

    <el-card shadow="never" class="demo-block">
      <template #header>自定义字段名（接口返回 { code, name }）</template>
      <ProSelect
        v-model="value2"
        :options="userOptions"
        value-key="code"
        label-key="name"
        style="width: 240px"
      />
      <p class="demo-block__result">当前值：{{ value2 ?? '（空）' }}</p>
    </el-card>

    <el-card shadow="never" class="demo-block">
      <template #header>多选 + 可搜索</template>
      <ProSelect
        v-model="value3"
        :options="statusOptions"
        multiple
        filterable
        style="width: 320px"
      />
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const statusOptions = [
  { label: '启用', value: 1 },
  { label: '停用', value: 0 },
  { label: '待审核', value: 2, disabled: true },
]

const userOptions = [
  { code: 1001, name: '张三' },
  { code: 1002, name: '李四' },
  { code: 1003, name: '王五' },
]

const value1 = ref('')
const value2 = ref(1002)
const value3 = ref([])
</script>

<style scoped>
.demo-block {
  margin-bottom: 20px;
}

.demo-block__result {
  margin: 8px 0 0;
  color: var(--el-color-primary);
}
</style>
