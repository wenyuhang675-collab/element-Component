<template>
  <div class="demo-page">
    <h2>ProCollapse 折叠面板封装</h2>

    <el-card shadow="never" class="demo-block">
      <template #header>帮助中心 FAQ（默认多展开）</template>

      <ProCollapse v-model:active-names="active" :items="faqs" />
    </el-card>

    <el-card shadow="never" class="demo-block">
      <template #header>手风琴模式（accordion）</template>

      <ProCollapse v-model:active-names="accordionActive" accordion :items="settings" />
    </el-card>

    <el-card shadow="never" class="demo-block">
      <template #header>自定义标题插槽（slotTitle）</template>

      <ProCollapse :items="slotItems">
        <template #user="{ item }">
          <div class="demo-collapse__user">
            <el-avatar :size="24">{{ item.avatar }}</el-avatar>
            <span>{{ item.title }}</span>
            <el-tag size="small" :type="item.tagType">{{ item.tag }}</el-tag>
          </div>
        </template>
      </ProCollapse>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const active = ref(['1', '2'])

const faqs = [
  {
    name: '1',
    title: 'Pro 组件如何注册使用？',
    content: '脚手架已通过 unplugin-vue-components 自动按需导入，创建 src/components/ProXxx/index.vue 后即可在任意页面直接使用，无需手动 import。',
  },
  {
    name: '2',
    title: '如何定制全局主题色？',
    content: '修改 src/styles/element/index.scss 中的 SCSS 变量（如 --el-color-primary），全局主题实时生效。',
  },
  {
    name: '3',
    title: 'ProPage 如何接入真实接口？',
    content: '只需实现 request 函数：(params) => Promise<{ data, total }>，查询、分页、loading 均由组件内部管理。',
  },
  {
    name: '4',
    title: 'Node 版本要求？',
    content: '项目基于 Vite 8，需要 Node >= 20.19，建议使用 nvm 切换到 22+ 版本。',
  },
]

const accordionActive = ref('storage')

const settings = [
  { name: 'storage', title: '存储空间', content: '已使用 36.2 GB / 共 100 GB，建议定期清理回收站中的大文件。' },
  { name: 'notice', title: '消息通知', content: '开启后接收工单、审批、系统公告等推送通知，可在「个人设置-通知偏好」中调整频率。' },
  { name: 'security', title: '安全设置', content: '建议开启两步验证并定期修改密码，异地登录时将进行短信二次确认。' },
]

const slotItems = [
  { slotTitle: 'user', name: 'u1', title: '王小明', avatar: '王', tag: '管理员', tagType: 'danger', content: '最后登录：2026-08-06 09:15，IP：192.168.1.100' },
  { slotTitle: 'user', name: 'u2', title: '李明', avatar: '李', tag: '运营', tagType: 'primary', content: '最后登录：2026-08-05 18:40，IP：192.168.1.88' },
]
</script>

<style scoped>
.demo-block {
  margin-bottom: 20px;
}

.demo-collapse__user {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 500;
}
</style>
