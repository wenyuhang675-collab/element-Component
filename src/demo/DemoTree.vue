<template>
  <div class="demo-page">
    <h2>ProTree 树组件封装</h2>

    <el-card shadow="never" class="demo-block">
      <template #header>组织架构（复选框勾选 + v-model:checked-keys）</template>

      <ProTree v-model:checked-keys="checkedKeys" :data="orgData" show-checkbox node-key="id" />

      <el-divider>已勾选节点</el-divider>
      <p class="demo-block__result">{{ checkedKeys.length ? checkedKeys.join('、') : '（空）' }}</p>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const checkedKeys = ref([2])

// 模拟组织架构
const orgData = [
  {
    id: 1,
    label: '总部',
    children: [
      {
        id: 2,
        label: '研发中心',
        children: [
          { id: 3, label: '前端组' },
          { id: 4, label: '后端组' },
        ],
      },
      {
        id: 5,
        label: '运营中心',
        children: [{ id: 6, label: '市场组' }],
      },
    ],
  },
  {
    id: 7,
    label: '华东分公司',
    children: [{ id: 8, label: '销售部' }],
  },
]
</script>

<style scoped>
.demo-block {
  margin-bottom: 20px;
}

.demo-block__result {
  color: var(--el-color-primary);
}
</style>
