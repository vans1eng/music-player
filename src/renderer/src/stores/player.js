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
      volume: 0.5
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
        this.playIndex = 0
      }
      this.playSong()
    },
    // 从 globalStore 的歌曲生成播放列表
    generatePlayListFromSongs() {
      const globalStoreInstance = useGlobalStore()
      // 使用所有歌曲的 id 作为播放列表
      this.playList = globalStoreInstance.songs.map(song => song.id)
      console.log('Generated playList:', this.playList)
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
        (s) => s.id === this.playList[this.playIndex]
      )

      console.log('playSong called, nowPlaySong:', this.nowPlaySong)

      if (this.nowPlaySong) {
        // 处理相对路径为完整 URL，对路径中的特殊字符进行编码
        console.log('Original songUrl:', this.nowPlaySong.songUrl)
        console.log('Original coverUrl:', this.nowPlaySong.coverUrl)

        const encodePath = (path) => {
          // 将路径按 / 分割，对每一部分进行编码，再重新组合
          return path.split('/').map(part => encodeURIComponent(part)).join('/')
        }

        const songUrl = this.nowPlaySong.songUrl.startsWith('http')
          ? this.nowPlaySong.songUrl
          : `${location.origin}/src/renderer/src/assets/${encodePath(this.nowPlaySong.songUrl)}`
        const coverUrl = this.nowPlaySong.coverUrl.startsWith('http')
          ? this.nowPlaySong.coverUrl
          : `${location.origin}/src/renderer/src/assets/${encodePath(this.nowPlaySong.coverUrl)}`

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
          console.log('Song ended, playing next...')
          this.nextSong()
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
