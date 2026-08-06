<template>
  <div class="pro-table">
    <!-- 表格上方工具栏插槽（如搜索栏、操作按钮） -->
    <div v-if="$slots.toolbar" class="pro-table__toolbar">
      <slot name="toolbar" />
    </div>

    <el-table v-bind="restAttrs" :data="data" :loading="loading">
      <el-table-column
        v-for="col in columns"
        :key="col.prop || col.slot"
        :prop="col.prop"
        :label="col.label"
        :width="col.width"
        :min-width="col.minWidth"
        :fixed="col.fixed"
        :align="col.align || 'left'"
      >
        <template #default="scope">
          <slot :name="col.slot" :row="scope.row" :index="scope.$index">
            {{
              col.formatter
                ? col.formatter(scope.row, scope.$index)
                : col.prop
                  ? scope.row[col.prop]
                  : ''
            }}
          </slot>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页器 -->
    <div v-if="pagination" class="pro-table__pagination">
      <el-pagination
        :current-page="currentPage"
        :page-size="pageSize"
        :page-sizes="pageSizes"
        :total="total"
        layout="total, sizes, prev, pager, next, jumper"
        background
        @current-change="emit('page-change', $event)"
        @size-change="emit('size-change', $event)"
      />
    </div>
  </div>
</template>

<script setup>
import { computed, useAttrs } from 'vue'

/**
 * ProTable —— el-table + el-pagination 二次封装
 * 特性：
 * 1. 通过 columns 配置声明式渲染列，支持自定义列插槽与 formatter
 * 2. 内置分页器，切换页码 / 每页条数时触发 page-change / size-change 事件
 * 3. 支持自定义列：<template #列slot="scope">
 */
const props = defineProps({
  /** 表格数据 */
  data: { type: Array, default: () => [] },
  /**
   * 列配置，例如：
   * [
   *   { prop: 'name', label: '姓名', width: 120 },
   *   { prop: 'status', label: '状态', slot: 'status', formatter: (row) => row.status === 1 ? '启用' : '停用' },
   * ]
   */
  columns: { type: Array, default: () => [] },
  /** 加载中 */
  loading: { type: Boolean, default: false },
  /** 数据总条数（用于分页） */
  total: { type: Number, default: 0 },
  /** 当前页 */
  currentPage: { type: Number, default: 1 },
  /** 每页条数 */
  pageSize: { type: Number, default: 10 },
  /** 每页条数选项 */
  pageSizes: { type: Array, default: () => [10, 20, 50, 100] },
  /** 是否显示分页器 */
  pagination: { type: Boolean, default: true },
})

const emit = defineEmits(['page-change', 'size-change'])

const attrs = useAttrs()
// 其余属性（row-key、highlight-current-row、@row-click 等）透传给 el-table
const restAttrs = computed(() => {
  const { onPageChange, onSizeChange, ...rest } = attrs
  return rest
})
</script>

<style scoped>
.pro-table__toolbar {
  margin-bottom: 12px;
}

.pro-table__pagination {
  display: flex;
  justify-content: flex-end;
  margin-top: 16px;
}
</style>
