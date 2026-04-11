import { defineStore } from 'pinia'

export const useGlobalStore = defineStore('global', {
  state: () => {
    return {
      songs: [],
      playDetailPageShow: false,
      playListBoxShow: false,
      addSongListBoxShow: false,
      bottomAreaShow: true,
      desktopLyricShow: false,
      songLists: [], // 初始为空，加载歌曲后自动生成
      nowSongListIndex: 0,
      customPlaylists: [], // 从 LocalStorage 读取的自定义歌单
      currentPlaylistId: null // 当前选中的歌单ID (null 表示全部歌曲)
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
    },

    // 从 LocalStorage 加载自定义歌单
    loadCustomPlaylists() {
      try {
        const stored = localStorage.getItem('customPlaylists')
        if (stored) {
          this.customPlaylists = JSON.parse(stored)
          console.log('Loaded custom playlists:', this.customPlaylists)
        } else {
          this.customPlaylists = []
        }
      } catch (err) {
        console.error('Failed to load custom playlists:', err)
        this.customPlaylists = []
      }
    },

    // 保存歌单到 LocalStorage
    saveCustomPlaylists() {
      try {
        localStorage.setItem('customPlaylists', JSON.stringify(this.customPlaylists))
        console.log('Saved custom playlists:', this.customPlaylists)
      } catch (err) {
        console.error('Failed to save custom playlists:', err)
      }
    },

    // 创建新歌单
    createPlaylist(name) {
      const newPlaylist = {
        id: 'playlist-' + Date.now(),
        name: name,
        songs: [],
        createdAt: Date.now()
      }
      this.customPlaylists.push(newPlaylist)
      this.saveCustomPlaylists()
      return newPlaylist.id
    },

    // 删除歌单
    deletePlaylist(playlistId) {
      this.customPlaylists = this.customPlaylists.filter((p) => p.id !== playlistId)
      if (this.currentPlaylistId === playlistId) {
        this.currentPlaylistId = null
      }
      this.saveCustomPlaylists()
    },

    // 添加歌曲到歌单
    addSongToPlaylist(playlistId, folderName) {
      const playlist = this.customPlaylists.find((p) => p.id === playlistId)
      if (playlist && !playlist.songs.includes(folderName)) {
        playlist.songs.push(folderName)
        this.saveCustomPlaylists()
      }
    },

    // 从歌单移除歌曲
    removeSongFromPlaylist(playlistId, folderName) {
      const playlist = this.customPlaylists.find((p) => p.id === playlistId)
      if (playlist) {
        playlist.songs = playlist.songs.filter((s) => s !== folderName)
        this.saveCustomPlaylists()
      }
    },

    // 获取当前歌单的歌曲列表（返回 folderName 数组）
    getCurrentPlaylistSongs() {
      if (!this.currentPlaylistId) {
        // 全部歌曲
        return this.songs.map((s) => s.folderName)
      }
      const playlist = this.customPlaylists.find((p) => p.id === this.currentPlaylistId)
      return playlist ? playlist.songs : []
    },

    // 切换当前歌单
    switchPlaylist(playlistId) {
      this.currentPlaylistId = playlistId
      console.log('Switched to playlist:', playlistId)
    }
  }
})
