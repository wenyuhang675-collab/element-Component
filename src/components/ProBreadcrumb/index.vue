<template>
  <el-breadcrumb separator="/">
    <el-breadcrumb-item
      v-for="(item, index) in items"
      :key="index"
      :to="item.path && index !== items.length - 1 ? { path: item.path } : undefined"
    >
      {{ item.title }}
    </el-breadcrumb-item>
  </el-breadcrumb>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

/**
 * ProBreadcrumb —— 面包屑导航封装
 * 特性：
 * 1. 默认根据当前路由 matched 中的 meta.title 自动生成（需在路由配置中设置 meta.title）
 * 2. 也可通过 items prop 显式传入覆盖
 *
 * 路由配置示例：
 * { path: '/demo/form', name: 'demo-form', meta: { title: 'ProForm 表单' }, component: ... }
 */
const props = defineProps({
  /** 显式指定面包屑项，不传则根据路由 meta.title 自动生成 */
  items: { type: Array, default: null },
})

const route = useRoute()

const items = computed(() => {
  if (props.items) return props.items
  const matched = route.matched.filter((record) => record.meta?.title)
  return [
    { title: '首页', path: '/' },
    ...matched.map((record) => ({ title: record.meta.title, path: record.path })),
  ]
})
</script>
