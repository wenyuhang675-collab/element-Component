<template>
  <el-drawer
    v-bind="restAttrs"
    :model-value="modelValue"
    :title="title"
    :size="size"
    @update:model-value="onVisibleChange"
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
  </el-drawer>
</template>

<script setup>
import { computed, useAttrs } from 'vue'

/**
 * ProDrawer —— 抽屉封装（el-drawer 二次封装）
 * 特性：
 * 1. 统一标题、尺寸与底部 取消/确定 按钮，适合详情、编辑等侧滑场景
 * 2. 确定按钮支持 loading（confirmLoading 由父组件控制，用于提交接口等待）
 * 3. 关闭 / 取消自动关闭并触发 cancel 事件
 */
const props = defineProps({
  /** 是否显示 */
  modelValue: { type: Boolean, default: false },
  /** 标题 */
  title: { type: String, default: '提示' },
  /** 抽屉宽度（百分比或像素） */
  size: { type: [String, Number], default: '30%' },
  /** 确认按钮文字 */
  confirmText: { type: String, default: '确 定' },
  /** 取消按钮文字 */
  cancelText: { type: String, default: '取 消' },
  /** 确认按钮 loading（提交接口期间传 true） */
  confirmLoading: { type: Boolean, default: false },
  /** 是否显示底部按钮区 */
  showFooter: { type: Boolean, default: true },
})

const emit = defineEmits(['update:modelValue', 'confirm', 'cancel'])

const attrs = useAttrs()
const restAttrs = computed(() => {
  const { onClick: _onClick, ...rest } = attrs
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
</script>
