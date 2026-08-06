<template>
  <el-button
    v-bind="restAttrs"
    :type="type"
    :size="size"
    :round="round"
    :plain="plain"
    :loading="innerLoading"
    :disabled="disabled || innerLoading"
    @click="handleClick"
  >
    <slot />
  </el-button>
</template>

<script setup>
import { computed, ref, useAttrs } from 'vue'

/**
 * ProButton —— el-button 二次封装
 * 特性：
 * 1. 统一默认类型（primary）、尺寸，规范项目按钮风格
 * 2. autoLoading：点击自动进入 loading，等待 @click 回调（支持 Promise）结束后恢复，防重复提交
 * 3. 其余属性（icon、native-type、circle 等）全部透传给 el-button
 */
const props = defineProps({
  /** 按钮类型，默认主色 */
  type: { type: String, default: 'primary' },
  /** 尺寸，可选 large / default / small */
  size: { type: String, default: 'default' },
  /** 是否圆角按钮 */
  round: { type: Boolean, default: false },
  /** 是否朴素按钮 */
  plain: { type: Boolean, default: false },
  /** 是否禁用 */
  disabled: { type: Boolean, default: false },
  /** 开启后点击自动 loading，等待点击回调完成 */
  autoLoading: { type: Boolean, default: false },
})

const emit = defineEmits(['click'])

const attrs = useAttrs()
// 从 attrs 中取出父组件 @click 回调，其余属性透传给 el-button
const restAttrs = computed(() => {
  const { onClick: _onClick, ...rest } = attrs
  return rest
})
// 父组件传入的点击回调（可能是异步函数 / Promise）
const onClick = computed(() => attrs.onClick)

const innerLoading = ref(false)

async function handleClick(evt) {
  if (innerLoading.value) return
  if (props.autoLoading) innerLoading.value = true
  try {
    // 优先执行父组件传入的点击回调（可能返回 Promise）
    if (typeof onClick.value === 'function') {
      await onClick.value(evt)
    } else {
      emit('click', evt)
    }
  } finally {
    if (props.autoLoading) innerLoading.value = false
  }
}
</script>
