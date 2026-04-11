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
import HomePage from './pages/Home/HomePage.vue'
import BottomBox from './components/BottomBox.vue'
import PlayListBox from './components/PlayListBox.vue'

const playerStoreInstance = usePlayerStore()
const globalStoreInstance = useGlobalStore()

onBeforeMount(async () => {
  playerStoreInstance.lyricIndex = 0

  console.log('App mounting, checking window.api:', !!window.api)
  console.log('window.api.getSongs:', !!window.api?.getSongs)

  // 通过 IPC 从主进程获取歌曲列表
  let songs = []
  if (window.api?.getSongs) {
    try {
      songs = await window.api.getSongs()
      console.log('Loaded songs from main process:', songs.length)
    } catch (err) {
      console.error('Failed to load songs:', err)
    }
  } else {
    console.error('window.api.getSongs is not available')
  }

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
  if (songs.length > 0) {
    playerStoreInstance.init()
  } else {
    console.warn('No songs loaded, player not initialized')
  }
})

function handleClick() {
  if (globalStoreInstance.playListBoxShow) {
    globalStoreInstance.playListBoxShow = false
  }
  if (globalStoreInstance.addSongListBoxShow) {
    globalStoreInstance.addSongListBoxShow = false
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