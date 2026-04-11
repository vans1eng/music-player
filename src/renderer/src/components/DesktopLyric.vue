<template>
  <div class="desktop-lyric-box">
    <div class="lyric-bg" :style="{ width: (lyricBgWidth + 80).toString() + 'px' }"></div>
    <span
      class="lyric-text"
      :style="{ scale: lyricChange ? 0 : 1 }"
      :key="currentLyric"
      ref="lyricText"
    >
      {{ currentLyric || '暂无歌词' }}
    </span>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

// 当前显示的歌词（本地状态，通过 IPC 接收）
const currentLyric = ref('')
const lyricText = ref(null)

// 监听 IPC 消息（用于主窗口同步歌词到桌面歌词窗口）
let removeLyricListener = null

const lyricBgWidth = ref(0)

onMounted(() => {
  // 监听歌词更新
  if (window.api?.onLyricUpdate) {
    removeLyricListener = window.api.onLyricUpdate((data) => {
      // 接收主窗口发送的歌词并显示
      if (data?.text !== undefined) {
        currentLyric.value = data.text
      }
      console.log('Lyric window received:', data)
      setTimeout(() => {
        console.log(lyricText.value.innerHTML)
        console.log(lyricText.value.getBoundingClientRect().width)
        lyricBgWidth.value = lyricText.value.getBoundingClientRect().width
      }, 10)
    })
  }

  // 窗口打开时请求当前歌词（延迟一点确保监听器已注册）
  setTimeout(() => {
    if (window.api?.requestCurrentLyric) {
      window.api.requestCurrentLyric()
      console.log('Lyric window requested current lyric')
    }
  }, 100)
})

onUnmounted(() => {
  // 如果有返回清理函数，调用它
  if (removeLyricListener && typeof removeLyricListener === 'function') {
    removeLyricListener()
  }
})
</script>

<style scoped>
.desktop-lyric-box {
  user-select: none;
  width: 100vw;
  display: flex;
  justify-content: center;
  height: 70px;
  align-items: center;
}

.lyric-bg {
  height: 70px;
  background-color: rgba(255, 234, 0, 0.6);
  width: 200px;
  position: absolute;
  border-radius: 0 0 24px 24px;
  transition: 0.3s;
}
.lyric-text {
  position: absolute;
  font-size: 1.8rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.8);
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: .1s;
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
