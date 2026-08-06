<template>
  <el-steps
    v-bind="restAttrs"
    :active="active"
    :process-status="processStatus"
    :finish-status="finishStatus"
    :align-center="alignCenter"
  >
    <el-step
      v-for="(step, index) in steps"
      :key="index"
      :title="step.title"
      :description="step.description"
      :status="step.status"
    />
  </el-steps>
</template>

<script setup>
import { computed, useAttrs } from 'vue'

/**
 * ProSteps —— 步骤条封装（流程审批、进度展示场景）
 * 特性：
 * 1. active 控制当前进度，统一完成/进行中状态样式
 * 2. steps 声明式配置，支持单个步骤自定义状态
 *
 * 用法：
 * <ProSteps :active="2" :steps="[{ title: '提交申请' }, { title: '部门审核' }, { title: '完成' }]" />
 */
const props = defineProps({
  /** 当前激活步骤索引（从 0 开始） */
  active: { type: Number, default: 0 },
  /** 步骤数组：[{ title, description, status }]，status 可单个覆盖（wait/process/finish/error） */
  steps: { type: Array, default: () => [] },
  /** 进行中状态 */
  processStatus: { type: String, default: 'process' },
  /** 已完成状态 */
  finishStatus: { type: String, default: 'success' },
  /** 是否居中对齐 */
  alignCenter: { type: Boolean, default: true },
})

const attrs = useAttrs()
const restAttrs = computed(() => attrs)
</script>
