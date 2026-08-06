<template>
  <el-empty v-bind="restAttrs" :description="description" :image-size="imageSize">
    <!-- 空状态图片插槽 -->
    <template v-if="$slots.image" #image>
      <slot name="image" />
    </template>

    <!-- 底部操作区（如「去创建」按钮） -->
    <slot />
  </el-empty>
</template>

<script setup>
import { computed, useAttrs } from 'vue'

/**
 * ProEmpty —— 空状态封装（列表无数据、图表无数据、搜索无结果场景）
 * 特性：
 * 1. 统一空状态文案，可传 description 覆盖
 * 2. 默认插槽放置底部操作（如「新建」「刷新」按钮）
 *
 * 用法：
 * <ProEmpty description="暂无相关记录">
 *   <el-button type="primary">去创建</el-button>
 * </ProEmpty>
 */
const props = defineProps({
  /** 空状态描述文字 */
  description: { type: String, default: '暂无数据' },
  /** 图片尺寸（px） */
  imageSize: { type: Number, default: 120 },
})

const attrs = useAttrs()
const restAttrs = computed(() => attrs)
</script>
