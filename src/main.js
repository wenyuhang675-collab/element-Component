import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router/index.js'

// Element Plus 全量 SCSS 样式（配合 vite.config.js 注入的主题变量，实现深度定制）
import 'element-plus/theme-chalk/src/index.scss'

createApp(App).use(router).mount('#app')
