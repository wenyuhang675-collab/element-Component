<template>
  <el-badge
    v-bind="restAttrs"
    :value="value"
    :max="max"
    :is-dot="isDot"
    :hidden="hidden"
    :type="type"
    :show-zero="showZero"
  >
    <slot />
  </el-badge>
</template>

<script setup>
import { computed, useAttrs } from 'vue'

/**
 * ProBadge —— 徽章封装（消息未读数、待办角标场景）
 * 特性：
 * 1. 统一语义化 type 映射（primary/success/warning/danger/info），与主题色一致
 * 2. max 上限展示 99+，isDot 小圆点模式，hidden 支持动态隐藏
 *
 * 用法：
 * <ProBadge :value="8" :max="99"><el-icon><Message /></el-icon></ProBadge>
 */
const props = defineProps({
  /** 显示值（v-model 非必需，通常直接传数字） */
  value: { type: [String, Number], default: 0 },
  /** 超过该值显示为 max+（如 99+） */
  max: { type: Number, default: 99 },
  /** 是否小圆点模式（仅显示红点，不显示数字） */
  isDot: { type: Boolean, default: false },
  /** 是否隐藏徽章（0 时自动隐藏，除非 showZero） */
  hidden: { type: Boolean, default: false },
  /** 徽章类型：primary | success | warning | danger | info */
  type: { type: String, default: 'danger' },
  /** 值为 0 时是否仍然显示 */
  showZero: { type: Boolean, default: false },
})

const attrs = useAttrs()
const restAttrs = computed(() => attrs)
</script>
