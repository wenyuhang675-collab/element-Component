<template>
  <el-result v-bind="restAttrs" :icon="icon" :title="title" :sub-title="subTitle">
    <!-- 自定义图标插槽（如加载动画） -->
    <template #icon>
      <slot name="icon" />
    </template>

    <!-- 额外操作区：默认放一个「返回首页」按钮 -->
    <template #extra>
      <slot name="extra">
        <el-button v-if="backText" type="primary" @click="onBack">{{ backText }}</el-button>
      </slot>
    </template>
  </el-result>
</template>

<script setup>
import { computed, useAttrs } from 'vue'

/**
 * ProResult —— 结果页封装（操作成功/失败反馈、支付结果页场景）
 * 特性：
 * 1. status 快速切换 成功/失败/警告/信息 四种反馈
 * 2. 内置「返回」按钮并触发 back 事件，也支持通过 extra 插槽完全自定义
 *
 * 用法：
 * <ProResult status="success" title="支付成功" sub-title="订单号：20260806001"
 *   @back="router.push('/')" />
 */
const props = defineProps({
  /** 结果状态：success | error | warning | info */
  status: { type: String, default: 'success' },
  /** 自定义图标（覆盖 status 默认图标） */
  icon: { type: String, default: '' },
  /** 主标题 */
  title: { type: String, default: '' },
  /** 副标题/描述 */
  subTitle: { type: String, default: '' },
  /** 返回按钮文字（空则不显示默认按钮） */
  backText: { type: String, default: '返 回' },
})

const emit = defineEmits(['back'])

const attrs = useAttrs()
const restAttrs = computed(() => attrs)

function onBack() {
  emit('back')
}
</script>
