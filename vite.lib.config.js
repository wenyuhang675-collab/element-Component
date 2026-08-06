import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

// 库模式构建配置：将 src/components/index.js 打包为可发布的 npm 组件库
// 产物：dist/index.js（ESM）+ dist/index.cjs（CJS）+ dist/style.css（组件自身样式）
// 使用：import { ProButton } from 'ep-pro-components' 或 app.use(EpProComponents)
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
        // 与开发构建保持一致，保证主题变量覆盖在组件样式中生效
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
      // 自动解析组件内部互相引用的 Pro 组件
      dirs: ['src/components'],
      resolvers: [ElementPlusResolver({ importStyle: false })],
    }),
  ],
  build: {
    outDir: 'dist',
    lib: {
      entry: 'src/components/index.js',
      name: 'EpProComponents',
      fileName: 'index',
      formats: ['es', 'cjs'],
    },
    rollupOptions: {
      // 以下依赖由使用方提供，不打包进产物（含 element-plus/es 子路径，避免组件内联）
      external: (id) => {
        if (id === 'vue' || id === 'element-plus' || id === '@element-plus/icons-vue') return true
        if (id.startsWith('element-plus/') || id.startsWith('@vueuse/')) return true
        return false
      },
      output: {
        // 消除 mixed exports 警告：纯具名导出
        exports: 'named',
        globals: {
          vue: 'Vue',
          'element-plus': 'ElementPlus',
          '@element-plus/icons-vue': 'ElementPlusIconsVue',
        },
      },
    },
    cssCodeSplit: false,
  },
})
