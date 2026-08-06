<template>
  <div class="demo-page">
    <h2>ProTag 状态标签封装</h2>

    <el-card shadow="never" class="demo-block">
      <template #header>状态映射（map 声明式，无需页面内 v-if 判断）</template>

      <div class="demo-block__row">
        <span class="demo-block__label">订单状态：</span>
        <ProTag
          v-for="status in [1, 2, 3, 4]"
          :key="status"
          :status="status"
          :map="orderStatusMap"
        />
      </div>

      <div class="demo-block__row">
        <span class="demo-block__label">启用状态：</span>
        <ProTag :status="1" :map="enableMap" />
        <ProTag :status="0" :map="enableMap" />
      </div>
    </el-card>

    <el-card shadow="never" class="demo-block">
      <template #header>未命中映射时回退展示原始值</template>
      <ProTag :status="99" :map="enableMap" />
    </el-card>

    <el-card shadow="never" class="demo-block">
      <template #header>效果 / 尺寸 / 圆角</template>
      <ProTag :status="1" :map="enableMap" effect="dark" />
      <ProTag :status="1" :map="enableMap" effect="plain" />
      <ProTag :status="1" :map="enableMap" size="large" />
      <ProTag :status="1" :map="enableMap" size="small" round />
    </el-card>
  </div>
</template>

<script setup>
const orderStatusMap = {
  1: { label: '待付款', type: 'warning' },
  2: { label: '待发货', type: 'primary' },
  3: { label: '已发货', type: 'success' },
  4: { label: '已取消', type: 'danger' },
}

const enableMap = {
  1: { label: '启用', type: 'success' },
  0: { label: '停用', type: 'danger' },
}
</script>

<style scoped>
.demo-block {
  margin-bottom: 20px;
}

.demo-block__row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.demo-block__label {
  color: var(--el-text-color-secondary);
  font-size: 13px;
}
</style>
