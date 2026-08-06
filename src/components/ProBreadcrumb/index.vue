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
 * 1. 默认根据当前路由 matched 中的 meta.title 自动生成
 * 2. 若路由 meta 包含 group，自动在首页与当前页之间插入分组层级（如：首页 > 数据录入 > ProInput）
 * 3. 也可通过 items prop 显式传入覆盖
 *
 * 路由配置示例：
 * 含分组：{ path: '/demo/form', meta: { title: 'ProForm', group: '业务组件' } }
 * 不含分组：{ path: '/demo1', meta: { title: 'demo1' } }
 */
const props = defineProps({
  /** 显式指定面包屑项，不传则根据路由 meta.title 自动生成 */
  items: { type: Array, default: null },
})

const route = useRoute()

const items = computed(() => {
  if (props.items) return props.items

  const result = [{ title: '首页', path: '/' }]

  const matched = route.matched.filter((record) => record.meta?.title)
  const current = matched[matched.length - 1]

  if (current?.meta?.group) {
    result.push({ title: current.meta.group, path: '' })
  }

  result.push(...matched.map((record) => ({ title: record.meta.title, path: record.path })))

  return result
})
</script>
