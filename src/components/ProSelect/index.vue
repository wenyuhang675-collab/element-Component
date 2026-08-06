<template>
  <el-select
    v-bind="attrs"
    :model-value="modelValue"
    :placeholder="placeholder"
    :clearable="clearable"
    :multiple="multiple"
  >
    <el-option
      v-for="opt in options"
      :key="opt[valueKey]"
      :label="opt[labelKey]"
      :value="opt[valueKey]"
      :disabled="opt.disabled"
    />
  </el-select>
</template>

<script setup>
import { useAttrs } from 'vue'

/**
 * ProSelect —— el-select 二次封装
 * 特性：
 * 1. 统一默认 placeholder、默认可清除
 * 2. options 声明式配置选项，支持自定义 value/label 字段名（如接口返回 { code, name }）
 * 3. v-model 正常使用，其余属性（filterable、multiple-limit 等）全部透传
 */
const props = defineProps({
  /** 绑定值（单选为 string/number，多选为数组） */
  modelValue: { type: [String, Number, Array], default: '' },
  /** 选项数组，例如 [{ label: '选项A', value: 1, disabled: false }] */
  options: { type: Array, default: () => [] },
  /** value 字段名 */
  valueKey: { type: String, default: 'value' },
  /** label 字段名 */
  labelKey: { type: String, default: 'label' },
  /** 占位提示 */
  placeholder: { type: String, default: '请选择' },
  /** 是否显示清除按钮 */
  clearable: { type: Boolean, default: true },
  /** 是否多选 */
  multiple: { type: Boolean, default: false },
})

defineOptions({ inheritAttrs: false })

const attrs = useAttrs()
</script>
