<template>
  <el-tag :type="tagType" :size="size" :effect="effect" :round="round">
    <slot>{{ label }}</slot>
  </el-tag>
</template>

<script setup>
import { computed } from 'vue'

/**
 * ProTag —— el-tag 二次封装（状态标签）
 * 特性：
 * 1. 通过 map 配置状态映射，自动渲染文案与颜色，避免页面内重复写 v-if 判断
 * 2. 支持自定义插槽覆盖内容
 *
 * 用法示例：
 * <ProTag :status="row.status" :map="{ 1: { label: '启用', type: 'success' }, 0: { label: '停用', type: 'danger' } }" />
 */
const props = defineProps({
  /** 状态值（会作为 map 的 key） */
  status: { type: [String, Number], default: '' },
  /** 状态映射表：{ [status]: { label: '启用', type: 'success' } } */
  map: { type: Object, default: () => ({}) },
  /** 尺寸：large / default / small */
  size: { type: String, default: 'default' },
  /** 主题：dark / light / plain */
  effect: { type: String, default: 'light' },
  /** 是否圆角 */
  round: { type: Boolean, default: false },
})

const tagType = computed(() => props.map[props.status]?.type || 'info')
const label = computed(() => props.map[props.status]?.label ?? props.status)
</script>
