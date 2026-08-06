<template>
  <el-radio-group v-bind="attrs" :model-value="modelValue">
    <el-radio
      v-for="opt in options"
      :key="opt[valueKey]"
      :value="opt[valueKey]"
      :disabled="opt.disabled"
    >
      {{ opt[labelKey] }}
    </el-radio>
  </el-radio-group>
</template>

<script setup>
import { useAttrs } from 'vue'

/**
 * ProRadioGroup —— el-radio-group 二次封装
 * 特性：
 * 1. options 声明式配置选项，支持自定义 value/label 字段名
 * 2. v-model 正常使用，disabled、size 等其余属性全部透传
 */
const props = defineProps({
  /** 绑定值 */
  modelValue: { type: [String, Number, Boolean], default: '' },
  /** 选项数组，例如 [{ label: '选项A', value: 1, disabled: false }] */
  options: { type: Array, default: () => [] },
  /** value 字段名 */
  valueKey: { type: String, default: 'value' },
  /** label 字段名 */
  labelKey: { type: String, default: 'label' },
})

defineOptions({ inheritAttrs: false })

const attrs = useAttrs()
</script>
