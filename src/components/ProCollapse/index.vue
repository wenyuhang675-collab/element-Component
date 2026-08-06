<template>
  <el-collapse
    v-bind="restAttrs"
    :model-value="activeNames"
    :accordion="accordion"
    @update:model-value="onChange"
  >
    <el-collapse-item
      v-for="item in items"
      :key="item.name"
      :name="item.name"
      :title="item.title"
      :disabled="item.disabled"
    >
      <!-- 自定义标题插槽：item.slotTitle -->
      <template #title>
        <slot v-if="item.slotTitle" :name="item.slotTitle" :item="item">
          {{ item.title }}
        </slot>
        <span v-else>{{ item.title }}</span>
      </template>

      <!-- 内容：默认渲染 item.content，也可自定义插槽 -->
      <slot v-if="item.slot" :name="item.slot" :item="item">
        {{ item.content }}
      </slot>
      <slot v-else name="default" :item="item">
        {{ item.content }}
      </slot>
    </el-collapse-item>
  </el-collapse>
</template>

<script setup>
import { computed, useAttrs } from 'vue'

/**
 * ProCollapse —— 折叠面板封装（分组配置、FAQ、帮助中心场景）
 * 特性：
 * 1. items 声明式配置：[{ name, title, content, disabled, slot, slotTitle }]
 * 2. v-model:active-names 双向绑定展开项，accordion 手风琴模式
 *
 * 用法：
 * <ProCollapse v-model:active-names="active" :items="[
 *   { name: '1', title: '什么是 Pro 组件？', content: '...' },
 * ]" />
 */
const props = defineProps({
  /** 当前展开的 name 数组（v-model:active-names），accordion 时为单个 name */
  activeNames: { type: [Array, String, Number], default: () => [] },
  /** 面板配置：[{ name, title, content, disabled, slot, slotTitle }] */
  items: { type: Array, default: () => [] },
  /** 手风琴模式：同时只展开一个 */
  accordion: { type: Boolean, default: false },
})

const emit = defineEmits(['update:activeNames'])

const attrs = useAttrs()
const restAttrs = computed(() => {
  const { onUpdate: _onUpdate, ...rest } = attrs
  return rest
})

function onChange(val) {
  emit('update:activeNames', val)
}
</script>
