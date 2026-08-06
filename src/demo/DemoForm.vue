<template>
  <div class="demo-page">
    <h2>ProForm 表单封装</h2>

    <el-card shadow="never">
      <template #header>schema 驱动 —— 只需配置 fields 数组</template>

      <ProForm v-model:model="form" :fields="fields" :submit="handleSubmit" />

      <el-divider>当前表单数据</el-divider>
      <pre class="demo-page__json">{{ JSON.stringify(form, null, 2) }}</pre>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'

const form = ref({})

const fields = [
  { prop: 'name', label: '姓名', type: 'input', required: true, defaultValue: '', props: { placeholder: '请输入姓名', clearable: true } },
  { prop: 'age', label: '年龄', type: 'number', required: true, defaultValue: 18, props: { min: 1, max: 120 } },
  { prop: 'gender', label: '性别', type: 'radio', required: true, defaultValue: 'male', options: [{ label: '男', value: 'male' }, { label: '女', value: 'female' }] },
  { prop: 'hobby', label: '爱好', type: 'checkbox', defaultValue: ['code'], options: [{ label: '编程', value: 'code' }, { label: '阅读', value: 'read' }, { label: '运动', value: 'sport' }] },
  { prop: 'birthday', label: '生日', type: 'date', required: true, defaultValue: '', props: { placeholder: '请选择日期' } },
  { prop: 'status', label: '状态', type: 'switch', defaultValue: true },
  { prop: 'remark', label: '备注', type: 'textarea', defaultValue: '', props: { placeholder: '请输入备注（选填）' } },
]

// 模拟提交接口：返回 Promise，ProForm 会自动 loading
async function handleSubmit(data) {
  return new Promise((resolve) => {
    setTimeout(() => {
      ElMessage.success('提交成功：' + data.name)
      resolve()
    }, 1500)
  })
}
</script>

<style scoped>
.demo-page__json {
  margin: 0;
  padding: 12px;
  background: var(--el-fill-color-lighter);
  border-radius: 4px;
  font-size: 13px;
  overflow: auto;
}
</style>
