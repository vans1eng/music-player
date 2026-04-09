import './assets/index.css'

import { createApp } from 'vue'
import DesktopLyric from './components/DesktopLyric.vue'
import { createPinia } from 'pinia'

const pinia = createPinia()
const app = createApp(DesktopLyric)
app.use(pinia)
app.mount('#lyric-app')
