<template>
  <div class="desktop-lyric" :class="{ 'no-lyric': !currentLyric }">
    <div class="lyric-text" :key="currentLyric">
      {{ currentLyric || '暂无歌词' }}
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { usePlayerStore } from '../stores/player.js'

const playerStore = usePlayerStore()

// 当前显示的歌词
const currentLyric = computed(() => {
  if (!playerStore.nowPlaySong?.lyrics) return ''
  const lyrics = playerStore.nowPlaySong.lyrics
  const index = playerStore.lyricIndex
  if (index >= 0 && index < lyrics.length) {
    return lyrics[index]?.text || ''
  }
  return ''
})

// 监听 IPC 消息（用于主窗口同步歌词到桌面歌词窗口）
onMounted(() => {
  if (window.electron) {
    window.electron.onLyricUpdate = (data) => {
      // 桌面歌词窗口通过 Pinia 共享状态，这里可以处理额外的同步逻辑
      console.log('Lyric window received update:', data)
    }
  }
})

onUnmounted(() => {
  if (window.electron) {
    window.electron.onLyricUpdate = null
  }
})
</script>

<style scoped>
.desktop-lyric {
  width: 100vw;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.75);
  border-radius: 12px;
  overflow: hidden;
  -webkit-app-region: drag; /* 允许拖动窗口 */
}

.desktop-lyric.no-lyric {
  opacity: 0.6;
}

.lyric-text {
  font-size: 1.8rem;
  font-weight: 600;
  color: #ffffff;
  text-align: center;
  padding: 0 2rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
  text-shadow: 
    0 0 10px rgba(255, 255, 255, 0.5),
    0 0 20px rgba(255, 255, 255, 0.3),
    0 0 30px rgba(255, 255, 255, 0.2);
  animation: fadeIn 0.3s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* 鼠标悬停时显示拖动提示 */
.desktop-lyric:hover::before {
  content: '⋮⋮';
  position: absolute;
  top: 4px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.3);
  letter-spacing: 2px;
}

/* 隐藏滚动条 */
::-webkit-scrollbar {
  display: none;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  overflow: hidden;
  background: transparent;
}
</style>
