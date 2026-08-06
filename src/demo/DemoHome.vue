<template>
  <div class="demo-home">
    <!-- 标题区 -->
    <section class="demo-home__hero">
      <h1>Element Plus 二次封装脚手架</h1>
      <p>
        基于 Vue 3 + Vite + Element Plus，提供 Pro 系列封装组件、SCSS 深度主题定制、组件展示页，开箱即用。
      </p>
    </section>

    <!-- 组件入口 -->
    <el-row :gutter="20">
      <el-col v-for="item in features" :key="item.path" :xs="24" :sm="12" :md="8">
        <el-card class="demo-home__card" shadow="hover" @click="router.push(item.path)">
          <div class="demo-home__card-icon">
            <el-icon :size="28"><component :is="item.icon" /></el-icon>
          </div>
          <h3>{{ item.title }}</h3>
          <p>{{ item.desc }}</p>
          <el-button type="primary" text>查看示例 →</el-button>
        </el-card>
      </el-col>
    </el-row>

    <!-- 特性说明 -->
    <section class="demo-home__tips">
      <el-alert
        title="新增封装组件：在 src/components 下创建目录（如 ProForm/），提供 index.vue，即可在任意页面直接使用，无需注册"
        type="info"
        :closable="false"
        show-icon
      />
      <el-alert
        title="主题定制：修改 src/styles/element/index.scss 中的 SCSS 变量，全局主题实时生效"
        type="warning"
        :closable="false"
        show-icon
      />
    </section>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import {
  Pointer,
  Edit,
  Grid,
  ArrowDown,
  ChatDotRound,
  PriceTag,
  CircleCheck,
  Calendar,
  Switch,
  EditPen,
  QuestionFilled,
  Guide,
  UploadFilled,
  Search,
  Document,
  Tickets,
  Odometer,
  FolderOpened,
  List,
  Memo,
  Files,
  SuccessFilled,
  Clock,
  Loading,
  Bell,
  Fold,
  TrendCharts,
  DataAnalysis,
  DeleteFilled,
  UserFilled,
  WarningFilled,
  Plus,
  StarFilled,
  Sort,
} from '@element-plus/icons-vue'

const router = useRouter()

const features = [
  {
    path: '/demo/button',
    icon: Pointer,
    title: 'ProButton',
    desc: '按钮统一封装：默认主色、统一尺寸、点击自动 loading 防重复提交',
  },
  {
    path: '/demo/input',
    icon: Edit,
    title: 'ProInput',
    desc: '输入框统一封装：默认可清除、统一占位符，v-model 无缝使用',
  },
  {
    path: '/demo/table',
    icon: Grid,
    title: 'ProTable',
    desc: '表格 + 分页封装：columns 声明式配置、自定义列插槽、内置分页器',
  },
  {
    path: '/demo/select',
    icon: ArrowDown,
    title: 'ProSelect',
    desc: '选择器封装：声明式选项、自定义字段名、多选/可搜索',
  },
  {
    path: '/demo/dialog',
    icon: ChatDotRound,
    title: 'ProDialog',
    desc: '对话框封装：统一标题与底部按钮、确认 loading、footer 可自定义',
  },
  {
    path: '/demo/tag',
    icon: PriceTag,
    title: 'ProTag',
    desc: '状态标签封装：map 声明式映射文案与颜色，告别页面内 v-if',
  },
  {
    path: '/demo/radio',
    icon: CircleCheck,
    title: 'ProRadioGroup / ProCheckboxGroup',
    desc: '单选/复选组封装：声明式选项、按钮形态、自定义字段名',
  },
  {
    path: '/demo/datepicker',
    icon: Calendar,
    title: 'ProDatePicker',
    desc: '日期选择器封装：统一格式与占位符，支持日期时间、范围选择',
  },
  {
    path: '/demo/switch',
    icon: Switch,
    title: 'ProSwitch',
    desc: '开关封装：统一开/关文案与内联提示，自定义值随需透传',
  },
  {
    path: '/demo/form',
    icon: EditPen,
    title: 'ProForm',
    desc: 'schema 驱动表单：fields 声明式配置，自动校验 + 提交 loading，开箱即用',
  },
  {
    path: '/demo/popconfirm',
    icon: QuestionFilled,
    title: 'ProPopconfirm',
    desc: '二次确认封装：删除等危险操作，统一文案与危险色确认按钮',
  },
  {
    path: '/demo/breadcrumb',
    icon: Guide,
    title: 'ProBreadcrumb',
    desc: '面包屑封装：根据路由 meta.title 自动生成，也支持手动传入',
  },
  {
    path: '/demo/upload',
    icon: UploadFilled,
    title: 'ProUpload',
    desc: '上传封装：v-model:file-list 双向绑定，支持文件/图片墙、数量限制',
  },
  {
    path: '/demo/page',
    icon: Document,
    title: 'ProPage',
    desc: '列表页最强组合：查询表单 + 表格 + 分页，一个 request 搞定整页数据流',
  },
  {
    path: '/demo/search',
    icon: Search,
    title: 'ProSearch',
    desc: '查询表单封装：inline 布局、回车即查、重置清空，内置提交/重置插槽',
  },
  {
    path: '/demo/drawer',
    icon: Tickets,
    title: 'ProDrawer',
    desc: '抽屉封装：统一标题与底部按钮、确认 loading，支持 footer 自定义',
  },
  {
    path: '/demo/steps',
    icon: Odometer,
    title: 'ProSteps',
    desc: '步骤条封装：声明式 steps 配置，流程审批/进度展示开箱即用',
  },
  {
    path: '/demo/tree',
    icon: FolderOpened,
    title: 'ProTree',
    desc: '树组件封装：v-model 绑定勾选节点，组织架构/权限树开箱即用',
  },
  {
    path: '/demo/cascader',
    icon: List,
    title: 'ProCascader',
    desc: '级联选择封装：声明式 options + 字段名映射，省市区/分类选择开箱即用',
  },
  {
    path: '/demo/descriptions',
    icon: Memo,
    title: 'ProDescriptions',
    desc: '详情页封装：items 声明式描述列表，支持自定义插槽与空值占位',
  },
  {
    path: '/demo/tabs',
    icon: Files,
    title: 'ProTabs',
    desc: '标签页封装：tabs 声明式配置，详情页多 Tab 导航、可关闭标签开箱即用',
  },
  {
    path: '/demo/result',
    icon: SuccessFilled,
    title: 'ProResult',
    desc: '结果页封装：成功/失败/警告/信息四态切换，内置返回按钮与 extra 插槽',
  },
  {
    path: '/demo/timeline',
    icon: Clock,
    title: 'ProTimeline',
    desc: '时间线封装：审批记录/操作日志声明式配置，type 语义化节点颜色',
  },
  {
    path: '/demo/skeleton',
    icon: Loading,
    title: 'ProSkeleton',
    desc: '骨架屏封装：loading 控制占位，内置列表/详情两种业务布局预设',
  },
  {
    path: '/demo/badge',
    icon: Bell,
    title: 'ProBadge',
    desc: '徽章封装：未读数 99+ 上限、小圆点模式，消息提醒角标开箱即用',
  },
  {
    path: '/demo/collapse',
    icon: Fold,
    title: 'ProCollapse',
    desc: '折叠面板封装：items 声明式配置，FAQ/分组设置、手风琴模式开箱即用',
  },
  {
    path: '/demo/progress',
    icon: TrendCharts,
    title: 'ProProgress',
    desc: '进度条封装：线形/环形/仪表盘，语义化状态色与自定义文字插槽',
  },
  {
    path: '/demo/card',
    icon: Grid,
    title: 'ProCard',
    desc: '卡片容器封装：统一标题样式（左侧主题色竖条）、extra 操作区与 footer 底部栏',
  },
  {
    path: '/demo/statistic',
    icon: DataAnalysis,
    title: 'ProStatistic',
    desc: '统计数值封装：title+value 指标卡，支持图标、千分位分隔与辅助说明文案',
  },
  {
    path: '/demo/empty',
    icon: DeleteFilled,
    title: 'ProEmpty',
    desc: '空状态封装：统一无数据占位，底部插槽放置操作按钮（去创建/刷新）',
  },
  {
    path: '/demo/avatar',
    icon: UserFilled,
    title: 'ProAvatar',
    desc: '头像封装：优先图片 src → name 首字符自动配色 → 图标兜底，三态自适应',
  },
  {
    path: '/demo/alert',
    icon: WarningFilled,
    title: 'ProAlert',
    desc: '警告提示封装：四态语义化类型 + 可关闭 + 居中，系统公告/操作提醒开箱即用',
  },
  {
    path: '/demo/input-number',
    icon: Plus,
    title: 'ProInputNumber',
    desc: '数字输入框封装：min/max/step/精度，适合库存数量、金额录入场景',
  },
  {
    path: '/demo/rate',
    icon: StarFilled,
    title: 'ProRate',
    desc: '评分封装：v-model 绑定 + 半星 + 辅助文字，评价/详情展示通用',
  },
  {
    path: '/demo/transfer',
    icon: Sort,
    title: 'ProTransfer',
    desc: '穿梭框封装：v-model 绑定已选 key 数组，可搜索过滤，角色/权限分配开箱即用',
  },
]
</script>

<style scoped>
.demo-home__hero {
  margin-bottom: 24px;
}

.demo-home__hero h1 {
  margin: 0 0 8px;
  font-size: 28px;
}

.demo-home__hero p {
  margin: 0;
  color: var(--el-text-color-secondary);
}

.demo-home__card {
  cursor: pointer;
  margin-bottom: 20px;
  transition: transform 0.2s;
}

.demo-home__card:hover {
  transform: translateY(-4px);
}

.demo-home__card-icon {
  color: var(--el-color-primary);
  margin-bottom: 12px;
}

.demo-home__card h3 {
  margin: 0 0 8px;
}

.demo-home__card p {
  margin: 0 0 12px;
  color: var(--el-text-color-secondary);
  min-height: 40px;
}

.demo-home__tips {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 8px;
}
</style>
