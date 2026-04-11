<template>
  <div
    class="playList-box"
    @click.stop
    :style="{ transform: `translateX(${globalStoreInstance.playListBoxShow ? 0 : 500}px)` }"
  >
    <div class="playList-header">PlayList</div>
    <div class="playList-list">
      <PlayListItem
        v-for="(item, index) in playList"
        :key="index"
        :index="index"
        :songId="item.index"
        :name="item.name"
        :artist="item.artist"
        :duration="item.duration"
      />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useGlobalStore } from '../stores/global'
import { usePlayerStore } from '../stores/player'
import PlayListItem from './PlayListItem.vue'

const playerStoreInstance = usePlayerStore()

const globalStoreInstance = useGlobalStore()

const playList = computed(() => {
  let l = []
  playerStoreInstance.playList.forEach((folderName) => {
    const song = globalStoreInstance.songs.find((s) => s.folderName === folderName)
    if (song) {
      var newI = {
        index: folderName,
        name: song.name,
        artist: song.artist,
        duration: song.duration
      }
      l.push(newI)
    }
  })
  return l
})
</script>

<style scoped>
.playList-box {
  user-select: none;
  position: absolute;
  right: 0;
  top: 0;
  width: 500px;
  height: 100%;
  transition: 0.2s;
  display: flex;
  flex-direction: column;
  padding-left: 20px;
  padding-right: 10px;
  padding-bottom: 80px;
  z-index: 25;
}

.playList-box::after {
  content: '';
  width: calc(100% + 40px);
  height: 100%;
  background-color: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(30px);
  -webkit-filter: blur(30px);
  position: absolute;
  left: 0;
  top: 0;
  z-index: -1;
}

.playList-header {
  width: 100%;
  color: #fff;
  font-size: 1.2rem;
  font-weight: 600;
  padding-top: 20px;
  padding-bottom: 20px;
}

.playList-list {
  width: 100%;
  height: 100%;
  overflow-y: scroll;
  display: flex;
  flex-direction: column;
  padding-right: 10px;
}

.playList-list::-webkit-scrollbar {
  width: 10px;
  background-color: rgba(255, 255, 255, 0.1);
}

.playList-list::-webkit-scrollbar-thumb {
  width: 5px;
  background-color: rgba(255, 255, 255, 0.2);
}
</style>
