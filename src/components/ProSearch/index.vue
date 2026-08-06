<template>
  <ProForm
    :model="props.model"
    @update:model="handleModelChange"
    :fields="fields"
    inline
    :label-width="labelWidth"
    :submit="handleSearch"
    @reset="onReset"
  >
    <!-- 覆盖默认按钮为 查询/重置 -->
    <template #action="{ submit, reset, submitting }">
      <slot name="action" :search="submit" :reset="reset" :submitting="submitting">
        <ProButton type="primary" :auto-loading="true" @click="submit">
          <el-icon style="margin-right: 4px"><Search /></el-icon>
          {{ searchText }}
        </ProButton>
        <el-button :disabled="submitting" @click="reset">{{ resetText }}</el-button>
      </slot>
    </template>
  </ProForm>
</template>

<script setup>
import { Search } from '@element-plus/icons-vue'

/**
 * ProSearch —— 查询表单封装（后台列表页搜索区）
 * 特性：
 * 1. 基于 ProForm：行内紧凑布局，fields 声明式配置，自动还原默认值
 * 2. 内置 查询/重置 按钮；search 函数（返回 Promise）期间查询按钮自动 loading
 * 3. 查询触发 search 事件，重置触发 reset 事件
 */
const props = defineProps({
  /** 查询表单数据（v-model:model） */
  model: { type: Object, default: () => ({}) },
  /** 查询字段 schema（与 ProForm fields 一致，一般无 required） */
  fields: { type: Array, default: () => [] },
  /** 标签宽度 */
  labelWidth: { type: String, default: 'auto' },
  /** 查询按钮文字 */
  searchText: { type: String, default: '查 询' },
  /** 重置按钮文字 */
  resetText: { type: String, default: '重 置' },
  /** 异步查询处理函数：(model) => Promise，期间查询按钮自动 loading */
  search: { type: Function, default: null },
})

// 新增 update:model 事件，用于同步修改父组件的 model
const emit = defineEmits(['search', 'reset', 'update:model'])

// ProForm 内部表单值变化时，通知父组件更新 model
const handleModelChange = (newModel) => {
  emit('update:model', newModel)
}

async function handleSearch() {
  if (typeof props.search === 'function') {
    await props.search({ ...props.model })
  }
  emit('search', { ...props.model })
}

function onReset(model) {
  emit('reset', model)
}
</script>