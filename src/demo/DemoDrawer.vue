<template>
  <div class="demo-page">
    <h2>ProDrawer 抽屉封装</h2>

    <el-card shadow="never" class="demo-block">
      <template #header>编辑抽屉（自带 footer 按钮 + 确认 loading）</template>

      <ProButton type="primary" @click="visible = true">打开编辑抽屉</ProButton>

      <ProDrawer
        v-model="visible"
        title="编辑用户"
        size="40%"
        :confirm-loading="saving"
        @confirm="handleSave"
      >
        <ProInput v-model="form.name" placeholder="姓名" style="width: 100%" />
        <div style="height: 12px" />
        <ProInput v-model="form.email" placeholder="邮箱" style="width: 100%" />
      </ProDrawer>
    </el-card>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'

const visible = ref(false)
const saving = ref(false)
const form = reactive({ name: '', email: '' })

// 模拟提交接口
function handleSave() {
  saving.value = true
  setTimeout(() => {
    saving.value = false
    visible.value = false
    ElMessage.success(`已保存：${form.name || '(未填写)'}`)
  }, 1500)
}
</script>

<style scoped>
.demo-block {
  margin-bottom: 20px;
}
</style>
