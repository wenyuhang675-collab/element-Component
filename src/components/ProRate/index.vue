<template>
  <el-rate
    v-bind="restAttrs"
    :model-value="modelValue"
    :max="max"
    :disabled="disabled"
    :allow-half="allowHalf"
    :show-text="showText"
    :texts="texts"
    @update:model-value="onChange"
    @change="onChangeEvent"
  />
</template>

<script setup>
import { computed, useAttrs } from 'vue'

/**
 * ProRate —— 评分封装（评价、满意度调查、星级展示场景）
 * 特性：
 * 1. v-model 双向绑定，支持半星与自定义文案
 * 2. 只读模式（disabled）常用于详情页展示星级
 *
 * 用法：
 * <ProRate v-model="score" allow-half show-text />
 * <ProRate :model-value="4" disabled />
 */
const props = defineProps({
  /** 绑定值（v-model） */
  modelValue: { type: Number, default: 0 },
  /** 最大评分 */
  max: { type: Number, default: 5 },
  /** 是否只读（展示模式） */
  disabled: { type: Boolean, default: false },
  /** 是否允许半星 */
  allowHalf: { type: Boolean, default: false },
  /** 是否显示辅助文字 */
  showText: { type: Boolean, default: false },
  /** 辅助文字（未选中/部分选中/全部选中） */
  texts: {
    type: Array,
    default: () => ['极差', '失望', '一般', '满意', '惊喜'],
  },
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

function onChangeEvent(val) {
  emit('change', val)
}
</script>
