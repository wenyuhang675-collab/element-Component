<template>
  <el-tree
    ref="treeRef"
    v-bind="attrs"
    :data="data"
    :props="treeProps"
    :node-key="nodeKey"
    :show-checkbox="showCheckbox"
    :check-strictly="checkStrictly"
    :default-checked-keys="checkedKeys"
    :default-expand-all="defaultExpandAll"
    @check="onCheck"
  />
</template>

<script setup>
import { nextTick, ref, useAttrs, watch } from 'vue'

/**
 * ProTree —— 树组件封装（组织架构、菜单权限等场景）
 * 特性：
 * 1. 默认展示 组织架构 常见字段（label/children），也可自定义
 * 2. show-checkbox 开启勾选，v-model:checked-keys 双向绑定勾选节点
 * 3. 外部修改 checkedKeys 时自动同步树勾选状态
 *
 * 用法：
 * <ProTree v-model:checked-keys="keys" :data="orgData" show-checkbox node-key="id" />
 */
const props = defineProps({
  /** 树数据 */
  data: { type: Array, default: () => [] },
  /** 节点字段配置：{ label, children } */
  treeProps: {
    type: Object,
    default: () => ({ label: 'label', children: 'children' }),
  },
  /** 节点唯一标识字段名 */
  nodeKey: { type: String, default: 'id' },
  /** 是否展示复选框 */
  showCheckbox: { type: Boolean, default: false },
  /** 父子是否严格关联（true 时父级勾选不联动子级） */
  checkStrictly: { type: Boolean, default: false },
  /** 默认勾选节点（v-model:checked-keys） */
  checkedKeys: { type: Array, default: () => [] },
  /** 是否默认展开所有节点 */
  defaultExpandAll: { type: Boolean, default: true },
})

const emit = defineEmits(['update:checkedKeys'])

defineOptions({ inheritAttrs: false })
const attrs = useAttrs()

const treeRef = ref(null)
// 标记本次变更是否由组件内部勾选触发，避免 setCheckedKeys 与 @check 循环触发
let internal = false

watch(
  () => props.checkedKeys,
  (keys) => {
    if (internal || !treeRef.value) return
    treeRef.value.setCheckedKeys(keys)
  },
  { deep: true }
)

function onCheck(_data, checkInfo) {
  internal = true
  emit('update:checkedKeys', checkInfo.checkedKeys)
  nextTick(() => {
    internal = false
  })
}
</script>
