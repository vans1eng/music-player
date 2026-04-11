<template>
  <div class="playlist-page">
    <div class="playlist-grid">
      <TransitionGroup name="zoom-list" tag="div" class="grid-container">
        <!-- 新建歌单卡片 -->
        <div
          key="create-new"
          class="playlist-card create-card"
          :style="{ '--delay': '0s' }"
          @click="showCreateDialog = true"
        >
          <div class="create-icon">+</div>
          <div class="create-text">新建歌单</div>
        </div>

        <!-- 歌单列表 -->
        <div
          v-for="(playlist, index) in playlists"
          :key="playlist.id"
          class="playlist-card"
          :style="{ '--delay': (index + 1) * 0.05 + 's' }"
          @click="openPlaylist(playlist.id)"
        >
          <div class="playlist-cover">
            <img v-if="playlist.cover" :src="playlist.cover" />
            <div v-else class="placeholder-cover">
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
          </div>
          <div class="playlist-name">{{ playlist.name }}</div>
          <div class="playlist-count">{{ playlist.songs?.length || 0 }} 首歌曲</div>
        </div>
      </TransitionGroup>
    </div>

    <!-- 新建歌单对话框 -->
    <div v-if="showCreateDialog" class="dialog-overlay" @click.self="showCreateDialog = false">
      <div class="dialog-content">
        <h3>新建歌单</h3>
        <input
          v-model="newPlaylistName"
          type="text"
          placeholder="请输入歌单名称"
          class="dialog-input"
          @keyup.enter="createPlaylist"
        />
        <div class="dialog-buttons">
          <button class="btn-cancel" @click="showCreateDialog = false">取消</button>
          <button class="btn-confirm" @click="createPlaylist" :disabled="!newPlaylistName.trim()">
            创建
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useGlobalStore } from '../../../stores/global'

const router = useRouter()
const globalStoreInstance = useGlobalStore()

const playlists = ref([])
const showCreateDialog = ref(false)
const newPlaylistName = ref('')

onMounted(() => {
  // 先清空再填充，触发 TransitionGroup 动画
  playlists.value = []
  setTimeout(() => {
    // 为每个歌单获取封面（使用第一首歌的封面）
    const list = globalStoreInstance.customPlaylists.map((playlist) => {
      const firstSongFolder = playlist.songs?.[0]
      const firstSong = globalStoreInstance.songs.find((s) => s.folderName === firstSongFolder)
      return {
        ...playlist,
        cover: firstSong?.coverUrl || ''
      }
    })
    playlists.value = list
  }, 50)
})

function createPlaylist() {
  const name = newPlaylistName.value.trim()
  if (!name) return

  const playlistId = globalStoreInstance.createPlaylist(name)
  newPlaylistName.value = ''
  showCreateDialog.value = false

  // 刷新列表
  const newPlaylist = globalStoreInstance.customPlaylists.find((p) => p.id === playlistId)
  if (newPlaylist) {
    playlists.value.push({
      ...newPlaylist,
      cover: ''
    })
  }

  // 跳转到歌单详情页
  router.push(`/home/playlist/${playlistId}`)
}

function openPlaylist(playlistId) {
  router.push(`/home/playlist/${playlistId}`)
}
</script>

<style scoped>
.playlist-page {
  flex: 1;
  overflow-y: auto;
  padding: 20px 50px;
}

.playlist-grid {
  margin-top: 20px;
  width: 100%;
}

.grid-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 24px;
}

.playlist-card {
  background-color: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  padding: 16px;
  transition:
    background-color 0.3s,
    transform 0.2s;
  cursor: pointer;
}

.playlist-card:hover {
  background-color: rgba(255, 255, 255, 0.1);
  transform: translateY(-4px);
}

/* 新建歌单卡片特殊样式 */
.create-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 220px;
  border: 2px dashed rgba(255, 255, 255, 0.2);
  background-color: transparent;
}

.create-card:hover {
  border-color: rgba(255, 255, 255, 0.4);
  background-color: rgba(255, 255, 255, 0.05);
}

.create-icon {
  font-size: 48px;
  color: rgba(255, 255, 255, 0.6);
  margin-bottom: 8px;
}

.create-text {
  color: rgba(255, 255, 255, 0.6);
  font-size: 14px;
}

.playlist-cover {
  width: 100%;
  aspect-ratio: 1;
  border-radius: 8px;
  overflow: hidden;
  margin-bottom: 12px;
  background-color: rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
}

.playlist-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.placeholder-cover {
  font-size: 48px;
}

.playlist-name {
  color: white;
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 4px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.playlist-count {
  color: rgba(255, 255, 255, 0.5);
  font-size: 12px;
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
  padding: 24px;
  border-radius: 12px;
  width: 360px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
}

.dialog-content h3 {
  color: white;
  margin: 0 0 16px 0;
  font-size: 18px;
}

.dialog-input {
  width: 100%;
  padding: 12px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  background-color: rgba(255, 255, 255, 0.1);
  color: white;
  font-size: 14px;
  box-sizing: border-box;
  margin-bottom: 20px;
}

.dialog-input:focus {
  outline: none;
  border-color: #7fffb0;
}

.dialog-input::placeholder {
  color: rgba(255, 255, 255, 0.4);
}

.dialog-buttons {
  display: flex;
  justify-content: flex-end;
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
