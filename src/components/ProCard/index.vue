<template>
  <el-card v-bind="restAttrs" :shadow="shadow" :body-style="bodyStyle">
    <!-- 标题区：优先 header 插槽，其次 title prop -->
    <template v-if="$slots.header || title" #header>
      <slot name="header">
        <div class="pro-card__header">
          <span class="pro-card__title">{{ title }}</span>
          <slot name="extra" />
        </div>
      </slot>
    </template>

    <!-- 默认内容区 -->
    <slot />

    <!-- 底部插槽 -->
    <template v-if="$slots.footer" #footer>
      <slot name="footer" />
    </template>
  </el-card>
</template>

<script setup>
import { computed, useAttrs } from 'vue'

/**
 * ProCard —— 卡片容器封装（详情页分块、面板容器场景）
 * 特性：
 * 1. 统一标题样式（左侧竖条主题色），extra 插槽放右侧操作（如「更多」）
 * 2. footer 插槽支持底部操作栏（确定/取消）
 *
 * 用法：
 * <ProCard title="基本信息">
 *   <template #extra><el-button text>编辑</el-button></template>
 *   内容...
 * </ProCard>
 */
const props = defineProps({
  /** 标题文字（也可用 #header 插槽完全自定义） */
  title: { type: String, default: '' },
  /** 阴影时机：always | hover | never */
  shadow: { type: String, default: 'never' },
  /** 内容区内边距 */
  bodyStyle: { type: Object, default: () => ({ padding: '16px 20px' }) },
})

const attrs = useAttrs()
const restAttrs = computed(() => attrs)
</script>

<style scoped>
.pro-card__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
}

.pro-card__title {
  position: relative;
  padding-left: 10px;
  font-weight: 600;
  font-size: 15px;
}

/* 标题左侧主题色竖条 */
.pro-card__title::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 3px;
  height: 14px;
  border-radius: 2px;
  background: var(--el-color-primary);
}
</style>
