<template>
  <div class="demo-page">
    <h2>ProSwitch 开关封装</h2>

    <el-card shadow="never" class="demo-block">
      <template #header>基础用法（默认开/关文案）</template>
      <ProSwitch v-model="switch1" />
      <p class="demo-block__result">当前状态：{{ switch1 ? '已开启' : '已关闭' }}</p>
    </el-card>

    <el-card shadow="never" class="demo-block">
      <template #header>自定义文案与值</template>
      <ProSwitch
        v-model="switch2"
        active-text="启用"
        inactive-text="停用"
        active-value="Y"
        inactive-value="N"
      />
      <p class="demo-block__result">当前值：{{ switch2 }}</p>
    </el-card>

    <el-card shadow="never" class="demo-block">
      <template #header>禁用</template>
      <ProSwitch v-model="switch3" disabled />
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const switch1 = ref(true)
const switch2 = ref('Y')
const switch3 = ref(false)
</script>

<style scoped>
.demo-block {
  margin-bottom: 20px;
}

.demo-block__result {
  margin: 8px 0 0;
  color: var(--el-color-primary);
}
</style>
