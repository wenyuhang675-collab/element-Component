<template>
  <div class="demo-page">
    <h2>ProPopconfirm 二次确认封装</h2>

    <el-card shadow="never">
      <template #header>删除确认（最常见的业务场景）</template>

      <el-table :data="userList" border>
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="name" label="姓名" width="160" />
        <el-table-column prop="email" label="邮箱" min-width="200" />
        <el-table-column label="状态" width="100">
          <template #default="{ row }">
            <ProTag :status="row.status" :map="statusMap" />
          </template>
        </el-table-column>
        <el-table-column label="操作" width="140" align="center">
          <template #default="{ row }">
            <ProPopconfirm
              :title="`确定删除「${row.name}」吗？删除后不可恢复。`"
              @confirm="handleDelete(row)"
            >
              <el-button link type="danger">删除</el-button>
            </ProPopconfirm>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'

const statusMap = {
  1: { label: '在职', type: 'success' },
  0: { label: '离职', type: 'info' },
}

const userList = ref(
  Array.from({ length: 5 }, (_, i) => ({
    id: i + 1,
    name: `员工${i + 1}`,
    email: `emp${i + 1}@example.com`,
    status: i % 2 === 0 ? 1 : 0,
  })),
)

// 模拟异步删除接口
function handleDelete(row) {
  return new Promise((resolve) => {
    setTimeout(() => {
      userList.value = userList.value.filter((item) => item.id !== row.id)
      ElMessage.success(`已删除：${row.name}`)
      resolve()
    }, 800)
  })
}
</script>
