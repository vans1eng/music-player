<template>
  <div class="allsong-page">
    <!-- 表头 - 固定在顶部 -->
    <div class="table-header">
      <div class="header-cell sortable" style="flex: 8" @click="toggleNameArtistSort">
        歌名/作者
        <span v-if="sortState.nameArtist === 1" class="sort-indicator"
          ><svg
            xmlns="http://www.w3.org/2000/svg"
            xmlns:xlink="http://www.w3.org/1999/xlink"
            viewBox="0 0 16 16"
            width="16.000000"
            height="16.000000"
            fill="none"
            customFrame="#000000"
          >
            <g id="组合 14">
              <rect id="矩形 2" width="16.000000" height="16.000000" x="0.000000" y="0.000000" />
              <path
                id="多边形 1"
                d="M12.1824 8.62204C12.5323 8.9251 12.318 9.5 11.855 9.5L4.14496 9.5C3.68202 9.5 3.46768 8.9251 3.81763 8.62204L7.67267 5.28347C7.86056 5.12076 8.13944 5.12076 8.32733 5.28347L12.1824 8.62204Z"
                fill="white"
                fill-rule="evenodd"
              />
            </g></svg
          >歌名</span
        >
        <span v-else-if="sortState.nameArtist === 2" class="sort-indicator"
          ><svg
            xmlns="http://www.w3.org/2000/svg"
            xmlns:xlink="http://www.w3.org/1999/xlink"
            viewBox="0 0 16 16"
            width="16.000000"
            height="16.000000"
            fill="none"
            customFrame="#000000"
            style="scale: 1 -1"
          >
            <g id="组合 14">
              <rect id="矩形 2" width="16.000000" height="16.000000" x="0.000000" y="0.000000" />
              <path
                id="多边形 1"
                d="M12.1824 8.62204C12.5323 8.9251 12.318 9.5 11.855 9.5L4.14496 9.5C3.68202 9.5 3.46768 8.9251 3.81763 8.62204L7.67267 5.28347C7.86056 5.12076 8.13944 5.12076 8.32733 5.28347L12.1824 8.62204Z"
                fill="white"
                fill-rule="evenodd"
              />
            </g></svg
          >歌名</span
        >
        <span v-else-if="sortState.nameArtist === 3" class="sort-indicator"
          ><svg
            xmlns="http://www.w3.org/2000/svg"
            xmlns:xlink="http://www.w3.org/1999/xlink"
            viewBox="0 0 16 16"
            width="16.000000"
            height="16.000000"
            fill="none"
            customFrame="#000000"
          >
            <g id="组合 14">
              <rect id="矩形 2" width="16.000000" height="16.000000" x="0.000000" y="0.000000" />
              <path
                id="多边形 1"
                d="M12.1824 8.62204C12.5323 8.9251 12.318 9.5 11.855 9.5L4.14496 9.5C3.68202 9.5 3.46768 8.9251 3.81763 8.62204L7.67267 5.28347C7.86056 5.12076 8.13944 5.12076 8.32733 5.28347L12.1824 8.62204Z"
                fill="white"
                fill-rule="evenodd"
              />
            </g></svg
          >作者</span
        >
        <span v-else-if="sortState.nameArtist === 4" class="sort-indicator"
          ><svg
            xmlns="http://www.w3.org/2000/svg"
            xmlns:xlink="http://www.w3.org/1999/xlink"
            viewBox="0 0 16 16"
            width="16.000000"
            height="16.000000"
            fill="none"
            customFrame="#000000"
            style="scale: 1 -1"
          >
            <g id="组合 14">
              <rect id="矩形 2" width="16.000000" height="16.000000" x="0.000000" y="0.000000" />
              <path
                id="多边形 1"
                d="M12.1824 8.62204C12.5323 8.9251 12.318 9.5 11.855 9.5L4.14496 9.5C3.68202 9.5 3.46768 8.9251 3.81763 8.62204L7.67267 5.28347C7.86056 5.12076 8.13944 5.12076 8.32733 5.28347L12.1824 8.62204Z"
                fill="white"
                fill-rule="evenodd"
              />
            </g></svg
          >作者</span
        >
      </div>
      <div class="header-cell" style="flex: 0.5"></div>
      <div class="header-cell sortable" style="flex: 3" @click="toggleAlbumSort">
        专辑
        <span v-if="sortState.album === 1" class="sort-indicator"
          ><svg
            xmlns="http://www.w3.org/2000/svg"
            xmlns:xlink="http://www.w3.org/1999/xlink"
            viewBox="0 0 16 16"
            width="16.000000"
            height="16.000000"
            fill="none"
            customFrame="#000000"
          >
            <g id="组合 14">
              <rect id="矩形 2" width="16.000000" height="16.000000" x="0.000000" y="0.000000" />
              <path
                id="多边形 1"
                d="M12.1824 8.62204C12.5323 8.9251 12.318 9.5 11.855 9.5L4.14496 9.5C3.68202 9.5 3.46768 8.9251 3.81763 8.62204L7.67267 5.28347C7.86056 5.12076 8.13944 5.12076 8.32733 5.28347L12.1824 8.62204Z"
                fill="white"
                fill-rule="evenodd"
              />
            </g></svg
        ></span>
        <span v-else-if="sortState.album === 2" class="sort-indicator"
          ><svg
            xmlns="http://www.w3.org/2000/svg"
            xmlns:xlink="http://www.w3.org/1999/xlink"
            viewBox="0 0 16 16"
            width="16.000000"
            height="16.000000"
            fill="none"
            customFrame="#000000"
            style="scale: 1 -1"
          >
            <g id="组合 14">
              <rect id="矩形 2" width="16.000000" height="16.000000" x="0.000000" y="0.000000" />
              <path
                id="多边形 1"
                d="M12.1824 8.62204C12.5323 8.9251 12.318 9.5 11.855 9.5L4.14496 9.5C3.68202 9.5 3.46768 8.9251 3.81763 8.62204L7.67267 5.28347C7.86056 5.12076 8.13944 5.12076 8.32733 5.28347L12.1824 8.62204Z"
                fill="white"
                fill-rule="evenodd"
              />
            </g></svg
        ></span>
      </div>
      <div class="header-cell sortable" style="width: 75px" @click="toggleDurationSort">
        长度
        <span v-if="sortState.duration === 1" class="sort-indicator"
          ><svg
            xmlns="http://www.w3.org/2000/svg"
            xmlns:xlink="http://www.w3.org/1999/xlink"
            viewBox="0 0 16 16"
            width="16.000000"
            height="16.000000"
            fill="none"
            customFrame="#000000"
          >
            <g id="组合 14">
              <rect id="矩形 2" width="16.000000" height="16.000000" x="0.000000" y="0.000000" />
              <path
                id="多边形 1"
                d="M12.1824 8.62204C12.5323 8.9251 12.318 9.5 11.855 9.5L4.14496 9.5C3.68202 9.5 3.46768 8.9251 3.81763 8.62204L7.67267 5.28347C7.86056 5.12076 8.13944 5.12076 8.32733 5.28347L12.1824 8.62204Z"
                fill="white"
                fill-rule="evenodd"
              />
            </g></svg
        ></span>
        <span v-else-if="sortState.duration === 2" class="sort-indicator"
          ><svg
            xmlns="http://www.w3.org/2000/svg"
            xmlns:xlink="http://www.w3.org/1999/xlink"
            viewBox="0 0 16 16"
            width="16.000000"
            height="16.000000"
            fill="none"
            customFrame="#000000"
            style="1 -1"
          >
            <g id="组合 14">
              <rect id="矩形 2" width="16.000000" height="16.000000" x="0.000000" y="0.000000" />
              <path
                id="多边形 1"
                d="M12.1824 8.62204C12.5323 8.9251 12.318 9.5 11.855 9.5L4.14496 9.5C3.68202 9.5 3.46768 8.9251 3.81763 8.62204L7.67267 5.28347C7.86056 5.12076 8.13944 5.12076 8.32733 5.28347L12.1824 8.62204Z"
                fill="white"
                fill-rule="evenodd"
              />
            </g></svg
        ></span>
      </div>
    </div>

    <!-- 表格内容 - 可滚动 -->
    <div class="table-body">
      <TransitionGroup name="zoom-list" tag="div" class="table-content">
        <div
          v-for="(song, index) in sortedSongs"
          :key="song.id"
          class="table-row"
          :style="{ '--delay': index * 0.03 + 's' }"
          @dblclick="playSong(song, index)"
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
import { ref, onMounted, computed } from 'vue'
import { useGlobalStore } from '../../../stores/global'
import { usePlayerStore } from '../../../stores/player'

const globalStoreInstance = useGlobalStore()
const playerStoreInstance = usePlayerStore()
const allSongs = ref([])

const addSongListX = ref(0)
const addSongListY = ref(0)

// 排序状态
// nameArtist: 0(无) -> 1(歌名升) -> 2(歌名降) -> 3(作者升) -> 4(作者降) -> 0
// album: 0(无) -> 1(升) -> 2(降) -> 0
// duration: 0(无) -> 1(升) -> 2(降) -> 0
const sortState = ref({
  nameArtist: 0,
  album: 0,
  duration: 0
})

onMounted(() => {
  // 先清空再填充，触发动画
  allSongs.value = []
  setTimeout(() => {
    allSongs.value = [...globalStoreInstance.songs]
  }, 50)
})

// 排序后的歌曲列表
const sortedSongs = computed(() => {
  let songs = [...allSongs.value]

  // 歌名/作者排序: 1(歌名升) 2(歌名降) 3(作者升) 4(作者降)
  if (sortState.value.nameArtist === 1) {
    songs.sort((a, b) => a.name.localeCompare(b.name, 'zh-CN'))
  } else if (sortState.value.nameArtist === 2) {
    songs.sort((a, b) => b.name.localeCompare(a.name, 'zh-CN'))
  } else if (sortState.value.nameArtist === 3) {
    songs.sort((a, b) => a.artist.localeCompare(b.artist, 'zh-CN'))
  } else if (sortState.value.nameArtist === 4) {
    songs.sort((a, b) => b.artist.localeCompare(a.artist, 'zh-CN'))
  }

  // 专辑排序: 1(升) 2(降)
  if (sortState.value.album === 1) {
    songs.sort((a, b) => a.album.localeCompare(b.album, 'zh-CN'))
  } else if (sortState.value.album === 2) {
    songs.sort((a, b) => b.album.localeCompare(a.album, 'zh-CN'))
  }

  // 时长排序: 1(升) 2(降)
  if (sortState.value.duration === 1) {
    songs.sort((a, b) => a.duration - b.duration)
  } else if (sortState.value.duration === 2) {
    songs.sort((a, b) => b.duration - a.duration)
  }

  return songs
})

// 切换歌名/作者排序: 0 -> 1 -> 2 -> 3 -> 4 -> 0
function toggleNameArtistSort() {
  sortState.value.nameArtist = (sortState.value.nameArtist + 1) % 5
  // 重置其他排序
  sortState.value.album = 0
  sortState.value.duration = 0
}

// 切换专辑排序: 0 -> 1 -> 2 -> 0
function toggleAlbumSort() {
  sortState.value.album = (sortState.value.album + 1) % 3
  // 重置其他排序
  sortState.value.nameArtist = 0
  sortState.value.duration = 0
}

// 切换时长排序: 0 -> 1 -> 2 -> 0
function toggleDurationSort() {
  sortState.value.duration = (sortState.value.duration + 1) % 3
  // 重置其他排序
  sortState.value.nameArtist = 0
  sortState.value.album = 0
}

function showAddSongList(e) {
  globalStoreInstance.addSongListBoxShow = true
  addSongListX.value = e.clientX
  addSongListY.value = e.clientY
  console.log(addSongListX.value)
  console.log(addSongListY.value)
}

function playSong(song, index) {
  // 设置播放列表为排序后的歌单歌曲
  playerStoreInstance.playList = sortedSongs.value.map((s) => s.folderName)

  // 检测当前播放的歌曲名和作者名是否与双击的歌曲相同
  const currentSong = playerStoreInstance.nowPlaySong
  const isSameSong =
    currentSong && currentSong.name === song.name && currentSong.artist === song.artist

  if (!isSameSong) {
    // 设置当前播放索引
    playerStoreInstance.playIndex = index
    // 播放歌曲
    playerStoreInstance.playSong()
  }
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

.header-cell.sortable {
  cursor: pointer;
  user-select: none;
  display: flex;
  align-items: center;
  gap: 6px;
}

.header-cell.sortable:hover {
  color: white;
}

.sort-indicator {
  display: flex;
  align-items: center;
  font-size: 11px;
  color: #7fffb0;
  font-weight: normal;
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
