<template>
  <el-transfer
    v-bind="restAttrs"
    :model-value="modelValue"
    :data="data"
    :titles="titles"
    :filterable="filterable"
    :props="transferProps"
    :target-order="targetOrder"
    @update:model-value="onChange"
    @change="onChangeEvent"
  />
</template>

<script setup>
import { computed, useAttrs } from 'vue'

/**
 * ProTransfer —— 穿梭框封装（角色分配、权限配置、成员调整场景）
 * 特性：
 * 1. data + v-model 绑定已选 key 数组，声明式配置数据字段名
 * 2. 内置可搜索过滤与标题，适用于权限/人员分配
 *
 * 用法：
 * <ProTransfer v-model="roles" :data="allRoles" :titles="['可分配', '已分配']" filterable />
 */
const props = defineProps({
  /** 已选中的 key 数组（v-model） */
  modelValue: { type: Array, default: () => [] },
  /** 数据源：[{ key, label, disabled, ... }] */
  data: { type: Array, default: () => [] },
  /** 左右标题 */
  titles: { type: Array, default: () => ['源列表', '目标列表'] },
  /** 是否可搜索过滤 */
  filterable: { type: Boolean, default: true },
  /** 字段映射：{ key, label, disabled } */
  transferProps: {
    type: Object,
    default: () => ({ key: 'key', label: 'label', disabled: 'disabled' }),
  },
  /** 目标列表排序：original | push | unshift */
  targetOrder: { type: String, default: 'push' },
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

function onChangeEvent(value, direction, movedKeys) {
  emit('change', value, direction, movedKeys)
}
</script>
