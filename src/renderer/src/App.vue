<template>
  <div class="nav-bar"></div>
  <div class="m-body" @click="handleClick">
    <HomePage />
    <PlayDetailPage />
    <BottomBox />
    <PlayListBox />
  </div>
</template>

<script setup>
import { onBeforeMount, onMounted } from 'vue'
import PlayDetailPage from './pages/PlayDetail/PlayDetailPage.vue'
import { usePlayerStore } from './stores/player'
import { useGlobalStore } from './stores/global'
import Song from './models/song'
import HomePage from './pages/Home/HomePage.vue'
import BottomBox from './components/BottomBox.vue'
import PlayListBox from './components/PlayListBox.vue'

const playerStoreInstance = usePlayerStore()
const globalStoreInstance = useGlobalStore()

onBeforeMount(async () => {
  playerStoreInstance.lyricIndex = 0

  // 从主进程加载歌曲列表（自动分配 id）
  const songs = await globalStoreInstance.loadSongs()
  console.log('Loaded songs from main:', songs)

  // 为每首歌加载歌词
  for (const song of songs) {
    song.lyrics = await readLyrics(song.lyricUrl, song.lyricType)
  }

  // 更新歌曲列表（包含歌词）
  globalStoreInstance.setSongs(songs)

  // 生成播放列表
  playerStoreInstance.generatePlayListFromSongs()

  // 初始化播放器
  playerStoreInstance.init()
})

function handleClick() {
  if (globalStoreInstance.playListBoxShow) {
    globalStoreInstance.playListBoxShow = false
  }
}
function extractAllParts(text) {
  const regex = /\[(.*?)\]|([^\[\]]+)/g
  const parts = []
  let match

  while ((match = regex.exec(text)) !== null) {
    if (match[1]) {
      // 括号内的内容（时间戳）
      var min = Number(match[1].split(':')[0])
      var sec = min * 60 + Number(match[1].split(':')[1])
      parts.push({ type: 'time', content: sec })
    } else if (match[2]) {
      // 括号间的文字
      parts.push({ type: 'text', content: match[2] })
    }
  }

  return parts
}

async function readLyrics(lyricUrl, type) {
  try {
    if (!lyricUrl) {
      console.error('lyricUrl is undefined')
      return []
    }

    // 构建完整 URL，对特殊字符进行编码
    let fullUrl
    if (lyricUrl.startsWith('http')) {
      fullUrl = lyricUrl
    } else {
      // 对路径中的每一部分进行编码
      const encodedPath = lyricUrl.split('/').map(part => encodeURIComponent(part)).join('/')
      fullUrl = `${location.origin}/src/renderer/src/assets/${encodedPath}`
    }
    console.log('Fetching lyric:', fullUrl)

    const response = await fetch(fullUrl)
    if (!response.ok) {
      console.error('读取歌词失败:', response.status, response.statusText, fullUrl)
      return []
    }

    const content = await response.text()
    if (!content) {
      console.error('歌词内容为空:', fullUrl)
      return []
    }

    const lyricList = []
    if (!type) {
      content.split('\n').forEach(function (v, i) {
        if (v === '' || !v.includes('[')) {
          return
        }
        var parts = v.split('[')
        if (parts.length < 2) return
        var timePart = parts[1].split(']')
        if (timePart.length < 2) return
        var time = timePart[0]
        var lyric = timePart[1]
        var timeSplit = time.split(':')
        if (timeSplit.length < 2) return
        var min = Number(timeSplit[0])
        var sec = min * 60 + Number(timeSplit[1])
        var newLyric = {
          time: sec,
          lyric: lyric
        }
        lyricList.push(newLyric)
      })
    } else {
      content.split('\n').forEach(function (v, i) {
        if (v === '') {
          return
        }
        const parts = extractAllParts(v)
        console.log(parts)
        lyricList.push(parts)
      })
    }
    console.log(lyricList)
    return lyricList
  } catch (err) {
    console.error('读取歌词失败:', err)
    return []
  }
}
</script>

<style scoped>
.nav-bar {
  -webkit-app-region: drag;
  height: 30px;
}

.m-body {
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  display: flex;
  flex-direction: column;
}

.bottomActive-area {
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 100px;
  z-index: 200;
}
</style>
