<template>
  <el-upload
    v-bind="restAttrs"
    :file-list="fileList"
    :action="action"
    :auto-upload="autoUpload"
    :limit="limit"
    :accept="accept"
    :list-type="listType"
    @change="onChange"
    @remove="onRemove"
    @exceed="onExceed"
  >
    <!-- 触发按钮，可插槽自定义 -->
    <slot>
      <el-button type="primary">
        <el-icon style="margin-right: 6px"><UploadFilled /></el-icon>
        <span>{{ buttonText }}</span>
      </el-button>
    </slot>

    <!-- 提示文案 -->
    <template #tip>
      <slot name="tip">
        <div class="pro-upload__tip">
          {{ tip || (limit ? `最多上传 ${limit} 个文件` : '') }}
        </div>
      </slot>
    </template>
  </el-upload>
</template>

<script setup>
import { computed, useAttrs } from 'vue'
import { UploadFilled } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

/**
 * ProUpload —— 上传组件封装（el-upload 二次封装）
 * 特性：
 * 1. v-model:file-list 双向绑定文件列表
 * 2. 统一按钮样式与提示文案，支持数量限制（limit）超限自动提示
 * 3. 支持文字列表（text）与图片墙（picture-card）两种形态
 */
const props = defineProps({
  /** 文件列表（v-model:file-list） */
  fileList: {
    type: Array,
    default: () => [],
  },
  /** 上传地址（不传则使用默认占位，配合 auto-upload=false 本地管理） */
  action: { type: String, default: '' },
  /** 是否自动上传 */
  autoUpload: { type: Boolean, default: true },
  /** 最大上传数量（0 不限制） */
  limit: { type: Number, default: 0 },
  /** 接受的文件类型，例如 'image/*' */
  accept: { type: String, default: '' },
  /** 列表形态：text / picture / picture-card */
  listType: { type: String, default: 'text' },
  /** 按钮文字 */
  buttonText: { type: String, default: '点击上传' },
  /** 自定义提示文案 */
  tip: { type: String, default: '' },
})

const emit = defineEmits(['update:fileList', 'exceed'])

const attrs = useAttrs()
const restAttrs = computed(() => {
  const { onChange: _onChange, onRemove: _onRemove, onExceed: _onExceed, ...rest } = attrs
  return rest
})

function onChange(_file, fileList) {
  emit('update:fileList', fileList)
}

function onRemove(_file, fileList) {
  emit('update:fileList', fileList)
}

function onExceed(files, fileList) {
  if (props.limit) {
    ElMessage.warning(`最多上传 ${props.limit} 个文件，已选择 ${files.length + fileList.length} 个`)
  }
  emit('exceed', files, fileList)
}
</script>

<style scoped>
.pro-upload__tip {
  margin-top: 8px;
  font-size: 12px;
  color: var(--el-text-color-placeholder);
}
</style>
