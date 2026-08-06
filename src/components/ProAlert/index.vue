<template>
  <el-alert
    v-bind="restAttrs"
    :title="title"
    :description="description"
    :type="type"
    :closable="closable"
    :show-icon="showIcon"
    :center="center"
    @close="onClose"
  >
    <slot />
  </el-alert>
</template>

<script setup>
import { computed, useAttrs } from 'vue'

/**
 * ProAlert —— 警告提示封装（系统公告、操作提示、异常提醒场景）
 * 特性：
 * 1. 统一语义化 type（success/info/warning/error）与图标，默认可关闭
 * 2. close 事件转发，title + description 声明式配置
 *
 * 用法：
 * <ProAlert title="注意" description="批量操作不可撤销" type="warning" />
 */
const props = defineProps({
  /** 标题 */
  title: { type: String, default: '' },
  /** 描述内容 */
  description: { type: String, default: '' },
  /** 类型：success | info | warning | error */
  type: { type: String, default: 'info' },
  /** 是否可关闭 */
  closable: { type: Boolean, default: true },
  /** 是否显示图标 */
  showIcon: { type: Boolean, default: true },
  /** 文字是否居中 */
  center: { type: Boolean, default: false },
})

const emit = defineEmits(['close'])

const attrs = useAttrs()
const restAttrs = computed(() => attrs)

function onClose() {
  emit('close')
}
</script>
