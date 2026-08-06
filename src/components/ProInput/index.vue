<template>
  <el-input
    v-bind="attrs"
    :model-value="modelValue"
    :placeholder="placeholder"
    :clearable="clearable"
  />
</template>

<script setup>
import { useAttrs } from 'vue'

/**
 * ProInput —— el-input 二次封装
 * 特性：
 * 1. 统一默认 placeholder、默认可清除（clearable）
 * 2. v-model 正常使用（modelValue 走 props，update:modelValue 走 attrs 透传）
 * 3. disabled、maxlength、prefix-icon 等其余属性全部透传给 el-input
 */
const props = defineProps({
  /** 绑定值 */
  modelValue: { type: [String, Number], default: '' },
  /** 占位提示 */
  placeholder: { type: String, default: '请输入内容' },
  /** 是否显示清除按钮 */
  clearable: { type: Boolean, default: true },
})

// 关闭透传挂载，避免与手动 v-bind 冲突
defineOptions({ inheritAttrs: false })

const attrs = useAttrs()
</script>
