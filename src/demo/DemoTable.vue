<template>
  <div class="demo-page">
    <h2>ProTable 表格封装</h2>

    <el-card shadow="never">
      <ProTable
        :data="pagedData"
        :columns="columns"
        :total="tableData.length"
        :current-page="currentPage"
        :page-size="pageSize"
        :page-sizes="[5, 10, 20]"
        row-key="id"
        highlight-current-row
        @page-change="onPageChange"
        @size-change="onSizeChange"
      >
        <!-- 工具栏插槽 -->
        <template #toolbar>
          <el-button type="primary" @click="handleRefresh">刷新数据</el-button>
        </template>

        <!-- 自定义列：状态标签 -->
        <template #status="scope">
          <el-tag :type="scope.row.status === 1 ? 'success' : 'danger'">
            {{ scope.row.status === 1 ? '启用' : '停用' }}
          </el-tag>
        </template>

        <!-- 自定义列：操作 -->
        <template #action="scope">
          <el-button link type="primary" @click="handleView(scope.row)">查看</el-button>
          <el-button link type="danger" @click="handleDelete(scope.row)">删除</el-button>
        </template>
      </ProTable>
    </el-card>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

// 模拟数据
const tableData = ref(
  Array.from({ length: 23 }, (_, i) => ({
    id: i + 1,
    name: `用户${i + 1}`,
    email: `user${i + 1}@example.com`,
    date: `2026-0${(i % 6) + 1}-1${i % 9}`,
    status: i % 2 === 0 ? 1 : 0,
  })),
)

const currentPage = ref(1)
const pageSize = ref(5)

// 分页切片（实际项目中通常由接口返回）
const pagedData = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  return tableData.value.slice(start, start + pageSize.value)
})

const columns = [
  { prop: 'id', label: 'ID', width: 70 },
  { prop: 'name', label: '姓名', width: 120 },
  { prop: 'email', label: '邮箱', minWidth: 200 },
  { prop: 'date', label: '日期', width: 120, formatter: (row) => row.date },
  { prop: 'status', label: '状态', width: 100, slot: 'status' },
  { label: '操作', width: 140, slot: 'action', align: 'center' },
]

function onPageChange(page) {
  currentPage.value = page
}

function onSizeChange(size) {
  pageSize.value = size
  currentPage.value = 1
}

function handleRefresh() {
  ElMessage.success('数据已刷新（模拟）')
}

function handleView(row) {
  ElMessage.info(`查看：${row.name}`)
}

function handleDelete(row) {
  ElMessageBox.confirm(`确定删除「${row.name}」吗？`, '提示', { type: 'warning' })
    .then(() => {
      tableData.value = tableData.value.filter((item) => item.id !== row.id)
      ElMessage.success('删除成功')
    })
    .catch(() => {})
}
</script>

<style scoped>
.demo-page :deep(.el-card__body) {
  padding: 16px;
}
</style>
