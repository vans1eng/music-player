<template>
  <div
    class="playList-item"
    :style="{
      backgroundColor:
        playerStoreInstance.playList[playerStoreInstance.playIndex] === props.songId
          ? 'rgba(178, 178, 178,0.3)'
          : ''
    }"
    @click="switchSong(props.index)"
  >
    <div class="songMessage">
      <span class="song-name">{{ props.name }}</span>
      <span class="song-artist">{{ props.artist }}</span>
    </div>
    <div class="songDuration">
      <span class="song-duration">{{ formatTime(props.duration) }}</span>
    </div>
  </div>
</template>

<script setup>
import { defineProps, onMounted } from 'vue'
import { usePlayerStore } from '../stores/player'

const playerStoreInstance = usePlayerStore()

const props = defineProps({
  index: Number,
  songId: Number,
  name: String,
  artist: String,
  duration: Number
})

onMounted(() => {
  console.log(props.index)
})

function formatTime(duration) {
  let min = Math.floor(duration / 60)
  let sec = duration - min * 60
  let minStr = min.toString()
  let secStr = sec.toString()
  if (min < 10) {
    minStr = '0' + minStr
  }
  if (sec < 10) {
    secStr = '0' + secStr
  }
  return `${minStr}:${secStr}`
}

function switchSong(index) {
  playerStoreInstance.playIndex = index
  playerStoreInstance.playSong()
}
</script>

<style scoped>
.playList-item {
  width: 100%;
  height: 45px;
  margin-top: 3px;
  margin-bottom: 3px;
  background-color: rgba(51, 51, 51, 0.3);
  display: flex;
  padding-inline: 15px;
  justify-content: space-between;
  transition: 0.2s;
  border-radius: 5px;
}

.playList-item:hover {
  background-color: rgba(122, 122, 122, 0.3);
  cursor: pointer;
}

.song-name,
.song-artist,
.song-duration {
  line-height: 45px;
}

.song-name {
  color: #fff;
  font-size: 0.8rem;
  margin-right: 10px;
  font-weight: 600;
}

.song-artist {
  color: #ffffffc0;
  font-size: 0.7rem;
}

.song-duration {
  color: #fff;
  font-size: 0.7rem;
}
</style>
