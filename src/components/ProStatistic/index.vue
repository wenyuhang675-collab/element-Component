<template>
  <div class="pro-statistic" :style="{ width: width }">
    <!-- 左侧图标（可选，如趋势/类型图标） -->
    <div v-if="$slots.icon || icon" class="pro-statistic__icon" :style="{ background: iconBg }">
      <slot name="icon">
        <el-icon :size="22"><component :is="icon" /></el-icon>
      </slot>
    </div>

    <div class="pro-statistic__body">
      <span class="pro-statistic__title">{{ title }}</span>
      <el-statistic v-bind="restAttrs" :value="value" :precision="precision" :group-separator="groupSeparator">
        <!-- 前缀/后缀插槽 -->
        <template v-if="$slots.prefix" #prefix>
          <slot name="prefix" />
        </template>
        <template v-if="$slots.suffix" #suffix>
          <slot name="suffix" />
        </template>
      </el-statistic>
      <!-- 辅助说明（对比上期等） -->
      <span v-if="note" class="pro-statistic__note">{{ note }}</span>
    </div>
  </div>
</template>

<script setup>
import { computed, useAttrs } from 'vue'

/**
 * ProStatistic —— 统计数值封装（数据看板、指标卡场景）
 * 特性：
 * 1. title + value 声明式指标，支持千分位分隔与小数精度
 * 2. 左侧可选图标 + 图标底色，note 辅助说明（如同比上期）
 *
 * 用法：
 * <ProStatistic title="今日销售额" :value="128900" :precision="2" suffix="¥">
 *   <template #icon><el-icon><Money /></el-icon></template>
 * </ProStatistic>
 */
const props = defineProps({
  /** 标题 */
  title: { type: String, default: '' },
  /** 数值 */
  value: { type: [String, Number], default: 0 },
  /** 小数精度 */
  precision: { type: Number, default: 0 },
  /** 是否千分位分隔 */
  groupSeparator: { type: Boolean, default: true },
  /** 左侧图标组件（也可用 #icon 插槽） */
  icon: { type: [Object, String], default: null },
  /** 图标底色（浅色主题建议用浅色底） */
  iconBg: { type: String, default: 'var(--el-color-primary-light-9)' },
  /** 图标主色 */
  iconColor: { type: String, default: 'var(--el-color-primary)' },
  /** 辅助说明文案 */
  note: { type: String, default: '' },
  /** 卡片宽度 */
  width: { type: String, default: '100%' },
})

const attrs = useAttrs()
const restAttrs = computed(() => {
  const { onClick: _onClick, ...rest } = attrs
  return rest
})
</script>

<style scoped>
.pro-statistic {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 18px 20px;
  background: var(--el-bg-color);
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 8px;
  transition: box-shadow 0.2s;
}

.pro-statistic:hover {
  box-shadow: var(--el-box-shadow-light);
}

.pro-statistic__icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 8px;
  flex-shrink: 0;
  color: v-bind(iconColor);
}

.pro-statistic__body {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.pro-statistic__title {
  font-size: 13px;
  color: var(--el-text-color-secondary);
  margin-bottom: 4px;
}

.pro-statistic__body :deep(.el-statistic__content) {
  font-size: 26px;
  font-weight: 600;
  color: var(--el-text-color-primary);
  line-height: 1.2;
}

.pro-statistic__note {
  margin-top: 4px;
  font-size: 12px;
  color: var(--el-text-color-secondary);
}
</style>
