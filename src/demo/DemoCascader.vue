<template>
  <div class="demo-page">
    <h2>ProCascader 级联选择器封装</h2>

    <el-card shadow="never" class="demo-block">
      <template #header>省市区（emit-path 返回路径）</template>

      <ProCascader v-model="region1" :options="regionData" style="width: 100%" />
      <p class="demo-block__result">当前值：{{ JSON.stringify(region1) }}</p>
    </el-card>

    <el-card shadow="never" class="demo-block">
      <template #header>任意层级可选（check-strictly，可仅选省）</template>

      <ProCascader v-model="region2" :options="regionData" check-strictly style="width: 100%" />
      <p class="demo-block__result">当前值：{{ JSON.stringify(region2) }}</p>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const region1 = ref([])
const region2 = ref([])

// 模拟省市区数据
const regionData = [
  {
    value: 'beijing',
    label: '北京',
    children: [
      { value: 'chaoyang', label: '朝阳区' },
      { value: 'haidian', label: '海淀区' },
    ],
  },
  {
    value: 'zhejiang',
    label: '浙江',
    children: [
      {
        value: 'hangzhou',
        label: '杭州',
        children: [
          { value: 'xihu', label: '西湖区' },
          { value: 'binjiang', label: '滨江区' },
        ],
      },
      { value: 'ningbo', label: '宁波' },
    ],
  },
]
</script>

<style scoped>
.demo-block {
  margin-bottom: 20px;
}

.demo-block__result {
  color: var(--el-color-primary);
}
</style>
