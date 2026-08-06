<template>
  <div class="demo-page">
    <h2>ProEmpty 空状态封装</h2>

    <el-card shadow="never" class="demo-block">
      <template #header>默认空状态（底部操作按钮）</template>
      <ProEmpty description="列表暂无数据，请稍后刷新">
        <el-button type="primary">刷新列表</el-button>
      </ProEmpty>
    </el-card>

    <el-card shadow="never" class="demo-block">
      <template #header>搜索无结果</template>
      <ProEmpty description="未找到与“业务审批”相关的结果">
        <el-button type="primary">清除搜索</el-button>
      </ProEmpty>
    </el-card>

    <el-card shadow="never" class="demo-block">
      <template #header>任务为空（多按钮）</template>
      <ProEmpty description="暂无待办任务">
        <el-button type="primary">去创建</el-button>
        <el-button>导入数据</el-button>
      </ProEmpty>
    </el-card>
  </div>
</template>

<style scoped>
.demo-block {
  margin-bottom: 20px;
}
</style>
