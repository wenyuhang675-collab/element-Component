<template>
  <el-cascader
    v-bind="attrs"
    :model-value="modelValue"
    :options="options"
    :props="cascaderProps"
    :placeholder="placeholder"
    :clearable="clearable"
    :check-strictly="checkStrictly"
    :emit-path="emitPath"
  />
</template>

<script setup>
import { useAttrs } from 'vue'

/**
 * ProCascader —— 级联选择器封装（省市区、组织层级等场景）
 * 特性：
 * 1. 统一 placeholder、默认可清除
 * 2. options 声明式数据，支持自定义 value/label/children 字段名
 * 3. check-strictly 开启后任意层级可单选（如仅选省）；emit-path 控制返回值为路径数组还是叶子值
 */
const props = defineProps({
  /** 绑定值（emit-path=true 时为路径值数组） */
  modelValue: { type: Array, default: () => [] },
  /** 级联数据，例如 [{ value, label, children }] */
  options: { type: Array, default: () => [] },
  /** 字段映射：{ value, label, children } */
  cascaderProps: {
    type: Object,
    default: () => ({ value: 'value', label: 'label', children: 'children' }),
  },
  /** 占位提示 */
  placeholder: { type: String, default: '请选择' },
  /** 是否显示清除按钮 */
  clearable: { type: Boolean, default: true },
  /** 是否允许任一层级选择（true 可仅选父级） */
  checkStrictly: { type: Boolean, default: false },
  /** 选中值是否为完整路径数组 */
  emitPath: { type: Boolean, default: true },
})

defineOptions({ inheritAttrs: false })
const attrs = useAttrs()
</script>
