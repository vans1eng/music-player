<template>
  <div
    class="playDetail-page"
    :class="{ 'no-song': !playerStoreInstance.nowPlaySong.folderName }"
    :style="{
      transform: `translateY(${globalStoreInstance.playDetailPageShow ? 0 : '200vh'})`
    }"
  >
    <img
      v-if="playerStoreInstance.nowPlaySong.folderName"
      class="background-img"
      :src="playerStoreInstance.nowPlaySong.coverUrl"
      alt=""
    />
    <div v-if="playerStoreInstance.nowPlaySong.folderName" class="background-overlay"></div>
    <div class="hide-line" @click.stop @click="hidePlayDetailPage()">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="lucide lucide-arrow-down-from-line-icon lucide-arrow-down-from-line"
      >
        <path d="M19 3H5" />
        <path d="M12 21V7" />
        <path d="m6 15 6 6 6-6" />
      </svg>
    </div>
    <div class="song-message-container">
      <div class="song-name">{{ playerStoreInstance.nowPlaySong.name }}</div>
      <div class="song-artist">{{ playerStoreInstance.nowPlaySong.artist }}</div>
    </div>
    <div class="lyric-container">
      <LyricWords v-for="(lyric, index) in lyrics" :key="index" :index="index" />
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted } from 'vue'
import { usePlayerStore } from '../../stores/player'
import { useGlobalStore } from '../../stores/global'
import LyricWords from '../../components/LyricWords.vue'
const playerStoreInstance = usePlayerStore()
const globalStoreInstance = useGlobalStore()

let removeLyricRequestListener = null

onMounted(() => {
  setInterval(() => {
    updateLyricWords()
  }, 50)

  // 监听桌面歌词窗口的歌词请求
  if (window.api?.onLyricRequest) {
    removeLyricRequestListener = window.api.onLyricRequest(() => {
      // 发送当前歌词
      console.log(playerStoreInstance.nowPlaySong)
      const currentLyric =
        playerStoreInstance.nowPlaySong.lyrics[playerStoreInstance.lyricIndex].lyric || ''
      if (window.api?.syncLyric) {
        window.api.syncLyric({ text: currentLyric })
        console.log('Sent current lyric on request:', currentLyric)
      }
    })
  }
})

onUnmounted(() => {
  if (removeLyricRequestListener && typeof removeLyricRequestListener === 'function') {
    removeLyricRequestListener()
  }
})

const lyrics = computed(() => {
  if (playerStoreInstance.nowPlaySong.lyrics.length === 0) {
    return []
  }
  let l = []
  playerStoreInstance.nowPlaySong.lyrics.forEach((lyric) => {
    if (!playerStoreInstance.nowPlaySong.lyricType) {
      l.push(lyric.lyric)
    } else {
      l.push(lyric)
    }
  })
  return l
})

function updateLyricWords() {
  var lyricIndexCounter = -1
  if (playerStoreInstance.nowPlaySong.lyricType) {
    for (var i = 0; i < playerStoreInstance.nowPlaySong.lyrics.length; i++) {
      if (
        playerStoreInstance.currentTime >=
        playerStoreInstance.nowPlaySong.lyrics[i][0].content +
          playerStoreInstance.nowPlaySong.offset
      ) {
        lyricIndexCounter++
      } else {
        break
      }
    }
  } else {
    for (var j = 0; j < playerStoreInstance.nowPlaySong.lyrics.length; j++) {
      if (
        playerStoreInstance.currentTime >=
        playerStoreInstance.nowPlaySong.lyrics[j].time + playerStoreInstance.nowPlaySong.offset
      ) {
        lyricIndexCounter++
      } else {
        break
      }
    }
  }
  // 只有当歌词索引变化时才更新（避免不必要的 IPC 调用）
  if (lyricIndexCounter !== playerStoreInstance.lyricIndex) {
    playerStoreInstance.updateLyricIndex(lyricIndexCounter)
  }
}

function hidePlayDetailPage() {
  globalStoreInstance.playDetailPageShow = false
}
</script>

<style scoped>
.hide-line {
  width: 100%;
  position: absolute;
  display: flex;
  justify-content: center;
  top: 30px;
  height: 30px;
  align-items: center;
  z-index: 100;
}

.hide-line svg {
  transition: 0.2s;
  stroke: #fff;
  opacity: 0;
}

.hide-line:hover {
  cursor: pointer;
}

.hide-line:hover svg {
  opacity: 0.4;
}

.song-message-container {
  width: 100%;
  display: flex;
  flex-direction: column;
  padding-left: clamp(5rem, 7vw, 10rem);
  padding-top: clamp(5rem, 10vh, 10rem);
}

.song-name {
  font-size: 2.5rem;
  color: #fff;
  font-weight: 800;
}

.song-artist {
  margin-top: 1rem;
  font-size: 1.5rem;
  color: #fff;
}
.playDetail-page {
  z-index: 20;
  width: 100%;
  height: 100vh;
  position: absolute; /* 为伪元素定位 */
  display: flex;
  overflow: hidden; /* 防止模糊边缘溢出 */
  justify-content: center;
  transition: transform 0.4s;
  flex-direction: column;
}

/* 背景图片 */
.background-img {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100%;
  height: 100%;
  z-index: -2;
  object-fit: cover;

  /* 毛玻璃模糊效果 */
  filter: blur(30px);
  -webkit-filter: blur(30px);

  /* 稍微放大避免模糊边缘留白 */
  transform: scale(1.1);
}

/* 背景遮罩层 */
.background-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: -1;
  background-color: rgba(0, 0, 0, 0.5);
}

/* 无歌曲时的纯黑色背景 */
.playDetail-page.no-song {
  background-color: #000;
}

.lyric-container {
  padding-top: 5rem;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  padding-left: clamp(5rem, 7vw, 10rem);
}
</style>
