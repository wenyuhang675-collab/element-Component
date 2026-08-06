<template>
  <div class="demo-page">
    <h2>ProDescriptions 详情描述列表封装</h2>

    <el-card shadow="never" class="demo-block">
      <template #header>用户详情（items 声明式 + formatter / 插槽）</template>

      <ProDescriptions :data="user" :items="items" title="用户详情">
        <template #status="{ data }">
          <ProTag :status="data.status" :map="statusMap" />
        </template>
      </ProDescriptions>

      <el-divider>详情数据对象</el-divider>
      <pre class="demo-page__json">{{ JSON.stringify(user, null, 2) }}</pre>
    </el-card>
  </div>
</template>

<script setup>
const statusMap = {
  1: { label: '启用', type: 'success' },
  0: { label: '停用', type: 'danger' },
}

const user = {
  name: '张三',
  age: 28,
  email: 'zhangsan@example.com',
  phone: '138****8888',
  status: 1,
  role: '管理员',
  createTime: '2026-05-20 10:30:00',
  address: '浙江省杭州市西湖区',
}

const items = [
  { label: '姓名', prop: 'name' },
  { label: '年龄', prop: 'age' },
  { label: '邮箱', prop: 'email' },
  { label: '手机号', prop: 'phone' },
  {
    label: '状态',
    prop: 'status',
    slot: 'status',
  },
  { label: '角色', prop: 'role' },
  { label: '创建时间', prop: 'createTime' },
  { label: '地址', prop: 'address', span: 2 },
]
</script>

<style scoped>
.demo-block {
  margin-bottom: 20px;
}

.demo-page__json {
  margin: 0;
  padding: 12px;
  background: var(--el-fill-color-lighter);
  border-radius: 4px;
  font-size: 13px;
  overflow: auto;
}
</style>
