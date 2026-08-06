<template>
  <div class="demo-page">
    <h2>ProAvatar 头像封装</h2>

    <el-card shadow="never" class="demo-block">
      <template #header>首字符头像（name 取首字，自动配色）</template>
      <div class="demo-avatar__row">
        <div class="demo-avatar__item">
          <ProAvatar name="王小明" />
          <span>王小明</span>
        </div>
        <div class="demo-avatar__item">
          <ProAvatar name="李明" :size="40" />
          <span>李明</span>
        </div>
        <div class="demo-avatar__item">
          <ProAvatar name="张三" :size="48" />
          <span>张三</span>
        </div>
        <div class="demo-avatar__item">
          <ProAvatar name="赵四" :size="28" />
          <span>赵四</span>
        </div>
      </div>
    </el-card>

    <el-card shadow="never" class="demo-block">
      <template #header>不同形状（circle / square）</template>
      <div class="demo-avatar__row">
        <ProAvatar name="R" shape="square" :size="40" />
        <ProAvatar name="A" :size="40" />
        <ProAvatar name="B" shape="square" :size="40" />
        <ProAvatar name="C" :size="40" />
      </div>
    </el-card>

    <el-card shadow="never" class="demo-block">
      <template #header>自定义图标（icon 兜底）</template>
      <div class="demo-avatar__row">
        <ProAvatar :icon="UserFilled" :size="40" />
        <ProAvatar :icon="UserFilled" :size="32" shape="square" />
      </div>
    </el-card>

    <el-card shadow="never" class="demo-block">
      <template #header>图片地址（src 优先）</template>
      <div class="demo-avatar__row">
        <ProAvatar src="https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=A+professional+avatar+of+a+young+Chinese+man+in+business+attire,clean+background,circle+frame,headshot&image_size=square_hd" :size="48" />
        <ProAvatar src="https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=A+professional+avatar+of+a+Chinese+woman+with+glasses,clean+background,circle+frame,headshot&image_size=square_hd" :size="48" />
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { UserFilled } from '@element-plus/icons-vue'
</script>

<style scoped>
.demo-block {
  margin-bottom: 20px;
}

.demo-avatar__row {
  display: flex;
  align-items: center;
  gap: 24px;
}

.demo-avatar__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--el-text-color-secondary);
}
</style>
