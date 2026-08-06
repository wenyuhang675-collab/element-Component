# EP Pro 脚手架 — Element Plus 二次封装组件库

基于 **Vue 3 + Vite + Element Plus** 的组件封装脚手架，提供 36 个贴近业务场景的 Pro 系列组件、SCSS 深度主题定制与组件展示页，**开箱即用**。

## 技术栈

| 模块    | 技术                               |
| ----- | -------------------------------- |
| 框架    | Vue 3.5（`<script setup>`）        |
| 构建    | Vite 8                           |
| UI 组件 | Element Plus 2.14（按需自动导入）        |
| 路由    | Vue Router 4（`createWebHistory`） |
| 样式    | SCSS（Sass 1.x + 主题变量覆盖）          |
| 环境要求  | Node >= 20.19（推荐 22+，需通过 nvm 切换） |

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务（默认 http://localhost:5173，端口占用时自动 +1）
npm run dev

# 生产构建
npm run build

# 预览构建产物
npm run preview
```

## 安装与使用（npm 包）
---------------暂时无法使用----------------
```bash
npm install ep-pro-components
```

依赖说明：`vue`、`element-plus`、`@element-plus/icons-vue` 为本包的 peerDependencies，需自行安装。

**方式一：全量注册（推荐）**

```js
import { createApp } from 'vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'      // 引入 Element Plus 样式
import 'ep-pro-components/style.css'      // 引入 Pro 组件自身样式
import EpProComponents from 'ep-pro-components'
import App from './App.vue'

createApp(App)
  .use(ElementPlus)
  .use(EpProComponents)                    // 注册全部 Pro 组件
  .mount('#app')
```

**方式二：按需引入**

```vue
<script setup>
import { ProButton, ProPage } from 'ep-pro-components'
import 'ep-pro-components/style.css'
</script>

<template>
  <ProButton type="primary">你好，Pro</ProButton>
</template>
```

**运行展示页**：包内包含完整展示页源码（`src/demo`），可 clone 仓库后 `npm run dev` 查看全部 36 个组件效果。

## 目录结构

```
element-Component/
├── src/
│   ├── components/          # Pro 系列封装组件（36 个）
│   │   ├── ProButton/index.vue
│   │   ├── ProTable/index.vue
│   │   ├── ProPage/index.vue
│   │   └── ...
│   ├── demo/                # 组件展示页（每个组件一个 Demo）
│   │   ├── DemoHome.vue     # 首页入口（功能卡片）
│   │   ├── DemoPage.vue
│   │   └── ...
│   ├── styles/
│   │   └── element/
│   │       └── index.scss   # SCSS 主题变量定制（主色/圆角/字号）
│   ├── router/index.js      # 路由（meta.title + meta.group 驱动面包屑）
│   ├── App.vue              # 布局：侧边菜单 + 标签页导航 + 面包屑
│   └── main.js
├── vite.config.js           # 别名 @、SCSS 注入、按需自动导入
├── vite.lib.config.js       # 库模式构建（npm 包产物）
└── package.json
```

## 主题定制

## 组件清单（36 个）

### 数据录入（10）

| 组件               | 业务场景    | 核心能力                           |
| ---------------- | ------- | ------------------------------ |
| ProInput         | 输入框     | 默认可清除、统一占位符                    |
| ProInputNumber   | 库存/金额   | min/max/step/精度，v-model 双向绑定   |
| ProSelect        | 选择器     | 声明式选项、自定义字段名、多选/搜索             |
| ProRadioGroup    | 单选组     | 声明式选项、按钮形态                     |
| ProCheckboxGroup | 复选组     | 声明式选项、自定义字段名                   |
| ProSwitch        | 开关      | 统一开/关文案与内联提示                   |
| ProDatePicker    | 日期选择    | 统一格式占位、日期时间/范围选择               |
| ProCascader      | 省市区/分类  | 字段名映射、check-strictly、emit-path |
| ProTransfer      | 角色/权限分配 | v-model 绑定已选 key、可搜索过滤         |
| ProUpload        | 文件/图片上传 | v-model:file-list 双向绑定、数量限制    |

### 数据展示（12）

| 组件              | 业务场景     | 核心能力                        |
| --------------- | -------- | --------------------------- |
| ProTable        | 表格       | columns 声明式配置、自定义列插槽、内置分页   |
| ProTag          | 状态标签     | map 声明式映射文案与颜色              |
| ProTree         | 组织架构/权限树 | v-model:checked-keys 双向绑定   |
| ProDescriptions | 详情页      | items 声明式、formatter/插槽/空值占位 |
| ProTimeline     | 审批记录/日志  | items 声明式、type 语义化节点颜色      |
| ProBadge        | 未读角标     | max 上限 99+、isDot 小圆点        |
| ProProgress     | 任务进度     | 线形/环形/仪表盘、语义化状态色            |
| ProCollapse     | FAQ/分组设置 | items 声明式、手风琴模式、标题插槽        |
| ProStatistic    | 数据看板     | title+value 指标卡、千分位、辅助说明    |
| ProAvatar       | 用户头像     | src→首字符配色→icon 三态自适应        |
| ProEmpty        | 空状态      | 统一占位、底部操作插槽                 |
| ProRate         | 评分       | v-model、半星、辅助文字             |

### 反馈（6）

| 组件            | 业务场景 | 核心能力                        |
| ------------- | ---- | --------------------------- |
| ProDialog     | 对话框  | 统一标题底部按钮、确认 loading         |
| ProDrawer     | 侧滑抽屉 | 统一标题底部按钮、footer 自定义         |
| ProPopconfirm | 二次确认 | 危险操作统一文案与确认色                |
| ProResult     | 结果页  | 四态切换、内置返回按钮                 |
| ProSkeleton   | 加载占位 | loading 控制、list/detail 布局预设 |
| ProAlert      | 警告提示 | 四态语义化类型、可关闭、居中              |

### 导航（3）

| 组件            | 业务场景     | 核心能力                            |
| ------------- | -------- | ------------------------------- |
| ProBreadcrumb | 面包屑      | 路由 meta.title + meta.group 自动生成 |
| ProSteps      | 流程审批     | steps 声明式、active 控制进度           |
| ProTabs       | 多 Tab 导航 | tabs 声明式、可关闭标签                  |

### 业务组件（5）

| 组件        | 业务场景      | 核心能力                       |
| --------- | --------- | -------------------------- |
| ProForm   | schema 表单 | fields 声明式、自动校验、提交 loading |
| ProSearch | 查询表单      | 行内布局、回车即查、内置查询/重置          |
| ProPage   | 列表页       | 查询表单+表格+分页组合，request 驱动    |
| ProUpload | 上传        | 见数据录入分组                    |
| ProCard   | 卡片容器      | 标题竖条、extra 操作区、footer 底部栏  |

## 截图展示

> 效果截图存放于项目根目录 `img/` 下，后续新增组件截图按同样命名规范补充。

首页 / 组件总览
![首页](img/首页.png)

列表页（ProPage）![ProPage](img/ProPage.png)表单（ProForm）

![ProForm](img/ProForm.png)

时间线（ProTimeline）
![ProTimeline](img/ProTimeline.png)

## 主题定制

全局主题通过 SCSS 变量覆盖实现，修改后**热更新实时生效**：

```scss
// src/styles/element/index.scss
@forward 'element-plus/theme-chalk/src/common/var.scss' with (
  $colors: (
    'primary': (
      'base': #6366f1, // 主色
    ),
  ),
  $border-radius: (
    'base': 6px,
  ),
);
```

`vite.config.js` 中通过 `additionalData` 全局注入：

```js
css: {
  preprocessorOptions: {
    scss: {
      additionalData: `@use "@/styles/element/index.scss" as *;`,
    },
  },
}
```

## 组件开发约定

1. **目录规范**：在 `src/components` 下创建 `ProXxx/index.vue`，即可在任意页面直接使用，**无需手动注册**（由 `unplugin-vue-components` 自动按需导入）。
2. **统一出口**：新组件同步加入 `src/components/index.js`（供 `app.use()` 全局注册 / 按需 `import { ProXxx }`）。
3. **路由配置**：展示页在 `src/router/index.js` 配置 `meta: { title, group }`，面包屑与标签页标题自动生成。
4. **透传模式**：组件内部使用 `useAttrs()` + `defineOptions({ inheritAttrs: false })` 透传原生属性，不阻塞任意 el- 原生能力。

## 快速使用示例

```vue
<template>
  <!-- 列表页：只需配置查询字段 + 表格列 + 请求函数 -->
  <ProPage
    :search-fields="searchFields"
    :columns="columns"
    :request="fetchList"
  >
    <template #toolbar>
      <el-button type="primary">新增</el-button>
    </template>
    <template #status="{ row }">
      <ProTag :status="row.status" :map="statusMap" />
    </template>
  </ProPage>
</template>
```

## License

MIT
