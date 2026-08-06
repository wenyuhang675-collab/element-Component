<template>
  <div class="demo-page">
    <h2>ProResult 结果页封装</h2>

    <el-card shadow="never" class="demo-block">
      <template #header>状态切换（成功 / 失败 / 警告 / 信息）</template>

      <el-radio-group v-model="status" class="demo-result__switch">
        <el-radio-button value="success">success</el-radio-button>
        <el-radio-button value="error">error</el-radio-button>
        <el-radio-button value="warning">warning</el-radio-button>
        <el-radio-button value="info">info</el-radio-button>
      </el-radio-group>

      <ProResult
        :status="status"
        title="操作已提交"
        sub-title="您可以在「我的工单」中查看处理进度，预计 24 小时内完成"
        @back="handleBack"
      />
    </el-card>

    <el-card shadow="never" class="demo-block">
      <template #header>自定义 extra（替换默认返回按钮）</template>

      <ProResult
        status="error"
        title="支付失败"
        sub-title="订单金额 ¥ 1,299.00，余额不足，请充值后重试"
        :back-text="''"
      >
        <template #extra>
          <el-button type="primary">重新支付</el-button>
          <el-button>联系客服</el-button>
        </template>
      </ProResult>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'

const status = ref('success')

function handleBack() {
  ElMessage.info('点击了返回按钮（back 事件）')
}
</script>

<style scoped>
.demo-block {
  margin-bottom: 20px;
}

.demo-result__switch {
  margin-bottom: 8px;
}
</style>
