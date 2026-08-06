<template>
  <el-switch
    v-bind="attrs"
    :model-value="modelValue"
    :active-text="activeText"
    :inactive-text="inactiveText"
    :inline-prompt="inlinePrompt"
  />
</template>

<script setup>
import { useAttrs } from 'vue'

/**
 * ProSwitch —— el-switch 二次封装
 * 特性：
 * 1. 统一开启/关闭文案与内联提示样式，规范项目开关风格
 * 2. v-model 正常使用，active-value、inactive-value、disabled 等其余属性全部透传
 */
const props = defineProps({
  /** 绑定值（boolean） */
  modelValue: { type: [Boolean, String, Number], default: false },
  /** 开启时显示的文字 */
  activeText: { type: String, default: '开' },
  /** 关闭时显示的文字 */
  inactiveText: { type: String, default: '关' },
  /** 文字是否以内联方式显示（不换行） */
  inlinePrompt: { type: Boolean, default: true },
})

defineOptions({ inheritAttrs: false })

const attrs = useAttrs()
</script>
