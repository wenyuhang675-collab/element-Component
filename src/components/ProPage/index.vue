<template>
  <div class="pro-page">
    <!-- 搜索区 -->
    <el-card v-if="searchFields.length" shadow="never" class="pro-page__card">
      <ProSearch v-model:model="searchModel" :fields="searchFields" :search="load" />
    </el-card>

    <!-- 表格区 -->
    <el-card shadow="never" class="pro-page__card">
      <ProTable
        :data="tableData"
        :columns="columns"
        :loading="loading"
        :total="total"
        :current-page="currentPage"
        :page-size="pageSize"
        :page-sizes="pageSizes"
        :pagination="pagination"
        @page-change="onPageChange"
        @size-change="onSizeChange"
        v-bind="tableProps"
      >
        <!-- 工具栏插槽 -->
        <template #toolbar>
          <slot name="toolbar" />
        </template>

        <!-- 自定义列插槽透传（如 status / action） -->
        <template v-for="col in slotColumns" :key="col.slot" #[col.slot]="scope">
          <slot :name="col.slot" :row="scope.row" :index="scope.index" />
        </template>
      </ProTable>
    </el-card>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import ProSearch from '../ProSearch/index.vue'
import ProTable from '../ProTable/index.vue'

/**
 * ProPage —— 列表页组合组件（查询表单 + 表格 + 分页）
 * 后台列表页最强复用组件：只需配置 searchFields + columns + request 即可完成一整个列表页。
 *
 * 用法：
 * <ProPage
 *   :search-fields="searchFields"
 *   :columns="columns"
 *   :request="fetchList"
 * >
 *   <template #toolbar><el-button type="primary">新增</el-button></template>
 *   <template #status="{ row }"><ProTag :status="row.status" :map="statusMap" /></template>
 * </ProPage>
 */
const props = defineProps({
  /** 查询字段 schema（与 ProSearch fields 一致） */
  searchFields: { type: Array, default: () => [] },
  /** 表格列配置（与 ProTable columns 一致） */
  columns: { type: Array, default: () => [] },
  /** 列表请求函数：(params) => Promise<{ data: [], total: number }>，params 含 page/pageSize/查询条件 */
  request: { type: Function, required: true },
  /** 是否挂载后立即请求 */
  immediate: { type: Boolean, default: true },
  /** 每页条数选项 */
  pageSizes: { type: Array, default: () => [10, 20, 50, 100] },
  /** 是否显示分页 */
  pagination: { type: Boolean, default: true },
  /** 透传给 ProTable 的额外属性（row-key、highlight-current-row 等） */
  tableProps: { type: Object, default: () => ({}) },
})

const emit = defineEmits(['loaded'])

const tableData = ref([])
const total = ref(0)
const loading = ref(false)
const currentPage = ref(1)
const pageSize = ref(props.pageSizes[0] || 10)

/** 查询条件模型（由 searchFields 默认值初始化） */
const searchModel = ref({})

/** 需要在 ProPage 层转发自定义插槽的列 */
const slotColumns = computed(() => props.columns.filter((col) => col.slot))

onMounted(() => {
  for (const field of props.searchFields) {
    if (field.defaultValue !== undefined) {
      searchModel.value[field.prop] = field.defaultValue
    }
  }
  if (props.immediate) load()
})

/** 请求列表数据 */
async function load() {
  loading.value = true
  try {
    const params = {
      page: currentPage.value,
      pageSize: pageSize.value,
      ...searchModel.value,
    }
    const res = await props.request(params)
    tableData.value = res.data || []
    total.value = res.total || 0
    emit('loaded', res)
  } finally {
    loading.value = false
  }
}

function onPageChange(page) {
  currentPage.value = page
  load()
}

function onSizeChange(size) {
  pageSize.value = size
  currentPage.value = 1
  load()
}

/** 外部刷新入口：expose 出去供父组件调用 */
defineExpose({ load, getSearchModel: () => ({ ...searchModel.value }) })
</script>

<style scoped>
.pro-page__card {
  margin-bottom: 16px;
}
</style>
