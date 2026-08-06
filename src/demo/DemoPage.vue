<template>
  <div class="demo-page">
    <h2>ProPage 列表页组合组件</h2>

    <ProPage
      :search-fields="searchFields"
      :columns="columns"
      :request="fetchList"
      :page-sizes="[5, 10, 20]"
      row-key="id"
      highlight-current-row
    >
      <!-- 工具栏插槽 -->
      <template #toolbar>
        <ProButton type="primary" @click="handleCreate">
          <el-icon style="margin-right: 4px"><Plus /></el-icon>新增用户
        </ProButton>
      </template>

      <!-- 自定义列：状态 -->
      <template #status="{ row }">
        <ProTag :status="row.status" :map="statusMap" />
      </template>

      <!-- 自定义列：操作 -->
      <template #action="{ row }">
        <ProPopconfirm title="确定删除该用户吗？" @confirm="handleDelete(row)">
          <el-button link type="danger">删除</el-button>
        </ProPopconfirm>
      </template>
    </ProPage>
  </div>
</template>

<script setup>
import { Plus } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

const statusMap = {
  1: { label: '启用', type: 'success' },
  0: { label: '停用', type: 'danger' },
}

/** 查询字段 schema */
const searchFields = [
  { prop: 'keyword', label: '关键词', type: 'input', defaultValue: '', props: { placeholder: '姓名 / 邮箱', clearable: true } },
  { prop: 'status', label: '状态', type: 'select', defaultValue: '', options: [{ label: '全部', value: '' }, { label: '启用', value: 1 }, { label: '停用', value: 0 }], props: { style: 'width: 140px' } },
]

/** 表格列配置 */
const columns = [
  { prop: 'id', label: 'ID', width: 70 },
  { prop: 'name', label: '姓名', width: 120 },
  { prop: 'email', label: '邮箱', minWidth: 200 },
  { prop: 'status', label: '状态', width: 100, slot: 'status' },
  { label: '操作', width: 100, slot: 'action', align: 'center' },
]

// 模拟全量数据
const allData = Array.from({ length: 46 }, (_, i) => ({
  id: i + 1,
  name: `用户${i + 1}`,
  email: `user${i + 1}@example.com`,
  status: i % 3 === 0 ? 0 : 1,
}))

/** 模拟接口：按 关键词/状态 过滤 + 分页 */
async function fetchList(params) {
  return new Promise((resolve) => {
    setTimeout(() => {
      let list = allData
      if (params.keyword) list = list.filter((i) => i.name.includes(params.keyword) || i.email.includes(params.keyword))
      if (params.status !== '' && params.status !== undefined) list = list.filter((i) => i.status === params.status)
      const start = (params.page - 1) * params.pageSize
      resolve({ data: list.slice(start, start + params.pageSize), total: list.length })
    }, 500)
  })
}

function handleCreate() {
  ElMessage.info('新增用户（示例）')
}

async function handleDelete(row) {
  return new Promise((resolve) => {
    setTimeout(() => {
      ElMessage.success(`已删除：${row.name}（模拟，数据未真正移除）`)
      resolve()
    }, 500)
  })
}
</script>
