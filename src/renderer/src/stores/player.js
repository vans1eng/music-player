import { defineStore } from 'pinia'
import { useGlobalStore } from './global'
import Song from '../models/song'

// 同步歌词到桌面歌词窗口
function syncLyricToDesktop(lyricText) {
  if (window.api?.syncLyric) {
    window.api.syncLyric({ text: lyricText })
  }
}

export const usePlayerStore = defineStore('player', {
  state: () => {
    return {
      nowPlaySong: new Song(),
      isPlaying: true,
      currentTime: 0,
      audio: new Audio(),
      lyricIndex: 0,
      lyricOffset: 0,
      playList: [], // 初始为空，从歌曲列表自动生成
      playIndex: 0,
      volume: 0.5,
      playMode: 'sequence', // 'sequence' | 'loop' | 'random'
      originalPlayList: [] // 保存原始歌单顺序（用于随机模式恢复）
    }
  },
  actions: {
    togglePlay() {
      this.isPlaying = !this.isPlaying
      if (this.isPlaying) {
        this.audio.play()
      } else {
        this.audio.pause()
      }
    },
    lastSong() {
      this.audio.pause()
      this.playIndex--
      if (this.playIndex < 0) {
        this.playIndex = this.playList.length - 1
      }
      this.playSong()
    },
    nextSong() {
      this.audio.pause()
      this.playIndex++

      if (this.playIndex > this.playList.length - 1) {
        if (this.playMode === 'sequence') {
          // 顺序播放：到末尾停止
          this.playIndex = this.playList.length - 1
          this.isPlaying = false
          return
        } else {
          // 循环或随机：回到第一首
          this.playIndex = 0
        }
      }
      this.playSong()
    },
    // 从 globalStore 的歌曲生成播放列表
    generatePlayListFromSongs() {
      const globalStoreInstance = useGlobalStore()
      // 使用所有歌曲的 folderName 作为播放列表
      this.playList = globalStoreInstance.songs.map((song) => song.folderName)
      console.log('Generated playList:', this.playList)
    },

    // 切换播放模式
    togglePlayMode() {
      const modes = ['sequence', 'loop', 'random']
      const currentIndex = modes.indexOf(this.playMode)
      const nextMode = modes[(currentIndex + 1) % modes.length]
      this.setPlayMode(nextMode)
    },

    // 设置指定播放模式
    setPlayMode(mode) {
      if (mode === this.playMode) return

      // 如果当前是随机模式，先恢复原顺序
      if (this.playMode === 'random' && this.originalPlayList.length > 0) {
        const currentSongFolder = this.playList[this.playIndex]
        this.playList = [...this.originalPlayList]
        this.playIndex = this.playList.indexOf(currentSongFolder)
        this.originalPlayList = []
      }

      this.playMode = mode
      console.log('Play mode changed to:', mode)

      if (mode === 'random') {
        // 切换到随机模式：保存原顺序，打乱列表
        this.originalPlayList = [...this.playList]
        this.shufflePlayList()
      }
    },

    // Fisher-Yates 打乱算法
    shufflePlayList() {
      if (this.playList.length <= 1) return

      const array = [...this.playList]
      const currentSongFolder = array[this.playIndex]

      // Fisher-Yates 洗牌
      for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[array[i], array[j]] = [array[j], array[i]]
      }

      this.playList = array

      // 确保当前歌曲在打乱后的列表开头，保证播放连续性
      const newIndex = this.playList.indexOf(currentSongFolder)
      if (newIndex !== 0 && newIndex !== -1) {
        ;[this.playList[0], this.playList[newIndex]] = [this.playList[newIndex], this.playList[0]]
      }
      this.playIndex = 0

      console.log('Shuffled playList:', this.playList)
    },
    // 初始化播放器
    init() {
      // 如果 playList 为空，从歌曲列表生成
      if (this.playList.length === 0) {
        this.generatePlayListFromSongs()
      }
      this.playIndex = 0
      this.playSong()
    },
    playSong() {
      const globalStoreInstance = useGlobalStore()
      this.nowPlaySong = globalStoreInstance.songs.find(
        (s) => s.folderName === this.playList[this.playIndex]
      )

      console.log('playSong called, nowPlaySong:', this.nowPlaySong)

      if (this.nowPlaySong) {
        // 处理音频 URL
        console.log('Original songUrl:', this.nowPlaySong.songUrl)
        console.log('Original coverUrl:', this.nowPlaySong.coverUrl)

        let songUrl = this.nowPlaySong.songUrl
        let coverUrl = this.nowPlaySong.coverUrl

        // 如果是 file:// 协议或 http(s)://，直接使用
        // 否则（旧格式相对路径），拼接成完整 URL
        if (!songUrl.startsWith('file://') && !songUrl.startsWith('http')) {
          const encodePath = (path) => {
            return path.split('/').map(part => encodeURIComponent(part)).join('/')
          }
          songUrl = `${location.origin}/src/renderer/src/assets/${encodePath(songUrl)}`
        }
        
        if (!coverUrl.startsWith('file://') && !coverUrl.startsWith('http')) {
          const encodePath = (path) => {
            return path.split('/').map(part => encodeURIComponent(part)).join('/')
          }
          coverUrl = `${location.origin}/src/renderer/src/assets/${encodePath(coverUrl)}`
        }

        console.log('Resolved songUrl:', songUrl)
        console.log('Resolved coverUrl:', coverUrl)

        this.nowPlaySong.songUrl = songUrl
        this.nowPlaySong.coverUrl = coverUrl

        // 移除旧的事件监听器
        if (this._timeupdateHandler) {
          this.audio.removeEventListener('timeupdate', this._timeupdateHandler)
        }
        if (this._endedHandler) {
          this.audio.removeEventListener('ended', this._endedHandler)
        }

        // 创建新的事件处理函数
        this._timeupdateHandler = () => {
          this.currentTime = this.audio.currentTime
        }
        this._endedHandler = () => {
          console.log('Song ended, mode:', this.playMode)

          if (this.playMode === 'loop') {
            // 单曲循环：重新播放当前歌曲
            this.audio.currentTime = 0
            this.audio.play()
          } else {
            // 顺序或随机：播放下一首
            this.nextSong()
          }
        }

        this.audio.src = songUrl
        this.lyricIndex = 0
        this.lyricOffset = this.nowPlaySong.offset
        this.isPlaying = true
        this.audio.play()

        // 同步初始歌词到桌面歌词
        const initialLyric = this.nowPlaySong.lyrics?.[0]?.text || ''
        syncLyricToDesktop(initialLyric)

        // 添加事件监听器
        this.audio.addEventListener('timeupdate', this._timeupdateHandler)
        this.audio.addEventListener('ended', this._endedHandler)
      }
    },
    // 更新歌词索引并同步到桌面歌词
    updateLyricIndex(index) {
      this.lyricIndex = index
      if (this.nowPlaySong?.lyrics) {
        const lyricText = this.nowPlaySong.lyrics[index]?.lyric || ''
        syncLyricToDesktop(lyricText)
      }
    }
  }
})
