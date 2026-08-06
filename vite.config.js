import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

// https://vite.dev/config/
export default defineConfig({
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        api: 'modern-compiler',
        // 每个 SCSS 文件自动注入主题变量覆盖文件，实现 Element Plus 深度定制
        additionalData: `@use "@/styles/element/index.scss" as *;`,
      },
    },
  },
  plugins: [
    vue(),
    AutoImport({
      resolvers: [ElementPlusResolver({ importStyle: false })],
    }),
    Components({
      // 自动导入 src/components 下的自定义封装组件（ProButton / ProInput / ProTable ...）
      dirs: ['src/components'],
      // importStyle: false —— 样式已在 main.js 中全量引入，避免重复
      resolvers: [ElementPlusResolver({ importStyle: false })],
    }),
  ],
})
