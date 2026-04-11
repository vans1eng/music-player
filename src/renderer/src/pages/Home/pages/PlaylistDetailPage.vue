<template>
  <div class="playlist-detail-page">
    <!-- 返回按钮和标题 -->
    <div class="header">
      <div class="back-btn" @click="goBack">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
        <span>返回</span>
      </div>
      <h2 class="playlist-title">{{ playlist?.name || '歌单' }}</h2>
      <div class="playlist-actions">
        <button v-if="!isCategoryMode" class="action-btn add-btn" @click="showAddDialog = true">添加歌曲</button>
        <button v-if="!isCategoryMode" class="action-btn delete-btn" @click="deletePlaylist">删除歌单</button>
      </div>
    </div>

    <!-- 歌曲列表 -->
    <div class="songs-container">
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
          <span v-else-if="sortState.nameArtist === 2" class="sort-indicator">
            <svg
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
              </g>
            </svg>
            歌名</span
          >
          <span v-else-if="sortState.nameArtist === 3" class="sort-indicator">
            <svg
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
              </g>
            </svg>
            作者</span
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
        <div class="header-cell sortable" style="width: 120px" @click="toggleDurationSort">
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
              style="scale: 1 -1;"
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
        <div v-if="!isCategoryMode" class="header-cell" style="width: 75px">操作</div>
      </div>

      <div class="table-body">
        <TransitionGroup name="zoom-list" tag="div" class="table-content">
          <div
            v-for="(song, index) in sortedPlaylistSongs"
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
            <div class="cell" style="flex: 3">{{ song.album }}</div>
            <div class="cell" style="width: 120px">{{ formatTime(song.duration) }}</div>
            <div v-if="!isCategoryMode" class="cell" style="width: 75px">
              <button class="remove-btn" @click.stop="removeSong(song.folderName)">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  xmlns:xlink="http://www.w3.org/1999/xlink"
                  viewBox="0 0 24 24"
                  width="24.000000"
                  height="24.000000"
                  fill="none"
                  customFrame="#000000"
                >
                  <g id="组合 13">
                    <rect
                      id="矩形 2"
                      width="24.000000"
                      height="24.000000"
                      x="0.000000"
                      y="0.000000"
                    />
                    <g id="组合 13">
                      <rect
                        id="矩形 8"
                        width="16.000000"
                        height="16.000000"
                        x="4.000000"
                        y="4.000000"
                        rx="8.000000"
                        stroke="rgb(0,0,0)"
                        stroke-width="2.000000"
                      />
                      <rect
                        id="矩形 9"
                        width="2.000000"
                        height="10.000000"
                        x="0.000000"
                        y="0.000000"
                        rx="1.000000"
                        fill="rgb(0,0,0)"
                        transform="matrix(0.707107,0.707107,-0.707107,0.707107,14.8284,7.75735)"
                      />
                      <rect
                        id="矩形 10"
                        width="2.000000"
                        height="10.000000"
                        x="0.000000"
                        y="0.000000"
                        rx="1.000000"
                        fill="rgb(0,0,0)"
                        transform="matrix(0.707107,-0.707107,0.707107,0.707107,7.75732,9.17157)"
                      />
                    </g>
                  </g>
                </svg>
              </button>
            </div>
          </div>
        </TransitionGroup>

        <!-- 空状态 -->
        <div v-if="playlistSongs.length === 0" class="empty-state">
          <div class="empty-icon">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="36"
              height="36"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#d2d2d2"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-music-icon lucide-music"
            >
              <path d="M9 18V5l12-2v13" />
              <circle cx="6" cy="18" r="3" />
              <circle cx="18" cy="16" r="3" />
            </svg>
          </div>
          <div class="empty-text">暂无歌曲</div>
          <button v-if="!isCategoryMode" class="add-song-btn" @click="showAddDialog = true">添加歌曲</button>
        </div>
      </div>
    </div>

    <!-- 添加歌曲对话框 -->
    <div v-if="showAddDialog" class="dialog-overlay" @click.self="showAddDialog = false">
      <div class="dialog-content add-song-dialog">
        <div class="dialog-header">
          <h3>添加歌曲到歌单</h3>
          <button class="close-btn" @click="showAddDialog = false">×</button>
        </div>

        <div class="search-box">
          <input v-model="searchQuery" type="text" placeholder="搜索歌曲..." class="search-input" />
        </div>

        <div class="song-list">
          <div
            v-for="song in filteredSongs"
            :key="song.id"
            class="song-item"
            :class="{ selected: selectedSongs.includes(song.folderName) }"
            @click="toggleSongSelection(song.folderName)"
          >
            <div
              class="song-cover-small"
              :style="{ backgroundImage: `url(${song.coverUrl})` }"
            ></div>
            <div class="song-info">
              <div class="song-name">{{ song.name }}</div>
              <div class="song-artist">{{ song.artist }}</div>
            </div>
            <div class="check-mark" v-if="selectedSongs.includes(song.folderName)">
              <div
                style="
                  width: 10px;
                  height: 10px;
                  border-radius: 10px;
                  background-color: rgb(10, 107, 1);
                "
              ></div>
            </div>
          </div>
        </div>

        <div class="dialog-footer">
          <span class="selected-count">已选择 {{ selectedSongs.length }} 首</span>
          <div class="dialog-buttons">
            <button class="btn-cancel" @click="showAddDialog = false">取消</button>
            <button
              class="btn-confirm"
              @click="addSelectedSongs"
              :disabled="selectedSongs.length === 0"
            >
              添加
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useGlobalStore } from '../../../stores/global'
import { usePlayerStore } from '../../../stores/player'

const route = useRoute()
const router = useRouter()
const globalStoreInstance = useGlobalStore()
const playerStoreInstance = usePlayerStore()

const playlistId = computed(() => route.params.id)

// 是否是分类模式（从分类页面进入）
const isCategoryMode = computed(() => route.query.type === 'category')

// 分类信息
const categoryType = computed(() => route.query.categoryType)
const categoryName = computed(() => route.query.categoryName)

const playlist = computed(() => {
  // 如果是分类模式，构造一个临时歌单对象
  if (isCategoryMode.value) {
    return {
      id: playlistId.value,
      name: route.query.name || '歌单',
      songs: [] // 会在 loadPlaylistSongs 中填充
    }
  }
  // 普通歌单模式
  return globalStoreInstance.customPlaylists.find((p) => p.id === playlistId.value)
})

const playlistSongs = ref([])
const showAddDialog = ref(false)
const searchQuery = ref('')
const selectedSongs = ref([])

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
  loadPlaylistSongs()
})

// 排序后的歌曲列表
const sortedPlaylistSongs = computed(() => {
  let songs = [...playlistSongs.value]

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

function loadPlaylistSongs() {
  if (!playlist.value) return

  // 分类模式：从全局歌曲中筛选
  if (isCategoryMode.value) {
    const type = categoryType.value
    const name = categoryName.value

    let filteredSongs = []

    if (type === 'language') {
      filteredSongs = globalStoreInstance.songs.filter((s) => (s.language || '其他') === name)
    } else if (type === 'artist') {
      filteredSongs = globalStoreInstance.songs.filter((s) => {
        const artists = s.artists || [s.artist || 'Unknown']
        return artists.includes(name)
      })
    } else if (type === 'album') {
      filteredSongs = globalStoreInstance.songs.filter((s) => (s.album || '未知专辑') === name)
    }

    playlistSongs.value = filteredSongs
    return
  }

  // 普通歌单模式：根据 folderName 查找完整的歌曲信息
  const songs = playlist.value.songs
    .map((folderName) => {
      return globalStoreInstance.songs.find((s) => s.folderName === folderName)
    })
    .filter(Boolean)

  playlistSongs.value = songs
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

function goBack() {
  if (isCategoryMode.value) {
    router.push('/home/category')
  } else {
    router.push('/home/playlist')
  }
}

function deletePlaylist() {
  // 分类模式下不能删除
  if (isCategoryMode.value) return

  if (!confirm('确定要删除这个歌单吗？')) return
  globalStoreInstance.deletePlaylist(playlistId.value)
  router.push('/home/playlist')
}

function removeSong(folderName) {
  // 分类模式下不能删除歌曲
  if (isCategoryMode.value) return

  globalStoreInstance.removeSongFromPlaylist(playlistId.value, folderName)
  loadPlaylistSongs()
}

// 添加歌曲相关
const filteredSongs = computed(() => {
  const query = searchQuery.value.toLowerCase()
  const existingSongs = playlist.value?.songs || []

  return globalStoreInstance.songs.filter((song) => {
    // 排除已在歌单中的歌曲
    if (existingSongs.includes(song.folderName)) return false
    // 搜索过滤
    if (!query) return true
    return song.name.toLowerCase().includes(query) || song.artist.toLowerCase().includes(query)
  })
})

function toggleSongSelection(folderName) {
  const index = selectedSongs.value.indexOf(folderName)
  if (index > -1) {
    selectedSongs.value.splice(index, 1)
  } else {
    selectedSongs.value.push(folderName)
  }
}

function addSelectedSongs() {
  selectedSongs.value.forEach((folderName) => {
    globalStoreInstance.addSongToPlaylist(playlistId.value, folderName)
  })
  selectedSongs.value = []
  showAddDialog.value = false
  loadPlaylistSongs()
}

function playSong(song, index) {
  // 设置播放列表为排序后的歌单歌曲
  playerStoreInstance.playList = sortedPlaylistSongs.value.map((s) => s.folderName)

  // 检测当前播放的歌曲名和作者名是否与双击的歌曲相同
  const currentSong = playerStoreInstance.nowPlaySong
  const isSameSong = currentSong &&
    currentSong.name === song.name &&
    currentSong.artist === song.artist

  if (!isSameSong) {
    // 设置当前播放索引
    playerStoreInstance.playIndex = index
    // 播放歌曲
    playerStoreInstance.playSong()
  }
}
</script>

<style scoped>
.playlist-detail-page {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 20px 50px;
  overflow: hidden;
}

/* 头部样式 */
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.back-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  color: rgba(255, 255, 255, 0.6);
  cursor: pointer;
  transition: color 0.2s;
}

.back-btn:hover {
  color: white;
}

.playlist-title {
  color: white;
  margin: 0;
  font-size: 20px;
  font-weight: 600;
}

.playlist-actions {
  display: flex;
  gap: 12px;
}

.action-btn {
  padding: 8px 16px;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
  transition: opacity 0.2s;
}

.add-btn {
  background-color: #7fffb0;
  color: #252525;
}

.delete-btn {
  background-color: rgba(255, 100, 100, 0.8);
  color: white;
}

.action-btn:hover {
  opacity: 0.8;
}

/* 歌曲列表样式 */
.songs-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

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
  align-items: center;
  display: flex;
  font-size: 11px;
  color: #7fffb0;
  font-weight: normal;
}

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
  background-color: rgba(255, 255, 255, 0.1);
}

.cell {
  padding-left: 15px;
  text-align: left;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  display: flex;
  align-items: center;
}

.songCover {
  width: 45px;
  height: 45px;
  background-size: cover;
  border-radius: 10px;
  flex-shrink: 0;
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
  color: rgba(255, 255, 255, 0.5);
}

.remove-btn {
  border: none;
  border-radius: 4px;
  font-size: 12px;
  cursor: pointer;
  transition: background-color 0.2s;
  display: flex;
  background-color: #d2d2d2;
}

.remove-btn:hover {
  background-color: rgba(255, 100, 100, 0.8);
}

/* 空状态 */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 0;
  color: rgba(255, 255, 255, 0.5);
}

.empty-icon {
  font-size: 64px;
  margin-bottom: 16px;
}

.empty-text {
  font-size: 16px;
  margin-bottom: 20px;
}

.add-song-btn {
  padding: 10px 24px;
  border: none;
  border-radius: 6px;
  background-color: #7fffb0;
  color: #252525;
  font-size: 14px;
  cursor: pointer;
  transition: opacity 0.2s;
}

.add-song-btn:hover {
  opacity: 0.8;
}

/* 对话框样式 */
.dialog-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.dialog-content {
  background-color: #333;
  border-radius: 12px;
  width: 480px;
  max-height: 70vh;
  display: flex;
  flex-direction: column;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
}

.add-song-dialog {
  height: 600px;
}

.dialog-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.dialog-header h3 {
  color: white;
  margin: 0;
  font-size: 18px;
}

.close-btn {
  background: none;
  border: none;
  color: rgba(255, 255, 255, 0.6);
  font-size: 24px;
  cursor: pointer;
  padding: 0;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  transition: background-color 0.2s;
}

.close-btn:hover {
  background-color: rgba(255, 255, 255, 0.1);
  color: white;
}

.search-box {
  padding: 16px 24px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.search-input {
  width: 100%;
  padding: 10px 16px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  background-color: rgba(255, 255, 255, 0.1);
  color: white;
  font-size: 14px;
  box-sizing: border-box;
}

.search-input:focus {
  outline: none;
  border-color: #7fffb0;
}

.search-input::placeholder {
  color: rgba(255, 255, 255, 0.4);
}

/* 歌曲列表 */
.song-list {
  flex: 1;
  overflow-y: auto;
  padding: 8px 16px;
}

.song-item {
  display: flex;
  align-items: center;
  padding: 10px;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.2s;
  margin-bottom: 4px;
}

.song-item:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

.song-item.selected {
  background-color: rgba(127, 255, 176, 0.2);
}

.song-cover-small {
  width: 40px;
  height: 40px;
  background-size: cover;
  border-radius: 6px;
  flex-shrink: 0;
}

.song-info {
  flex: 1;
  margin-left: 12px;
  overflow: hidden;
}

.song-name {
  color: white;
  font-size: 14px;
  font-weight: 500;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.song-artist {
  color: rgba(255, 255, 255, 0.5);
  font-size: 12px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.check-mark {
  width: 24px;
  height: 24px;
  background-color: #7fffb0;
  color: #252525;
  border-radius: 5px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: bold;
}

/* 对话框底部 */
.dialog-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.selected-count {
  color: rgba(255, 255, 255, 0.6);
  font-size: 14px;
}

.dialog-buttons {
  display: flex;
  gap: 12px;
}

.btn-cancel,
.btn-confirm {
  padding: 8px 20px;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
  transition: opacity 0.2s;
}

.btn-cancel {
  background-color: rgba(255, 255, 255, 0.1);
  color: white;
}

.btn-confirm {
  background-color: #7fffb0;
  color: #252525;
}

.btn-confirm:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-cancel:hover,
.btn-confirm:hover:not(:disabled) {
  opacity: 0.8;
}

/* 隐藏滚动条 */
.table-body::-webkit-scrollbar,
.song-list::-webkit-scrollbar {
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
</style>
