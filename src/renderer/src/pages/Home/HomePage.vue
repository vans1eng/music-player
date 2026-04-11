<template>
  <div class="home-page">
    <div class="page-switch-btn-box">
      <div class="page-switch-btns">
        <div
          class="page-switch-slide-btn"
          :style="{ transform: `translateX(${homePageIndex * 80}px)` }"
        ></div>
        <router-link
          to="/home/all"
          class="page-switch-btn"
          :class="{ active: homePageIndex === 0 }"
          @click="switchPage(0)"
        >
          全部
        </router-link>
        <router-link
          to="/home/category"
          class="page-switch-btn"
          :class="{ active: homePageIndex === 1 }"
          @click="switchPage(1)"
        >
          分类
        </router-link>
        <router-link
          to="/home/playlist"
          class="page-switch-btn"
          :class="{ active: homePageIndex === 2 }"
          @click="switchPage(2)"
        >
          歌单
        </router-link>
      </div>
    </div>
    <router-view :key="$route.path"></router-view>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useGlobalStore } from '../../stores/global'

const globalStoreInstance = useGlobalStore()

const homePageIndex = ref(0)

const nowSongList = computed(() => {
  if (globalStoreInstance.songLists.length > 0) {
    const songList = globalStoreInstance.songLists[globalStoreInstance.nowSongListIndex]
    return songList ? songList.songList : []
  }
  return []
})

const songListCoverImg = computed(() => {
  if (globalStoreInstance.songs.length > 0 && globalStoreInstance.songLists.length > 0) {
    const songList = globalStoreInstance.songLists[globalStoreInstance.nowSongListIndex]
    if (songList && songList.songList && songList.songList.length > 0) {
      const song = globalStoreInstance.songs.find((s) => s.id === songList.songList[0])
      return song ? song.coverUrl : ''
    }
  }
  return ''
})
const songListName = computed(() => {
  if (globalStoreInstance.songLists.length > 0) {
    const songList = globalStoreInstance.songLists[globalStoreInstance.nowSongListIndex]
    return songList ? songList.name : ''
  }
  return ''
})

const songListDuration = computed(() => {
  let d = 0
  nowSongList.value.forEach((song) => {
    const S = globalStoreInstance.songs.find((s) => s.id === song)
    if (S) {
      d += Number(S.duration)
    }
  })
  console.log(d)
  const min = Math.floor(d / 60)
  const sec = d - min * 60
  return `${min}分${sec}秒`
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

function switchPage(index) {
  homePageIndex.value = index
}

onMounted(() => {
  switchPage(0)
})
</script>

<style scoped>
.home-page {
  padding-bottom: 95px;
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  padding-top: 30px;
  background-color: #252525;
  flex-direction: column;
}

.page-switch-btn-box {
  display: flex;
  justify-content: center;
}

.page-switch-btns {
  position: relative;
  background-color: rgb(69, 69, 69);
  height: 40px;
  width: 240px;
  display: flex;
  border-radius: 40px;
  margin-top: clamp(10px, 3vh, 50px);
}

.page-switch-btn {
  z-index: 10;
  flex: 1;
  border-radius: 40px;
  text-align: center;
  line-height: 40px;
  transition: 0.3s;
  text-decoration: none;
}

.page-switch-btn:hover {
  cursor: pointer;
}

.page-switch-btn.active {
  color: rgb(42, 42, 42);
}

.page-switch-btn:not(.active) {
  color: white;
}

.page-switch-slide-btn {
  background-color: #d2d2d2;
  position: absolute;
  width: 80px;
  height: 40px;
  border-radius: 40px;
  z-index: 0;
  transition: 0.3s;
}

/* .left-tabbar {
  width: 230px;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.logo-box {
  width: 100%;
  display: flex;
  justify-content: center;
  margin-top: 1rem;
  height: 100px;
  align-items: center;
  color: rgb(127, 255, 176);
  font-weight: 600;
}

.logo-box path {
  fill: rgb(127, 255, 176);
}

.logo-box svg {
  width: 26px;
  height: 26px;
  margin-right: 1rem;
}

.list-box {
  width: 100%;
  display: flex;
  flex-direction: column;
}

.list-option {
  width: 100%;
  padding-top: 1rem;
  padding-bottom: 1rem;
  display: flex;
  justify-content: center;
  transition: 0.2s;
}

.list-option svg {
  stroke: #fff;
  width: 26px;
  height: 26px;
}

.list-option:hover svg {
  fill: #fff;
}

.list-option:hover {
  background-color: rgb(51, 51, 51);
  cursor: pointer;
}

.songList-title {
  width: 100%;
  font-size: 1.2rem;
  color: #fff;
  text-align: center;
  margin-top: 3rem;
  display: flex;
  justify-content: center;
}

.plus-songList-box {
  width: 100%;
  display: flex;
  justify-content: center;
}

.plus-songList-btn {
  padding-top: 0.5rem;
  padding-bottom: 0.5rem;
  padding-inline: 2rem;
  display: flex;
  justify-content: center;
  color: #ffffffd7;
  border-radius: 10px;
  font-weight: 600;
  transition: 0.3s;
  letter-spacing: 0.05rem;
}

.plus-songList-btn:hover {
  background-color: rgba(255, 255, 255, 0.23);
  cursor: pointer;
}

.plus-songList-btn svg {
  margin-right: 0.5rem;
}

.right-tabbar {
  flex: 1;
  background-color: rgb(36, 36, 36);
  display: flex;
  flex-direction: column;
}

.songList-message-box {
  width: 100%;
  padding-inline: 50px;
  padding-top: clamp(2rem, 5vh, 3rem);
  display: flex;
}

.songList-cover-box {
  width: clamp(200px, 30vh, 300px);
  height: clamp(200px, 30vh, 300px);
  display: flex;
}

.songList-cover {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background-image: var(--songList-cover-image);
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
}

.songList-info-box {
  display: flex;
  flex: 1;
  flex-direction: column;
  margin-left: 2rem;
}

.songList-name {
  font-size: clamp(2rem, 5vh, 3rem);
  font-weight: 600;
  color: #fff;
}

.songList-duration {
  font-size: clamp(1.2rem, 3vh, 1.5rem);
  color: #fff;
  margin-top: 1rem;
}

.songList-songs-box {
  height: 100%;
  margin-top: clamp(2rem, 5vh, 3rem);
  padding-inline: 50px;
  padding-bottom: 80px;
  overflow-y: scroll;
}

.songList-songs-box::-webkit-scrollbar {
  width: 0;
}

.songList-table {
  width: 100%;
  border-spacing: 0;
}
.songList-table tr {
  display: flex;
  text-align: left;
  color: rgba(255, 255, 255, 0.6);
}

.songList-table thead tr {
  border-bottom: solid 1px rgba(255, 255, 255, 0.6);
}

.songList-table thead tr {
  padding-bottom: 1.5rem;
}

.songList-table tbody tr {
  color: rgba(255, 255, 255, 0.6);
  padding-top: 0.8rem;
  padding-bottom: 0.8rem;
  margin-bottom: 0.2rem;
  border-radius: 10px;
  font-size: 1rem;
  transition: 0.2s;
}

.songList-table tbody tr:hover {
  background-color: rgba(255, 255, 255, 0.2);
  cursor: pointer;
}

.songList-table tbody {
  overflow-y: scroll;
} */
</style>
