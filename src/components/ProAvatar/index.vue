<template>
  <!-- 有图片 src 时直接展示头像 -->
  <el-avatar v-if="src" v-bind="restAttrs" :src="src" :size="size" :shape="shape" />

  <!-- 无图片：优先 icon，否则取 name 首字符 -->
  <el-avatar v-else v-bind="restAttrs" :size="size" :shape="shape" :style="{ background: computedBg }">
    <el-icon v-if="icon" :size="size > 32 ? 20 : 14">
      <component :is="icon" />
    </el-icon>
    <span v-else-if="name">{{ name.charAt(0) }}</span>
  </el-avatar>
</template>

<script setup>
import { computed, useAttrs } from 'vue'

/**
 * ProAvatar —— 头像封装（用户列表、评论、成员展示场景）
 * 特性：
 * 1. 优先展示 src 图片；无图片时展示 name 首字符（如"张"），并自动配色
 * 2. 支持 icon 兜底，size/shape 统一配置
 *
 * 用法：
 * <ProAvatar name="王小明" />
 * <ProAvatar :src="url" :size="48" />
 */
const props = defineProps({
  /** 图片地址（存在时优先展示图片） */
  src: { type: String, default: '' },
  /** 用户名（取首字符作为头像文字） */
  name: { type: String, default: '' },
  /** 兜底图标组件 */
  icon: { type: [Object, String], default: null },
  /** 尺寸（px，或 'large'/'default'/'small'） */
  size: { type: [Number, String], default: 32 },
  /** 形状：circle | square */
  shape: { type: String, default: 'circle' },
  /** 背景色（无图片时生效，默认按 name 首字哈希取主题色系） */
  bg: { type: String, default: '' },
})

const attrs = useAttrs()
const restAttrs = computed(() => attrs)

// name 首字符哈希 → 从一组主题友好色中取一个，保证不同名字颜色稳定且不刺眼
const COLORS = [
  'var(--el-color-primary)',
  'var(--el-color-success)',
  'var(--el-color-warning)',
  'var(--el-color-danger)',
  'var(--el-color-info)',
]

const computedBg = computed(() => {
  if (props.bg) return props.bg
  if (!props.name) return 'var(--el-color-primary-light-8)'
  const code = props.name.charCodeAt(0) || 0
  return COLORS[code % COLORS.length]
})
</script>
