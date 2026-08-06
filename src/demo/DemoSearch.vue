<template>
  <div class="demo-page">
    <h2>ProSearch 查询表单封装</h2>

    <el-card shadow="never" class="demo-block">
      <template #header>行内查询表单（fields 声明式 + 查询/重置）</template>

      <ProSearch v-model:model="search" :fields="fields" @search="onSearch" @reset="onReset" />

      <el-divider>最近一次查询条件</el-divider>
      <p class="demo-block__result">{{ lastSearch ? JSON.stringify(lastSearch) : '尚未查询' }}</p>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'

const search = ref({})

const fields = [
  { prop: 'keyword', label: '关键词', type: 'input', defaultValue: '', props: { placeholder: '姓名 / 邮箱', clearable: true } },
  { prop: 'status', label: '状态', type: 'select', defaultValue: '', options: [{ label: '全部', value: '' }, { label: '启用', value: 1 }, { label: '停用', value: 0 }], props: { style: 'width: 140px' } },
  { prop: 'date', label: '日期', type: 'date', defaultValue: '' },
]

const lastSearch = ref(null)

function onSearch(model) {
  lastSearch.value = model
  ElMessage.success('查询成功（模拟）')
}

function onReset() {
  lastSearch.value = null
}
</script>

<style scoped>
.demo-block {
  margin-bottom: 20px;
}

.demo-block__result {
  margin: 0;
  color: var(--el-color-primary);
}
</style>
