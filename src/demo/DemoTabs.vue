<template>
  <div class="demo-page">
    <h2>ProTabs 标签页封装</h2>

    <el-card shadow="never" class="demo-block">
      <template #header>详情页多 Tab（v-model 切换 + 内容联动）</template>

      <ProTabs v-model="active" :tabs="tabs" />

      <div class="demo-tabs__content">
        <template v-if="active === 'base'">
          <ProDescriptions :data="order" :items="baseItems" :column="2" title="" />
        </template>
        <template v-else-if="active === 'logs'">
          <ProTimeline :items="logs" />
        </template>
        <template v-else-if="active === 'audit'">
          <ProSteps :active="2" :steps="auditSteps" />
        </template>
      </div>
    </el-card>

    <el-card shadow="never" class="demo-block">
      <template #header>可关闭标签（tab-remove 动态删除）</template>

      <ProTabs v-model="closeableActive" :tabs="closeableTabs" type="card" closable @tab-remove="removeTab" />
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const active = ref('base')

const tabs = [
  { label: '基本信息', name: 'base' },
  { label: '操作记录', name: 'logs' },
  { label: '审批进度', name: 'audit' },
]

const order = {
  id: 'PO20260806001',
  product: 'MacBook Pro 14" 深空灰',
  amount: '¥ 14,999.00',
  status: '已发货',
  address: '上海市浦东新区张江高科技园区',
}

const baseItems = [
  { label: '订单号', prop: 'id' },
  { label: '商品', prop: 'product' },
  { label: '金额', prop: 'amount' },
  { label: '状态', prop: 'status' },
  { label: '收货地址', prop: 'address', span: 2 },
]

const logs = [
  { content: '系统生成订单', timestamp: '2026-08-06 09:12', type: 'primary' },
  { content: '财务确认收款成功', timestamp: '2026-08-06 09:20', type: 'success' },
  { content: '仓库已出库，等待揽收', timestamp: '2026-08-06 10:05', type: 'success' },
  { content: '快递员已揽收（顺丰 SF138****）', timestamp: '2026-08-06 11:30', type: 'warning' },
]

const auditSteps = [
  { title: '提交订单', description: '2026-08-06 09:12' },
  { title: '财务审核', description: '已通过' },
  { title: '发货出库', description: '进行中' },
  { title: '确认收货', description: '待签收' },
]

// —— 可关闭标签演示 ——
const closeableTabs = ref([
  { label: '标签 1', name: 'tab1' },
  { label: '标签 2', name: 'tab2' },
  { label: '标签 3', name: 'tab3' },
])
const closeableActive = ref('tab1')

function removeTab(name) {
  const index = closeableTabs.value.findIndex((t) => t.name === name)
  if (index === -1) return
  closeableTabs.value.splice(index, 1)
  // 关闭的是当前激活项时，回退到最后一个
  if (closeableActive.value === name) {
    closeableActive.value = closeableTabs.value[Math.max(0, index - 1)]?.name || ''
  }
}
</script>

<style scoped>
.demo-block {
  margin-bottom: 20px;
}

.demo-tabs__content {
  padding: 16px 0;
}
</style>
