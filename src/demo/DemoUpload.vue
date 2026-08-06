<template>
  <div class="demo-page">
    <h2>ProUpload 上传封装</h2>

    <el-card shadow="never" class="demo-block">
      <template #header>文件上传（本地管理，数量限制 3）</template>
      <ProUpload
        v-model:file-list="fileList1"
        :auto-upload="false"
        :limit="3"
        accept=".jpg,.png,.pdf"
        tip="仅支持 jpg / png / pdf，最多上传 3 个文件"
      />
      <p class="demo-block__desc">当前已选 {{ fileList1.length }} 个文件</p>
    </el-card>

    <el-card shadow="never" class="demo-block">
      <template #header>图片墙（picture-card，上传后预览）</template>
      <ProUpload
        v-model:file-list="fileList2"
        :auto-upload="false"
        :limit="5"
        list-type="picture-card"
        accept="image/*"
        tip="最多上传 5 张图片，支持预览与删除"
      >
        <el-icon :size="24"><Plus /></el-icon>
      </ProUpload>
    </el-card>

    <el-card shadow="never" class="demo-block">
      <template #header>接入真实后端（action 指定上传地址）</template>
      <ProUpload
        action="/api/upload"
        name="file"
        :limit="1"
        tip="示例：action 指向真实上传接口，并可通过 restAttrs 透传 headers / data 等"
      />
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Plus } from '@element-plus/icons-vue'

const fileList1 = ref([])
const fileList2 = ref([])
</script>

<style scoped>
.demo-block {
  margin-bottom: 20px;
}

.demo-block__desc {
  margin: 8px 0 0;
  color: var(--el-color-primary);
  font-size: 13px;
}
</style>
