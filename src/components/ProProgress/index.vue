<template>
  <el-progress
    v-bind="restAttrs"
    :percentage="percentage"
    :type="type"
    :status="status"
    :show-text="showText"
    :text-inside="textInside"
    :stroke-width="strokeWidth"
    :width="width"
  >
    <!-- 自定义进度文字插槽 -->
    <slot :percentage="percentage" />
  </el-progress>
</template>

<script setup>
import { computed, useAttrs } from 'vue'

/**
 * ProProgress —— 进度条封装（任务完成度、容量占比、上传进度场景）
 * 特性：
 * 1. 统一语义化 status 映射（success/exception/warning），颜色与主题一致
 * 2. 线形/环形自由切换，text-inside 内嵌文字，支持自定义插槽
 *
 * 用法：
 * <ProProgress :percentage="80" status="success" />
 * <ProProgress :percentage="60" type="circle" :width="120" />
 */
const props = defineProps({
  /** 百分比（0-100） */
  percentage: { type: Number, default: 0 },
  /** 类型：line | circle | dashboard */
  type: { type: String, default: 'line' },
  /** 语义化状态：'' | success | exception | warning */
  status: { type: String, default: '' },
  /** 是否显示进度文字 */
  showText: { type: Boolean, default: true },
  /** 文字是否在进度条内部（仅 line 有效） */
  textInside: { type: Boolean, default: false },
  /** 进度条宽度 */
  strokeWidth: { type: Number, default: 8 },
  /** 环形进度条画布宽度 */
  width: { type: Number, default: 126 },
})

const attrs = useAttrs()
const restAttrs = computed(() => attrs)
</script>
