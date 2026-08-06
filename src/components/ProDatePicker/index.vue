<template>
  <el-date-picker
    v-bind="attrs"
    :model-value="modelValue"
    :type="type"
    :placeholder="placeholder"
    :format="format"
    :value-format="valueFormat"
    :clearable="clearable"
  />
</template>

<script setup>
import { useAttrs } from 'vue'

/**
 * ProDatePicker —— el-date-picker 二次封装
 * 特性：
 * 1. 统一 placeholder、日期格式与值格式（默认 YYYY-MM-DD），默认可清除
 * 2. v-model 正常使用，disabled、start-placeholder 等其余属性全部透传
 */
const props = defineProps({
  /** 绑定值 */
  modelValue: { type: [String, Number, Date, Array], default: '' },
  /** 类型：date / datetime / daterange / datetimerange / month / year ... */
  type: { type: String, default: 'date' },
  /** 占位提示（范围选择请用 start-placeholder / end-placeholder 透传） */
  placeholder: { type: String, default: '请选择日期' },
  /** 显示格式 */
  format: { type: String, default: 'YYYY-MM-DD' },
  /** 绑定值格式（传空字符串则返回 Date 对象） */
  valueFormat: { type: String, default: 'YYYY-MM-DD' },
  /** 是否显示清除按钮 */
  clearable: { type: Boolean, default: true },
})

defineOptions({ inheritAttrs: false })

const attrs = useAttrs()
</script>
