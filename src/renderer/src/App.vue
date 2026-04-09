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
  const songs = await getSongs()
  globalStoreInstance.setSongs(songs)
  console.log('Loaded songs:', songs)
  playerStoreInstance.init()
})

function handleClick() {
  if (globalStoreInstance.playListBoxShow) {
    globalStoreInstance.playListBoxShow = false
  }
}
async function getSongs() {
  try {
    const detailModules = import.meta.glob('./assets/musics/*/detail.json', { query: '?json' })
    const songs = []
    for (const path in detailModules) {
      let s = new Song()
      const detail = await detailModules[path]()
      const folderName = path.match(/musics\/([^\/]+)\/detail\.json/)[1]
      const lyricUrl = new URL(`./assets/musics/${folderName}/lyric.lrc`, import.meta.url).href
      const ls = await readLyrics(lyricUrl, detail.default.lyricType)
      s.id = detail.default.id
      s.name = detail.default.name
      s.artist = detail.default.artist
      s.album = detail.default.album
      s.coverUrl = new URL(
        `./assets/musics/${folderName}/cover.${detail.default.coverForm}`,
        import.meta.url
      ).href
      s.songUrl = new URL(`./assets/musics/${folderName}/song.mp3`, import.meta.url).href
      s.lyrics = ls
      s.offset = detail.default.offset
      s.duration = detail.default.duration
      s.lyricType = detail.default.lyricType
      songs.push(s)
    }
    return songs
  } catch (err) {
    console.error('读取歌曲失败:', err)
    return []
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
    const response = await fetch(lyricUrl)
    if (!response.ok) {
      console.error('读取歌词失败:', response.status, response.statusText)
      return []
    }

    const content = await response.text()
    if (!content) {
      console.error('歌词内容为空')
      return []
    }

    const lyricList = []
    if (!type) {
      content.split('\n').forEach(function (v, i) {
        if (v === '') {
          return
        }
        var time = v.split('[')[1].split(']')[0]
        var min = Number(time.split(':')[0])
        var sec = min * 60 + Number(time.split(':')[1])
        var lyric = v.split(']')[1]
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
