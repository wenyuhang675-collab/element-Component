<template>
  <el-dialog
    v-bind="restAttrs"
    :model-value="modelValue"
    :title="title"
    :width="width"
    :close-on-click-modal="closeOnClickModal"
    @update:model-value="onVisibleChange"
    @close="onClose"
  >
    <!-- 内容区插槽 -->
    <slot />

    <!-- 底部按钮：可自定义，默认带 取消 / 确定（确认支持 loading） -->
    <template #footer>
      <slot v-if="showFooter" name="footer">
        <el-button :disabled="confirmLoading" @click="handleCancel">
          {{ cancelText }}
        </el-button>
        <el-button type="primary" :loading="confirmLoading" @click="handleConfirm">
          {{ confirmText }}
        </el-button>
      </slot>
    </template>
  </el-dialog>
</template>

<script setup>
import { computed, useAttrs } from 'vue'

/**
 * ProDialog —— el-dialog 二次封装
 * 特性：
 * 1. 统一标题、宽度、底部 取消/确定 按钮，无需重复书写 footer
 * 2. 确定按钮支持 loading（confirmLoading 由父组件控制，用于提交接口等待）
 * 3. 点击取消 / 关闭自动关闭弹窗并触发 cancel 事件
 */
const props = defineProps({
  /** 是否显示 */
  modelValue: { type: Boolean, default: false },
  /** 标题 */
  title: { type: String, default: '提示' },
  /** 宽度 */
  width: { type: [String, Number], default: '520px' },
  /** 确认按钮文字 */
  confirmText: { type: String, default: '确 定' },
  /** 取消按钮文字 */
  cancelText: { type: String, default: '取 消' },
  /** 确认按钮 loading（提交接口期间传 true） */
  confirmLoading: { type: Boolean, default: false },
  /** 点击遮罩是否关闭 */
  closeOnClickModal: { type: Boolean, default: false },
  /** 是否显示底部按钮区 */
  showFooter: { type: Boolean, default: true },
})

const emit = defineEmits(['update:modelValue', 'confirm', 'cancel', 'close'])

const attrs = useAttrs()
const restAttrs = computed(() => {
  const { onClick, onOpen, onClose, onOpened, onClosed, onOpenAutoFocus, onCloseAutoFocus, ...rest } =
    attrs
  return rest
})

function onVisibleChange(val) {
  emit('update:modelValue', val)
}

function handleCancel() {
  emit('cancel')
  emit('update:modelValue', false)
}

function handleConfirm() {
  emit('confirm')
}

function onClose() {
  emit('close')
}
</script>
