<template>
  <el-timeline v-bind="restAttrs">
    <el-timeline-item
      v-for="(item, index) in items"
      :key="index"
      :timestamp="item.timestamp"
      :placement="item.placement"
      :type="item.type"
      :color="item.color"
      :hollow="item.hollow"
      :size="item.size"
      :icon="item.icon"
    >
      <!-- 自定义节点插槽：name 为 item.slot 时走自定义内容 -->
      <slot v-if="item.slot" :name="item.slot" :item="item" :index="index">
        {{ item.content }}
      </slot>
      <!-- 默认直接渲染 content -->
      <slot v-else name="default" :item="item" :index="index">
        {{ item.content }}
      </slot>
    </el-timeline-item>
  </el-timeline>
</template>

<script setup>
import { computed, useAttrs } from 'vue'

/**
 * ProTimeline —— 时间线封装（审批记录、操作日志、动态流场景）
 * 特性：
 * 1. items 声明式配置：content + timestamp + type（颜色语义化）
 * 2. 支持自定义节点插槽（item.slot 命名），内置默认渲染 content
 *
 * 用法：
 * <ProTimeline :items="[
 *   { content: '张三 提交了报销申请', timestamp: '2026-08-06 10:00', type: 'primary' },
 *   { content: '李四 已通过', timestamp: '2026-08-06 11:30', type: 'success' },
 * ]" />
 */
const props = defineProps({
  /** 时间线数据：[{ content, timestamp, placement, type, color, hollow, size, icon, slot }] */
  items: { type: Array, default: () => [] },
})

const attrs = useAttrs()
const restAttrs = computed(() => attrs)
</script>
