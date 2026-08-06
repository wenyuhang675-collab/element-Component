<template>
  <div class="demo-page">
    <h2>ProCard 卡片容器封装</h2>

    <ProCard title="基本信息" class="demo-card">
      <template #extra>
        <el-button text type="primary">编辑</el-button>
      </template>
      <ProDescriptions :data="user" :items="items" :column="2" border title="" />
    </ProCard>

    <ProCard title="底部操作区（footer 插槽）" class="demo-card">
      <p class="demo-card__p">这是卡片内容区，footer 插槽常用于放置 保存/取消 操作按钮。</p>
      <template #footer>
        <div class="demo-card__footer">
          <el-button>取 消</el-button>
          <el-button type="primary">保 存</el-button>
        </div>
      </template>
    </ProCard>

    <el-row :gutter="20">
      <el-col :span="12">
        <ProCard title="统计概览" class="demo-card">
          <ProStatistic title="本月销售额" :value="128900" suffix="¥" note="较上月 +12.5%" />
        </ProCard>
      </el-col>
      <el-col :span="12">
        <ProCard title="空状态演示" class="demo-card">
          <ProEmpty description="暂无待办事项">
            <el-button type="primary">去创建</el-button>
          </ProEmpty>
        </ProCard>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
const user = {
  name: '王小明',
  dept: '研发部',
  email: 'wangxm@example.com',
  phone: '138****8888',
}

const items = [
  { label: '姓名', prop: 'name' },
  { label: '部门', prop: 'dept' },
  { label: '邮箱', prop: 'email' },
  { label: '手机号', prop: 'phone' },
]
</script>

<style scoped>
.demo-card {
  margin-bottom: 20px;
}

.demo-card__p {
  margin: 0;
  color: var(--el-text-color-secondary);
}

.demo-card__footer {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}
</style>
