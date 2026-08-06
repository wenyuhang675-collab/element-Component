<template>
  <el-input-number
    v-bind="restAttrs"
    :model-value="modelValue"
    :min="min"
    :max="max"
    :step="step"
    :precision="precision"
    :controls-position="controlsPosition"
    :disabled="disabled"
    :placeholder="placeholder"
    @update:model-value="onChange"
    @change="onChangeEvent"
  />
</template>

<script setup>
import { computed, useAttrs } from 'vue'

/**
 * ProInputNumber —— 数字输入框封装（数量、金额、库存录入场景）
 * 特性：
 * 1. 统一边界（min/max）与步进（step），支持小数精度
 * 2. v-model 双向绑定，change 事件转发（返回 (value, oldValue)）
 *
 * 用法：
 * <ProInputNumber v-model="count" :min="1" :max="99" />
 */
const props = defineProps({
  /** 绑定值（v-model） */
  modelValue: { type: Number, default: undefined },
  /** 最小值 */
  min: { type: Number, default: -Infinity },
  /** 最大值 */
  max: { type: Number, default: Infinity },
  /** 步长 */
  step: { type: Number, default: 1 },
  /** 小数精度 */
  precision: { type: Number, default: 0 },
  /** 控件位置：'' | 'right' */
  controlsPosition: { type: String, default: '' },
  /** 是否禁用 */
  disabled: { type: Boolean, default: false },
  /** 占位提示 */
  placeholder: { type: String, default: '' },
})

const emit = defineEmits(['update:modelValue', 'change'])

const attrs = useAttrs()
const restAttrs = computed(() => {
  const {
    onChange: _onChange,
    onUpdate: _onUpdate,
    ...rest
  } = attrs
  return rest
})

function onChange(val) {
  emit('update:modelValue', val)
}

function onChangeEvent(val, oldVal) {
  emit('change', val, oldVal)
}
</script>
