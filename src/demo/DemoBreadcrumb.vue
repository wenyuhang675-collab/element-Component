<template>
  <div class="demo-page">
    <h2>ProBreadcrumb 面包屑封装</h2>

    <el-card shadow="never" class="demo-block">
      <template #header>根据当前路由 meta.title 自动生成</template>
      <ProBreadcrumb />
      <p class="demo-block__desc">
        当前页面路由已配置 <code>meta.title</code>，面包屑自动生成；最后一个节点不可点击。
      </p>
    </el-card>

    <el-card shadow="never" class="demo-block">
      <template #header>items 显式传入（自定义场景）</template>
      <ProBreadcrumb :items="customItems" />
      <p class="demo-block__desc">适合不在路由 meta 中维护的场景，手动传入 items 数组。</p>
    </el-card>
  </div>
</template>

<script setup>
const customItems = [
  { title: '首页', path: '/' },
  { title: '用户中心', path: '/demo/table' },
  { title: '员工列表', path: '/demo/popconfirm' },
]
</script>

<style scoped>
.demo-block {
  margin-bottom: 20px;
}

.demo-block__desc {
  margin: 16px 0 0;
  color: var(--el-text-color-secondary);
  font-size: 13px;
}

.demo-block__desc code {
  padding: 2px 6px;
  background: var(--el-fill-color);
  border-radius: 4px;
  color: var(--el-color-primary);
}
</style>
