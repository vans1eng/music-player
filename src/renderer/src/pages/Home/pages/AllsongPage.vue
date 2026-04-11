<template>
  <div class="allsong-page">
    <!-- 表头 - 固定在顶部 -->
    <div class="table-header">
      <div class="header-cell" style="flex: 8">歌名/作者</div>
      <div class="header-cell" style="flex: 0.5"></div>
      <div class="header-cell" style="flex: 3">专辑</div>
      <div class="header-cell" style="width: 75px">长度</div>
    </div>

    <!-- 表格内容 - 可滚动 -->
    <div class="table-body">
      <TransitionGroup name="zoom-list" tag="div" class="table-content">
        <div
          v-for="(song, index) in allSongs"
          :key="song.id"
          class="table-row"
          :style="{ '--delay': index * 0.03 + 's' }"
          @click="playSong(song, index)"
        >
          <div class="cell" style="flex: 8">
            <div class="songCover" :style="{ backgroundImage: `url(${song.coverUrl})` }"></div>
            <div class="songDetail">
              <div class="songName">{{ song.name }}</div>
              <div class="songArtist">{{ song.artist }}</div>
            </div>
          </div>
          <div class="cell" style="flex: 0.5">
            <svg
              class="addBtn"
              xmlns="http://www.w3.org/2000/svg"
              xmlns:xlink="http://www.w3.org/1999/xlink"
              viewBox="0 0 24 24"
              width="24.000000"
              height="24.000000"
              fill="none"
              customFrame="#000000"
              @click.stop
              @click="showAddSongList($event)"
            >
              <g id="组合 12">
                <rect id="矩形 2" width="24.000000" height="24.000000" x="0.000000" y="0.000000" />
                <g id="组合 13">
                  <rect
                    id="矩形 8"
                    width="16.000000"
                    height="16.000000"
                    x="4.000000"
                    y="4.000000"
                    rx="2.000000"
                    stroke="#d2d2d2"
                    stroke-width="2.000000"
                  />
                  <rect
                    id="矩形 9"
                    width="2.000000"
                    height="10.000000"
                    x="11.000000"
                    y="7.000000"
                    rx="1.000000"
                    fill="#d2d2d2"
                  />
                  <rect
                    id="矩形 10"
                    width="2.000000"
                    height="10.000000"
                    x="0.000000"
                    y="0.000000"
                    rx="1.000000"
                    fill="#d2d2d2"
                    transform="matrix(0,-1,1,0,7,13)"
                  />
                </g>
              </g>
            </svg>
          </div>
          <div class="cell" style="flex: 3">{{ song.album }}</div>
          <div class="cell" style="width: 75px">{{ formatTime(song.duration) }}</div>
        </div>
      </TransitionGroup>
    </div>
    <div
      class="addSongList"
      @click.stop
      v-show="globalStoreInstance.addSongListBoxShow"
      :style="{ transform: `translate(${addSongListX - 45}px,${addSongListY - 110}px)` }"
    >
      <div class="songList" v-for="(songList, index) in globalStoreInstance.customPlaylists">
        {{ songList.name }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useGlobalStore } from '../../../stores/global'
import { usePlayerStore } from '../../../stores/player'

const globalStoreInstance = useGlobalStore()
const playerStoreInstance = usePlayerStore()
const allSongs = ref([])

const addSongListX = ref(0)
const addSongListY = ref(0)

onMounted(() => {
  // 先清空再填充，触发 TransitionGroup 动画
  allSongs.value = []
  setTimeout(() => {
    allSongs.value = [...globalStoreInstance.songs]
  }, 50)
})

function showAddSongList(e) {
  globalStoreInstance.addSongListBoxShow = true
  addSongListX.value = e.clientX
  addSongListY.value = e.clientY
  console.log(addSongListX.value)
  console.log(addSongListY.value)
}

function playSong(song, index) {
  // 设置播放列表为全部歌曲
  playerStoreInstance.playList = globalStoreInstance.songs.map((s) => s.folderName)
  // 设置当前播放索引
  playerStoreInstance.playIndex = index
  // 播放歌曲
  playerStoreInstance.playSong()
}
function formatTime(duration) {
  let min = Math.floor(duration / 60)
  let sec = Math.floor(duration - min * 60)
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
</script>

<style scoped>
.allsong-page {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 20px 50px;
  overflow: hidden;
}

/* 表头 - 固定在顶部 */
.table-header {
  display: flex;
  padding-top: 1rem;
  padding-bottom: 0.5rem;
  color: rgba(255, 255, 255, 0.6);
  font-weight: 600;
  font-size: 0.8rem;
}

.header-cell {
  padding-left: 15px;
  text-align: left;
}

/* 表格内容 - 可滚动 */
.table-body {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
}

.table-content {
  display: flex;
  flex-direction: column;
}

.table-row {
  display: flex;
  align-items: center;
  color: #d2d2d2;
  padding: 0.8rem 0;
  border-radius: 10px;
  font-size: 1rem;
  transition: background-color 0.2s;
}

.table-row:hover {
  background-color: rgba(255, 255, 255, 0.2);
  cursor: pointer;
}

.table-row:hover .addBtn {
  display: block;
}

.addBtn {
  display: none;
}

.cell {
  padding-left: 15px;
  text-align: left;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  display: flex;
}

.songCover {
  width: 45px;
  height: 45px;
  background-size: cover;
  border-radius: 10px;
}

.songDetail {
  margin-left: 10px;
  display: flex;
  flex-direction: column;
}

.songName {
  font-weight: 600;
}

.songArtist {
  font-size: 0.8rem;
}

/* 隐藏滚动条 */
.table-body::-webkit-scrollbar {
  width: 0;
}

/* 缩放进入动画 */
.zoom-list-enter-active {
  animation: zoomIn 0.4s ease forwards;
  animation-delay: var(--delay);
}

@keyframes zoomIn {
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.addSongList {
  border-radius: 5px;
  background-color: white;
  padding: 10px;
  position: absolute;
}
</style>
