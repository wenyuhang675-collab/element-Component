<template>
  <div class="demo-page">
    <h2>ProSteps 步骤条封装</h2>

    <el-card shadow="never" class="demo-block">
      <template #header>审批流程（active 控制进度）</template>

      <ProSteps :active="current" :steps="steps" />

      <div class="demo-block__actions">
        <ProButton :disabled="current === 0" @click="current--">上一步</ProButton>
        <ProButton v-if="current < steps.length" type="primary" @click="current++">
          {{ current === steps.length - 1 ? '完成' : '下一步' }}
        </ProButton>
      </div>
      <p class="demo-block__result">当前进度：{{ current }} / {{ steps.length }}</p>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const current = ref(1)

const steps = [
  { title: '提交申请', description: '发起请假/报销申请' },
  { title: '部门审核', description: '直属上级审批' },
  { title: '财务审核', description: '财务复核金额' },
  { title: '完成', description: '流程结束' },
]
</script>

<style scoped>
.demo-block {
  margin-bottom: 20px;
}

.demo-block__actions {
  margin-top: 24px;
  display: flex;
  gap: 12px;
}

.demo-block__result {
  color: var(--el-color-primary);
}
</style>
