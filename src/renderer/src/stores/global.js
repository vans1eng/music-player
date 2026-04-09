import { defineStore } from 'pinia'

export const useGlobalStore = defineStore('global', {
  state: () => {
    return {
      songs: [],
      playDetailPageShow: false,
      playListBoxShow: false,
      bottomAreaShow: true,
      songLists: [
        {
          name: '111',
          songList: [15, 16, 17, 18, 14, 13, 12, 11, 10, 9, 8, 0, 1, 2, 3, 4, 5, 6, 7]
        }
      ],
      nowSongListIndex: 0
    }
  },
  actions: {
    setSongs(songs) {
      this.songs = songs
    }
  }
})
