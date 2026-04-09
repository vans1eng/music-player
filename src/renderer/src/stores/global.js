import { defineStore } from 'pinia'

export const useGlobalStore = defineStore('global', {
  state: () => {
    return {
      songs: [],
      playDetailPageShow: false,
      playListBoxShow: false,
      bottomAreaShow: true,
      desktopLyricShow: false,
      songLists: [
        {
          name: '111',
          songList: [23,22, 15, 16, 17, 18, 14, 13, 12, 11, 10, 9, 8, 0, 1, 2, 3, 4, 5, 6, 7]
        }
      ],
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
    }
  }
})
