import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import * as echarts from 'echarts'

// TypeScript declaration for global echarts
declare global {
  interface Window {
    echarts: typeof echarts;
  }
}

// Make echarts available globally
window.echarts = echarts

// 创建 Pinia 实例
const pinia = createPinia()

const app = createApp(App)
app.use(router)
app.use(pinia)
app.mount('#app')
