<template>
  <el-popconfirm
    v-bind="restAttrs"
    :title="title"
    :width="width"
    :confirm-button-text="confirmText"
    :cancel-button-text="cancelText"
    :confirm-button-type="confirmType"
    @confirm="onConfirm"
    @cancel="onCancel"
  >
    <template #reference>
      <slot />
    </template>
  </el-popconfirm>
</template>

<script setup>
import { computed, useAttrs } from 'vue'

/**
 * ProPopconfirm —— 二次确认封装（删除等危险操作场景）
 * 特性：
 * 1. 统一确认文案、危险色确认按钮，只需包裹一个触发按钮
 * 2. @confirm / @cancel 事件回调；配合异步操作实现"二次确认 + 删除"业务闭环
 *
 * 用法：
 * <ProPopconfirm title="确定删除该用户吗？" @confirm="handleDelete(row)">
 *   <el-button link type="danger">删除</el-button>
 * </ProPopconfirm>
 */
const props = defineProps({
  /** 提示文案 */
  title: { type: String, default: '确定要删除该数据吗？' },
  /** 确认按钮文字 */
  confirmText: { type: String, default: '确 定' },
  /** 取消按钮文字 */
  cancelText: { type: String, default: '取 消' },
  /** 确认按钮类型 */
  confirmType: { type: String, default: 'danger' },
  /** 气泡宽度 */
  width: { type: [String, Number], default: 220 },
})

const emit = defineEmits(['confirm', 'cancel'])

const attrs = useAttrs()
const restAttrs = computed(() => {
  const { onConfirm: _onConfirm, onCancel: _onCancel, ...rest } = attrs
  return rest
})

function onConfirm() {
  emit('confirm')
}

function onCancel() {
  emit('cancel')
}
</script>
