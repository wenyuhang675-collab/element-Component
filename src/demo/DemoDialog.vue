<template>
  <div class="demo-page">
    <h2>ProDialog 对话框封装</h2>

    <el-card shadow="never" class="demo-block">
      <template #header>基础用法（自带 footer 按钮 + 确认 loading）</template>
      <ProButton @click="visible1 = true">打开弹窗</ProButton>

      <ProDialog
        v-model="visible1"
        title="新增用户"
        width="480px"
        :confirm-loading="saving"
        @confirm="handleSave"
      >
        <p>点击「确 定」后，确认按钮会进入 loading 状态 2 秒模拟提交接口。</p>
      </ProDialog>
    </el-card>

    <el-card shadow="never" class="demo-block">
      <template #header>自定义 footer 插槽 + 无 footer</template>
      <ProButton type="success" @click="visible2 = true">自定义底部</ProButton>
      <ProButton type="info" @click="visible3 = true">无底部按钮</ProButton>

      <ProDialog v-model="visible2" title="自定义底部" width="480px" @confirm="visible2 = false">
        <p>通过 #footer 插槽完全自定义底部内容。</p>
        <template #footer>
          <ProButton type="danger" @click="visible2 = false">直接关闭</ProButton>
        </template>
      </ProDialog>

      <ProDialog v-model="visible3" title="纯内容展示" :show-footer="false" width="480px">
        <p>仅用于展示信息，不显示底部按钮区。</p>
      </ProDialog>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'

const visible1 = ref(false)
const visible2 = ref(false)
const visible3 = ref(false)
const saving = ref(false)

// 模拟提交接口
function handleSave() {
  saving.value = true
  setTimeout(() => {
    saving.value = false
    visible1.value = false
    ElMessage.success('保存成功')
  }, 2000)
}
</script>

<style scoped>
.demo-block {
  margin-bottom: 20px;
}

.demo-block :deep(.el-button) {
  margin: 0 12px 12px 0;
}
</style>
