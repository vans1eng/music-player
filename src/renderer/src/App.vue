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
import { onBeforeMount } from 'vue'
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

  // 使用 import.meta.glob 读取歌曲文件（自动分配 id）
  const songs = await loadSongsWithAutoId()
  console.log('Loaded songs:', songs)

  // 更新歌曲列表
  globalStoreInstance.setSongs(songs)

  // 生成播放列表和歌单（使用 folderName 作为唯一标识）
  const allSongFolders = songs.map((song) => song.folderName)
  globalStoreInstance.songLists = [
    {
      name: 'songList',
      songList: allSongFolders
    }
  ]
  playerStoreInstance.playList = allSongFolders

  // 加载自定义歌单
  globalStoreInstance.loadCustomPlaylists()

  // 初始化播放器
  playerStoreInstance.init()
})

// 加载歌曲并自动分配 id
async function loadSongsWithAutoId() {
  const songs = []
  let id = 0

  // 使用 Vite 的 import.meta.glob 读取所有 detail.json
  const detailModules = import.meta.glob('./assets/musics/*/detail.json', { eager: true })

  for (const path in detailModules) {
    const detail = detailModules[path]
    const folderName = path.match(/musics\/([^\/]+)\/detail\.json/)[1]

    // 构建文件路径
    const basePath = `./assets/musics/${folderName}`

    const song = new Song()
    song.id = id++ // 自动分配递增 id
    song.folderName = folderName // 使用文件夹名称作为唯一标识
    song.name = detail.default.name || folderName
    song.artist = detail.default.artist || 'Unknown'
    song.album = detail.default.album || ''
    song.offset = detail.default.offset || 0
    song.duration = detail.default.duration || 0
    song.lyricType = detail.default.lyricType || false
    song.isBilingual = detail.default.isBilingual || false  // 是否为双语歌词

    // 使用 new URL 构建完整路径（Vite 方式）
    song.coverUrl = new URL(`${basePath}/cover.${detail.default.coverForm || 'jpg'}`, import.meta.url).href
    song.songUrl = new URL(`${basePath}/song.mp3`, import.meta.url).href

    // 加载歌词
    const lyricUrl = new URL(`${basePath}/lyric.lrc`, import.meta.url).href
    song.lyrics = await readLyrics(lyricUrl, song.lyricType, song.isBilingual)

    songs.push(song)
    console.log(`Loaded song: ${song.name} (id: ${song.id})`)
  }

  return songs
}

function handleClick() {
  if (globalStoreInstance.playListBoxShow) {
    globalStoreInstance.playListBoxShow = false
  }
  if (globalStoreInstance.addSongListBoxShow) {
    globalStoreInstance.addSongListBoxShow = false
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

// 解析单行歌词，返回 {time, lyric}
function parseLyricLine(line) {
  if (!line || !line.includes('[')) return null

  var parts = line.split('[')
  if (parts.length < 2) return null
  var timePart = parts[1].split(']')
  if (timePart.length < 2) return null
  var time = timePart[0]
  var lyric = timePart[1]
  var timeSplit = time.split(':')
  if (timeSplit.length < 2) return null
  var min = Number(timeSplit[0])
  var sec = min * 60 + Number(timeSplit[1])

  return { time: sec, lyric: lyric }
}

async function readLyrics(lyricUrl, type, isBilingual = false) {
  try {
    if (!lyricUrl) {
      console.error('lyricUrl is undefined')
      return []
    }

    console.log('Fetching lyric:', lyricUrl, 'isBilingual:', isBilingual)

    const response = await fetch(lyricUrl)
    if (!response.ok) {
      console.error('读取歌词失败:', response.status, response.statusText, lyricUrl)
      return []
    }

    const content = await response.text()
    if (!content) {
      console.error('歌词内容为空:', lyricUrl)
      return []
    }

    const lyricList = []

    if (isBilingual) {
      // 双语歌词：一行原文，一行翻译
      const lines = content.split('\n').filter((v) => v && v.includes('['))
      for (let i = 0; i < lines.length; i += 2) {
        const original = parseLyricLine(lines[i])
        if (!original) continue

        const result = {
          time: original.time,
          lyric: original.lyric
        }

        // 检查下一行是否是翻译（时间戳接近）
        if (i + 1 < lines.length) {
          const translation = parseLyricLine(lines[i + 1])
          if (translation) {
            result.translation = translation.lyric
          }
        }

        lyricList.push(result)
      }
    } else if (!type) {
      // 普通歌词
      content.split('\n').forEach(function (v, i) {
        const parsed = parseLyricLine(v)
        if (parsed) {
          lyricList.push(parsed)
        }
      })
    } else {
      // 逐字歌词
      content.split('\n').forEach(function (v, i) {
        if (v === '') {
          return
        }
        const parts = extractAllParts(v)
        lyricList.push(parts)
      })
    }

    console.log('Parsed lyrics:', lyricList.slice(0, 5), '...')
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
