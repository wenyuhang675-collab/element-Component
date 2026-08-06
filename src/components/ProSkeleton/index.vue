<template>
  <el-skeleton v-bind="restAttrs" :loading="loading" :animated="animated" :rows="rows">
    <!-- 骨架屏内容（预设有 list / detail / card 三种布局） -->
    <template #template>
      <slot name="template">
        <template v-if="template === 'list'">
          <el-skeleton-item variant="circle" style="width: 40px; height: 40px" />
          <div style="flex: 1; padding-left: 12px">
            <el-skeleton-item variant="h1" style="width: 30%" />
            <el-skeleton-item variant="text" style="margin-top: 12px" />
            <el-skeleton-item variant="text" style="margin-top: 6px" />
          </div>
        </template>

        <template v-else-if="template === 'detail'">
          <el-skeleton-item variant="image" style="width: 100%; height: 200px" />
          <el-skeleton-item variant="h1" style="width: 60%; margin-top: 16px" />
          <el-skeleton-item variant="text" style="margin-top: 12px" />
          <el-skeleton-item variant="text" style="margin-top: 6px" />
          <el-skeleton-item variant="text" style="width: 80%; margin-top: 6px" />
        </template>

        <template v-else>
          <el-skeleton-item
            v-for="i in rows"
            :key="i"
            variant="text"
            :style="{ marginTop: i > 1 ? '8px' : '0' }"
          />
        </template>
      </slot>
    </template>

    <!-- 加载完成后的真实内容 -->
    <slot />
  </el-skeleton>
</template>

<script setup>
import { computed, useAttrs } from 'vue'

/**
 * ProSkeleton —— 骨架屏封装（列表/详情页加载占位场景）
 * 特性：
 * 1. loading 控制显隐：true 显示骨架，false 显示真实内容（slot）
 * 2. 内置 list / detail 两种业务预设布局，也可自定义 #template
 *
 * 用法：
 * <ProSkeleton :loading="loading" template="list">
 *   <div>真实列表内容</div>
 * </ProSkeleton>
 */
const props = defineProps({
  /** 是否加载中（骨架屏显示条件） */
  loading: { type: Boolean, default: true },
  /** 是否开启动画 */
  animated: { type: Boolean, default: true },
  /** 骨架行数（默认模板下生效） */
  rows: { type: Number, default: 3 },
  /** 预设布局：'list' | 'detail' | ''（纯文本行） */
  template: { type: String, default: 'list' },
})

const attrs = useAttrs()
const restAttrs = computed(() => attrs)
</script>
