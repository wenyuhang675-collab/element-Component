<template>
  <div class="demo-page">
    <h2>ProAlert 警告提示封装</h2>

    <ProAlert
      class="demo-alert"
      title="成功提示"
      description="订单已支付成功，仓库将在 24 小时内发货"
      type="success"
      @close="log('关闭')"
    />

    <ProAlert
      class="demo-alert"
      title="警告提示"
      description="可用余额不足，批量操作可能无法完成"
      type="warning"
      @close="log('关闭')"
    />

    <ProAlert
      class="demo-alert"
      title="错误提示"
      description="数据更新失败，请刷新后重试"
      type="error"
      @close="log('关闭')"
    />

    <ProAlert
      class="demo-alert"
      title="公告"
      description="系统将于 8 月 7 日凌晨 02:00-04:00 进行维护升级，届时无法访问"
      type="info"
      :closable="false"
    />

    <ProAlert
      class="demo-alert"
      title="居中样式"
      type="info"
      center
      @close="log('关闭')"
    />
  </div>
</template>

<script setup>
const log = (msg) => {
  // 控制台打印 close 事件
}
</script>

<style scoped>
.demo-alert {
  margin-bottom: 12px;
}
</style>
