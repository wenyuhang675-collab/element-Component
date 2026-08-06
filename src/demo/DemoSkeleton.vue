<template>
  <div class="demo-page">
    <h2>ProSkeleton 骨架屏封装</h2>

    <el-card shadow="never" class="demo-block">
      <template #header>
        模拟加载（2 秒后显示真实内容）
        <el-button size="small" style="margin-left: 8px" @click="reload">重新加载</el-button>
      </template>

      <ProSkeleton :loading="loading" template="list">
        <el-table :data="list" border>
          <el-table-column prop="name" label="姓名" />
          <el-table-column prop="dept" label="部门" />
          <el-table-column prop="role" label="角色" />
        </el-table>
      </ProSkeleton>
    </el-card>

    <el-card shadow="never" class="demo-block">
      <template #header>详情页布局（template="detail"）</template>

      <ProSkeleton :loading="loadingDetail" template="detail">
        <div class="demo-skeleton__detail">
          <h3>商品：无线降噪耳机 Pro</h3>
          <p>2026 旗舰新品，48dB 深度降噪，40 小时超长续航，支持多设备无缝切换。</p>
          <ProProgress :percentage="80" status="success" text-inside :stroke-width="14" />
        </div>
      </ProSkeleton>
    </el-card>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'

const loading = ref(true)
const loadingDetail = ref(true)

const list = [
  { name: '王小明', dept: '研发部', role: '前端工程师' },
  { name: '李明', dept: '产品部', role: '产品经理' },
  { name: '张伟', dept: '财务部', role: '财务主管' },
]

function reload() {
  loading.value = true
  loadingDetail.value = true
  setTimeout(() => {
    loading.value = false
    loadingDetail.value = false
  }, 2000)
}

onMounted(reload)
</script>

<style scoped>
.demo-block {
  margin-bottom: 20px;
}

.demo-skeleton__detail h3 {
  margin: 0 0 8px;
}

.demo-skeleton__detail p {
  margin: 0 0 16px;
  color: var(--el-text-color-secondary);
}
</style>
