<template>
  <el-descriptions v-bind="restAttrs" :title="title" :column="column" :border="border">
    <el-descriptions-item
      v-for="item in items"
      :key="item.label"
      :label="item.label"
      :span="item.span"
      :width="item.width"
      :min-width="item.minWidth"
    >
      <slot :name="item.slot" :data="data">
        {{
          item.formatter
            ? item.formatter(data)
            : data[item.prop] ?? item.emptyText ?? '-'
        }}
      </slot>
    </el-descriptions-item>
  </el-descriptions>
</template>

<script setup>
import { computed, useAttrs } from 'vue'

/**
 * ProDescriptions —— 详情描述列表封装（详情页场景）
 * 特性：
 * 1. items 声明式配置字段，支持 formatter 格式化与自定义插槽
 * 2. 空值统一展示 '-'
 *
 * 用法：
 * <ProDescriptions :data="user" :items="[
 *   { label: '姓名', prop: 'name' },
 *   { label: '状态', prop: 'status', slot: 'status' },
 * ]" title="用户详情" />
 */
const props = defineProps({
  /** 详情数据对象 */
  data: { type: Object, default: () => ({}) },
  /** 字段配置：[{ label, prop, span, slot, formatter, emptyText }] */
  items: { type: Array, default: () => [] },
  /** 标题 */
  title: { type: String, default: '' },
  /** 一行展示几列 */
  column: { type: Number, default: 3 },
  /** 是否带边框 */
  border: { type: Boolean, default: true },
})

const attrs = useAttrs()
const restAttrs = computed(() => attrs)
</script>
