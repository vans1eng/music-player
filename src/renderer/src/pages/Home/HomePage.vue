<template>
  <div class="home-page">
    <!-- <div class="left-tabbar">
      <div class="logo-box">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          xmlns:xlink="http://www.w3.org/1999/xlink"
          viewBox="0 0 24 22"
          width="24.000000"
          height="22.000000"
          fill="none"
          customFrame="#000000"
        >
          <g id="组合 1">
            <path
              id="矩形 2"
              d="M4.20581 2.5791C3.64418 1.37783 4.52098 0 5.84706 0C6.55051 0 7.19037 0.407187 7.4883 1.04443L9.033 4.34837C9.63414 5.63413 9.52691 7.13944 8.74959 8.32701L7 11L4.62653 14.6261C4.23705 15.2212 4.18332 15.9754 4.48453 16.6197L5.79419 19.4209C6.35582 20.6222 5.47902 22 4.15294 22C3.44949 22 2.80963 21.5928 2.5117 20.9556L0.966997 17.6516C0.365861 16.3659 0.473089 14.8606 1.25041 13.673L3 11L5.37347 7.37387C5.76295 6.77882 5.81668 6.02457 5.51547 5.38032L4.20581 2.5791Z"
              fill="rgb(0,0,0)"
              fill-rule="evenodd"
            />
            <path
              id="矩形 3"
              d="M11.2058 2.5791C10.6442 1.37783 11.521 0 12.8471 0C13.5505 0 14.1904 0.407187 14.4883 1.04443L16.033 4.34837C16.6341 5.63413 16.5269 7.13944 15.7496 8.32701L14 11L11.6265 14.6261C11.237 15.2212 11.1833 15.9754 11.4845 16.6197L12.7942 19.4209C13.3558 20.6222 12.479 22 11.1529 22C10.4495 22 9.80963 21.5928 9.5117 20.9556L7.967 17.6516C7.36586 16.3659 7.47309 14.8606 8.25041 13.673L10 11L12.3735 7.37387C12.763 6.77882 12.8167 6.02457 12.5155 5.38032L11.2058 2.5791Z"
              fill="rgb(0,0,0)"
              fill-rule="evenodd"
            />
            <path
              id="矩形 4"
              d="M18.2058 2.5791C17.6442 1.37783 18.521 0 19.8471 0C20.5505 0 21.1904 0.407187 21.4883 1.04443L23.033 4.34837C23.6341 5.63413 23.5269 7.13944 22.7496 8.32701L21 11L18.6265 14.6261C18.237 15.2212 18.1833 15.9754 18.4845 16.6197L19.7942 19.4209C20.3558 20.6222 19.479 22 18.1529 22C17.4495 22 16.8096 21.5928 16.5117 20.9556L14.967 17.6516C14.3659 16.3659 14.4731 14.8606 15.2504 13.673L17 11L19.3735 7.37387C19.763 6.77882 19.8167 6.02457 19.5155 5.38032L18.2058 2.5791Z"
              fill="rgb(0,0,0)"
              fill-rule="evenodd"
            />
          </g>
        </svg>
        Van Player
      </div>
      <div class="list-box"></div>
    </div>
    <div class="right-tabbar">
      <div class="songList-message-box">
        <div class="songList-cover-box">
          <div
            class="songList-cover"
            :style="{
              '--songList-cover-image': `url(${songListCoverImg})`
            }"
          ></div>
        </div>
        <div class="songList-info-box">
          <div class="songList-name">{{ songListName }}</div>
          <div class="songList-duration">{{ songListDuration }}</div>
        </div>
      </div>
      <div class="songList-songs-box">
        <table class="songList-table">
          <thead>
            <tr>
              <th style="width: 40px; text-align: center">#</th>
              <th style="flex: 4">歌名</th>
              <th style="flex: 3">作者</th>
              <th style="width: 60px">长度</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(song, index) in nowSongList" :key="index">
              <td style="width: 40px; text-align: center">{{ index }}</td>
              <td style="flex: 4">
                {{ globalStoreInstance.songs.find((s) => s.id === song)?.name ?? '' }}
              </td>
              <td style="flex: 3">
                {{ globalStoreInstance.songs.find((s) => s.id === song)?.artist ?? '' }}
              </td>
              <td style="width: 60px">
                {{
                  formatTime(
                    globalStoreInstance.songs.find((s) => s.id === song)?.duration ?? 0
                  )
                }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div> -->
    <div class="page-switch-btn-box">
      <div class="page-switch-btns">
        <div
          class="page-switch-slide-btn"
          :style="{ transform: `translateX(${homePageIndex === 0 ? 0 : 80}px)` }"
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
  width: 160px;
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
