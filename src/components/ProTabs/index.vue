<template>
  <el-tabs
    v-bind="restAttrs"
    :model-value="modelValue"
    :type="type"
    @update:model-value="onChange"
    @tab-click="onTabClick"
    @tab-remove="onTabRemove"
  >
    <el-tab-pane
      v-for="tab in tabs"
      :key="tab.name"
      :label="tab.label"
      :name="tab.name"
      :disabled="tab.disabled"
      :closable="tab.closable"
      :lazy="tab.lazy"
    />
  </el-tabs>
</template>

<script setup>
import { computed, useAttrs } from 'vue'

/**
 * ProTabs —— 标签页封装（详情页多 Tab 导航场景）
 * 特性：
 * 1. tabs 声明式配置，v-model 双向绑定当前激活项
 * 2. 统一 tab-click / tab-remove 事件转发，支持动态新增/关闭标签
 *
 * 用法：
 * <ProTabs v-model="active" :tabs="[
 *   { label: '基本信息', name: 'base' },
 *   { label: '操作记录', name: 'logs' },
 * ]" />
 */
const props = defineProps({
  /** 当前激活标签的 name（v-model） */
  modelValue: { type: [String, Number], default: '' },
  /** 标签配置：[{ label, name, disabled, closable, lazy }] */
  tabs: { type: Array, default: () => [] },
  /** 风格：'default' | 'card' | 'border-card' */
  type: { type: String, default: 'default' },
})

const emit = defineEmits(['update:modelValue', 'tab-click', 'tab-remove'])

const attrs = useAttrs()
// 排除与内部重复的监听器，避免重复触发
const restAttrs = computed(() => {
  const {
    onClick: _onClick,
    onUpdate: _onUpdate,
    onTabClick: _onTabClick,
    onTabRemove: _onTabRemove,
    ...rest
  } = attrs
  return rest
})

function onChange(name) {
  emit('update:modelValue', name)
}

function onTabClick(pane) {
  emit('tab-click', pane)
}

function onTabRemove(name) {
  emit('tab-remove', name)
}
</script>
