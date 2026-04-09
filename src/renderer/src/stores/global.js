import { defineStore } from 'pinia'

export const useGlobalStore = defineStore('global', {
  state: () => {
    return {
      songs: [],
      playDetailPageShow: false,
      playListBoxShow: false,
      bottomAreaShow: true,
      desktopLyricShow: false,
      songLists: [], // 初始为空，加载歌曲后自动生成
      nowSongListIndex: 0
    }
  },
  actions: {
    setSongs(songs) {
      this.songs = songs
    },
    toggleDesktopLyric() {
      this.desktopLyricShow = !this.desktopLyricShow
      // 调用主进程 API 切换桌面歌词窗口
      if (window.api?.toggleLyricWindow) {
        window.api.toggleLyricWindow(this.desktopLyricShow)
      }
    },
    // 从主进程加载歌曲列表
    async loadSongs() {
      if (window.api?.getSongs) {
        try {
          const songs = await window.api.getSongs()
          this.songs = songs

          // 自动生成播放列表（所有歌曲的 id 数组）
          const allSongIds = songs.map(song => song.id)

          // 自动生成默认歌单
          this.songLists = [
            {
              name: '全部歌曲',
              songList: allSongIds
            }
          ]

          console.log('Songs loaded:', songs.length)
          console.log('Generated playlist:', allSongIds)

          return songs
        } catch (err) {
          console.error('Failed to load songs:', err)
          return []
        }
      }
      return []
    }
  }
})
