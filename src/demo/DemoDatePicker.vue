<template>
  <div class="demo-page">
    <h2>ProDatePicker 日期选择器封装</h2>

    <el-card shadow="never" class="demo-block">
      <template #header>日期（默认 YYYY-MM-DD）</template>
      <ProDatePicker v-model="date1" style="width: 240px" />
      <p class="demo-block__result">当前值：{{ date1 || '（空）' }}</p>
    </el-card>

    <el-card shadow="never" class="demo-block">
      <template #header>日期时间</template>
      <ProDatePicker
        v-model="date2"
        type="datetime"
        format="YYYY-MM-DD HH:mm:ss"
        value-format="YYYY-MM-DD HH:mm:ss"
        style="width: 280px"
      />
    </el-card>

    <el-card shadow="never" class="demo-block">
      <template #header>日期范围</template>
      <ProDatePicker
        v-model="date3"
        type="daterange"
        start-placeholder="开始日期"
        end-placeholder="结束日期"
        style="width: 320px"
      />
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const date1 = ref('')
const date2 = ref('')
const date3 = ref([])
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
