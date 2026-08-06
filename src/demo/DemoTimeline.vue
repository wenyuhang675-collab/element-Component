<template>
  <div class="demo-page">
    <h2>ProTimeline 时间线封装</h2>

    <el-card shadow="never" class="demo-block">
      <template #header>审批记录（type 语义化颜色）</template>

      <ProTimeline :items="auditLogs" />
    </el-card>

    <el-card shadow="never" class="demo-block">
      <template #header>自定义节点插槽（item.slot）</template>

      <ProTimeline :items="dynamicItems">
        <template #user="{ item }">
          <div class="demo-timeline__user">
            <ProBadge :value="item.count" :type="item.badgeType">
              <el-avatar :size="28">{{ item.user[0] }}</el-avatar>
            </ProBadge>
            <div>
              <div>{{ item.content }}</div>
              <el-tag size="small" :type="item.tagType">{{ item.tag }}</el-tag>
            </div>
          </div>
        </template>
      </ProTimeline>
    </el-card>
  </div>
</template>

<script setup>
const auditLogs = [
  { content: '王小明 提交了报销申请（¥ 1,280.00）', timestamp: '2026-08-05 09:30', type: 'primary' },
  { content: '直属上级 李明 已通过', timestamp: '2026-08-05 10:12', type: 'success' },
  { content: '财务 张伟 审核中，退回补充发票', timestamp: '2026-08-05 14:20', type: 'warning' },
  { content: '王小明 已重新提交发票', timestamp: '2026-08-05 15:02', type: 'primary' },
  { content: '财务 张伟 已通过，打款中', timestamp: '2026-08-06 09:45', type: 'success' },
]

const dynamicItems = [
  { slot: 'user', user: '张', content: '张三 评论了你的申请', timestamp: '2026-08-06 10:00', count: 3, badgeType: 'danger', tag: '新评论', tagType: 'danger' },
  { slot: 'user', user: '李', content: '李四 点赞了你的动态', timestamp: '2026-08-06 10:30', count: 12, badgeType: 'danger', tag: '点赞', tagType: 'primary' },
  { slot: 'user', user: '王', content: '王五 转发了你的文章', timestamp: '2026-08-06 11:00', count: 0, badgeType: 'info', tag: '转发', tagType: 'success' },
]
</script>

<style scoped>
.demo-block {
  margin-bottom: 20px;
}

.demo-timeline__user {
  display: flex;
  align-items: center;
  gap: 12px;
}
</style>
