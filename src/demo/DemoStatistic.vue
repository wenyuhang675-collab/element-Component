<template>
  <div class="demo-page">
    <h2>ProStatistic 统计数值封装</h2>

    <el-row :gutter="20" class="demo-statistic__row">
      <el-col :span="8">
        <ProStatistic title="今日访问量" :value="12890" icon="View" note="较昨日 +12.5%" />
      </el-col>
      <el-col :span="8">
        <ProStatistic title="新增用户" :value="368" icon="User" iconBg="var(--el-color-success-light-9)" iconColor="var(--el-color-success)" note="较昨日 -3.2%" />
      </el-col>
      <el-col :span="8">
        <ProStatistic title="转化率" :value="23.5" :precision="1" icon="TrendCharts" iconBg="var(--el-color-warning-light-9)" iconColor="var(--el-color-warning)" suffix="%" note="较昨日 +1.8%" />
      </el-col>
    </el-row>

    <el-row :gutter="20" class="demo-statistic__row">
      <el-col :span="8">
        <ProStatistic title="订单数" :value="1280" icon="Tickets" iconBg="var(--el-color-danger-light-9)" iconColor="var(--el-color-danger)" />
      </el-col>
      <el-col :span="8">
        <ProStatistic title="销售额" :value="1267800" :precision="2" icon="Money" suffix="¥" note="较上期 +8.6%" />
      </el-col>
      <el-col :span="8">
        <ProStatistic title="用户数" :value="56800" icon="Memo" note="注册总人数" />
      </el-col>
    </el-row>
  </div>
</template>

<style scoped>
.demo-statistic__row {
  margin-bottom: 20px;
}
</style>
