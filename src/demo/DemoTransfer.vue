<template>
  <div class="demo-page">
    <h2>ProTransfer 穿梭框封装</h2>

    <el-card shadow="never" class="demo-block">
      <template #header>角色分配（可搜索过滤 / v-model 绑定已选项）</template>
      <div class="demo-transfer__row">
        <ProTransfer v-model="assigned" :data="roles" :titles="['可用角色', '已分配角色']" filterable @change="onChange" />
      </div>
      <p class="demo-transfer__result">
        已分配角色 Key：<el-tag v-for="r in assigned" :key="r" class="demo-transfer__tag">{{ r }}</el-tag>
        <span v-if="!assigned.length" style="color:var(--el-text-color-secondary)">暂未分配</span>
      </p>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const assigned = ref(['dev', 'qa'])

const roles = [
  { key: 'admin', label: '系统管理员' },
  { key: 'dev', label: '研发人员' },
  { key: 'qa', label: '测试人员' },
  { key: 'pm', label: '产品经理' },
  { key: 'ops', label: '运维人员' },
  { key: 'design', label: '设计师' },
  { key: 'market', label: '市场运营' },
  { key: 'finance', label: '财务人员' },
]

function onChange(value, direction, movedKeys) {
  // change 事件：value 为当前已选 key 数组，direction 为移动方向
}
</script>

<style scoped>
.demo-block {
  margin-bottom: 20px;
}

.demo-transfer__row {
  margin-bottom: 16px;
}

.demo-transfer__result {
  margin: 0;
  color: var(--el-text-color-secondary);
}

.demo-transfer__tag {
  margin-right: 8px;
}
</style>
