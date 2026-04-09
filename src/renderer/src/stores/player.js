import { defineStore } from 'pinia'
import { useGlobalStore } from './global'
import Song from '../models/song'

export const usePlayerStore = defineStore('player', {
  state: () => {
    return {
      nowPlaySong: new Song(),
      isPlaying: true,
      currentTime: 0,
      audio: new Audio(),
      lyricIndex: 0,
      lyricOffset: 0,
      playList: [21, 19, 20, 18, 17, 16, 15, 13, 12, 11, 10, 9, 8, 0, 1, 2, 3, 4, 5, 6, 7],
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
    init() {
      this.playIndex = 0
      this.playSong()
    },
    playSong() {
      const globalStoreInstance = useGlobalStore()
      this.nowPlaySong = globalStoreInstance.songs.find(
        (s) => s.id === this.playList[this.playIndex]
      )

      if (this.nowPlaySong) {
        this.audio.src = this.nowPlaySong.songUrl
        this.lyricIndex = 0
        this.lyricOffset = this.nowPlaySong.offset
        this.isPlaying = true
        this.audio.play()
        this.audio.addEventListener('timeupdate', () => {
          this.currentTime = this.audio.currentTime
        })
      }
    }
  }
})
