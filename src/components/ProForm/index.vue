<template>
  <el-form
    ref="formRef"
    v-bind="restAttrs"
    :model="model"
    :rules="rules"
    :label-width="inline ? 'auto' : labelWidth"
    :inline="inline"
    :disabled="disabled"
  >
    <!-- schema 渲染表单项 -->
    <template v-for="field in fields" :key="field.prop">
      <el-form-item :label="field.label" :prop="field.prop">
        <ProInput
          v-if="field.type === 'input'"
          v-model="model[field.prop]"
          v-bind="field.props"
        />
        <el-input
          v-else-if="field.type === 'textarea'"
          v-model="model[field.prop]"
          type="textarea"
          :rows="field.rows || 3"
          v-bind="field.props"
        />
        <el-input-number
          v-else-if="field.type === 'number'"
          v-model="model[field.prop]"
          v-bind="field.props"
        />
        <ProSelect
          v-else-if="field.type === 'select'"
          v-model="model[field.prop]"
          :options="field.options || []"
          v-bind="field.props"
        />
        <ProRadioGroup
          v-else-if="field.type === 'radio'"
          v-model="model[field.prop]"
          :options="field.options || []"
          v-bind="field.props"
        />
        <ProCheckboxGroup
          v-else-if="field.type === 'checkbox'"
          v-model="model[field.prop]"
          :options="field.options || []"
          v-bind="field.props"
        />
        <ProDatePicker
          v-else-if="field.type === 'date' || field.type === 'datetime'"
          v-model="model[field.prop]"
          :type="field.type"
          v-bind="field.props"
        />
        <ProSwitch
          v-else-if="field.type === 'switch'"
          v-model="model[field.prop]"
          v-bind="field.props"
        />
        <!-- 自定义插槽表单项 -->
        <slot v-else :name="field.slot" :form="model" :field="field" />
      </el-form-item>
    </template>

    <slot />

    <!-- 操作按钮区（可插槽自定义） -->
    <el-form-item v-if="showAction" class="pro-form__actions">
      <slot name="action" :submit="submit" :reset="reset" :submitting="submitting">
        <el-button type="primary" :loading="submitting" @click="submit">提 交</el-button>
        <el-button :disabled="submitting" @click="reset">重 置</el-button>
      </slot>
    </el-form-item>
  </el-form>
</template>

<script setup>
import { computed, onMounted, ref, useAttrs } from 'vue'

/**
 * ProForm —— schema 驱动表单封装（el-form 二次封装）
 * 特性：
 * 1. fields 声明式配置表单项，自动渲染 + 自动校验（required 自动生成必填规则）
 * 2. 内置 提交/重置 按钮：提交自动校验，支持异步 submit 函数并自动 loading
 * 3. v-model:model 绑定表单数据
 *
 * field 结构：
 * { prop, label, type: 'input'|'textarea'|'number'|'select'|'radio'|'checkbox'|'date'|'datetime'|'switch'|'slot',
 *   options, props(透传), required, rules, defaultValue, rows, slot }
 */
const props = defineProps({
  /** 表单数据对象（v-model:model） */
  model: { type: Object, required: true },
  /** 表单项 schema */
  fields: { type: Array, default: () => [] },
  /** 标签宽度 */
  labelWidth: { type: String, default: '120px' },
  /** 是否行内表单 */
  inline: { type: Boolean, default: false },
  /** 是否显示 提交/重置 按钮区 */
  showAction: { type: Boolean, default: true },
  /** 提交处理函数（可选），接收表单数据，返回 Promise 时自动 loading */
  submit: { type: Function, default: null },
  /** 外部控制提交按钮 loading */
  submitting: { type: Boolean, default: false },
  /** 额外校验规则（与 required 自动规则合并） */
  rules: { type: Object, default: () => ({}) },
  /** 是否禁用整个表单 */
  disabled: { type: Boolean, default: false },
})

const emit = defineEmits(['submit', 'reset'])

const attrs = useAttrs()
// 排除 onSubmit，避免与 el-form 原生 submit 事件冲突，由内部统一处理
const restAttrs = computed(() => {
  const { onSubmit: _onSubmit, ...rest } = attrs
  return rest
})

const formRef = ref()
const innerSubmitting = ref(false)

/** 自动生成必填校验规则（required: true 的字段） */
const rules = computed(() => {
  const result = { ...props.rules }
  for (const field of props.fields) {
    if (!field.required) continue
    const changeTrigger = ['select', 'checkbox', 'switch', 'date', 'datetime', 'number'].includes(field.type)
    const fieldRules = [
      { required: true, message: `${field.label}不能为空`, trigger: changeTrigger ? 'change' : 'blur' },
    ]
    if (Array.isArray(field.rules)) fieldRules.push(...field.rules)
    else if (field.rules) fieldRules.push(field.rules)
    result[field.prop] = fieldRules
  }
  return result
})

let initialModel = {}

onMounted(() => {
  // 初始化默认值
  for (const field of props.fields) {
    if (!(field.prop in props.model) && field.defaultValue !== undefined) {
      props.model[field.prop] = field.defaultValue
    }
  }
  // 记录初始快照，用于重置
  initialModel = JSON.parse(JSON.stringify(props.model))
})

/** 提交：校验通过后执行 submit 函数 / 触发 submit 事件 */
async function submit() {
  if (!formRef.value) return
  const valid = await formRef.value.validate().catch(() => false)
  if (!valid) return
  innerSubmitting.value = true
  try {
    if (typeof props.submit === 'function') {
      await props.submit({ ...props.model })
    }
    emit('submit', { ...props.model })
  } finally {
    innerSubmitting.value = false
  }
}

/** 重置为初始值并清除校验 */
function reset() {
  const snapshot = JSON.parse(JSON.stringify(initialModel))
  Object.keys(props.model).forEach((key) => {
    delete props.model[key]
  })
  Object.assign(props.model, snapshot)
  formRef.value?.clearValidate()
  emit('reset', { ...props.model })
}

defineExpose({ submit, reset })
</script>
