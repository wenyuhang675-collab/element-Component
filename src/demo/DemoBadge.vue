<template>
  <div class="demo-page">
    <h2>ProBadge 徽章封装</h2>

    <el-card shadow="never" class="demo-block">
      <template #header>消息未读数（max 上限 99+）</template>

      <div class="demo-badge__row">
        <ProBadge :value="count" :max="99">
          <el-button>站内信</el-button>
        </ProBadge>
        <ProBadge :value="count" :max="9">
          <el-button>待办事项</el-button>
        </ProBadge>
        <ProBadge :value="8" is-dot>
          <el-button>新动态</el-button>
        </ProBadge>
      </div>

      <div class="demo-badge__row">
        <el-button @click="decrease">-</el-button>
        <el-button type="primary" @click="increase">+ 模拟消息 +1</el-button>
        <span class="demo-badge__tip">当前消息数：{{ count }}</span>
      </div>
    </el-card>

    <el-card shadow="never" class="demo-block">
      <template #header>图标角标 & 语义化类型</template>

      <div class="demo-badge__row">
        <ProBadge :value="12">
          <el-icon :size="28"><Message /></el-icon>
        </ProBadge>
        <ProBadge :value="5" type="primary">
          <el-icon :size="28"><Bell /></el-icon>
        </ProBadge>
        <ProBadge :value="3" type="success">
          <el-icon :size="28"><ChatDotRound /></el-icon>
        </ProBadge>
        <ProBadge :value="99" type="warning">
          <el-icon :size="28"><ShoppingCart /></el-icon>
        </ProBadge>
        <ProBadge :value="1" type="info">
          <el-icon :size="28"><CircleQuestion /></el-icon>
        </ProBadge>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Bell, ChatDotRound, CircleQuestion, Message, ShoppingCart } from '@element-plus/icons-vue'

const count = ref(3)

const increase = () => count.value++
const decrease = () => count.value = Math.max(0, count.value - 1)
</script>

<style scoped>
.demo-block {
  margin-bottom: 20px;
}

.demo-badge__row {
  display: flex;
  align-items: center;
  gap: 28px;
  margin-bottom: 16px;
}

.demo-badge__row:last-child {
  margin-bottom: 0;
}

.demo-badge__tip {
  color: var(--el-text-color-secondary);
}
</style>
