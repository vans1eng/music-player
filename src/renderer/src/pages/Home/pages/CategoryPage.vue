<template>
  <div class="category-page">
    <!-- 语言分类 -->
    <div class="category-section">
      <h3 class="category-title">语言</h3>
      <div class="category-grid">
        <div
          v-for="category in languageCategories"
          :key="category.name"
          class="category-card"
          @click="openCategory('language', category.name)"
        >
          <div class="category-cover">
            <img v-if="category.cover" :src="category.cover" />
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
              >
                <path d="M9 18V5l12-2v13" />
                <circle cx="6" cy="18" r="3" />
                <circle cx="18" cy="16" r="3" />
              </svg>
            </div>
          </div>
          <div class="category-name">{{ category.name }}</div>
          <div class="category-count">{{ category.count }} 首歌曲</div>
        </div>
      </div>
    </div>

    <!-- 歌手分类 -->
    <div class="category-section">
      <h3 class="category-title">歌手</h3>
      <div class="category-grid">
        <div
          v-for="category in artistCategories"
          :key="category.name"
          class="category-card"
          @click="openCategory('artist', category.name)"
        >
          <div class="category-cover">
            <img v-if="category.cover" :src="category.cover" />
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
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
          </div>
          <div class="category-name">{{ category.name }}</div>
          <div class="category-count">{{ category.count }} 首歌曲</div>
        </div>
      </div>
    </div>

    <!-- 专辑分类 -->
    <div class="category-section">
      <h3 class="category-title">专辑</h3>
      <div class="category-grid">
        <div
          v-for="category in albumCategories"
          :key="category.name"
          class="category-card"
          @click="openCategory('album', category.name)"
        >
          <div class="category-cover">
            <img v-if="category.cover" :src="category.cover" />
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
              >
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <circle cx="9" cy="9" r="2" />
                <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
              </svg>
            </div>
          </div>
          <div class="category-name">{{ category.name }}</div>
          <div class="category-count">{{ category.count }} 首歌曲</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useGlobalStore } from '../../../stores/global'
import { usePlayerStore } from '../../../stores/player'

const router = useRouter()
const globalStoreInstance = useGlobalStore()
const playerStoreInstance = usePlayerStore()

// 所有歌曲
const songs = ref([])

onMounted(() => {
  songs.value = globalStoreInstance.songs || []
})

// 语言分类
const languageCategories = computed(() => {
  const groups = {}

  songs.value.forEach((song) => {
    const lang = song.language || '其他'
    if (!groups[lang]) {
      groups[lang] = {
        name: lang,
        songs: [],
        cover: ''
      }
    }
    groups[lang].songs.push(song)
    // 使用第一首歌曲的封面
    if (!groups[lang].cover && song.coverUrl) {
      groups[lang].cover = song.coverUrl
    }
  })

  return Object.values(groups)
    .map((g) => ({
      name: g.name,
      count: g.songs.length,
      cover: g.cover,
      songs: g.songs
    }))
    .sort((a, b) => b.count - a.count)
})

// 歌手分类（支持多歌手）
const artistCategories = computed(() => {
  const groups = {}

  songs.value.forEach((song) => {
    // 使用 artists 数组（多歌手支持）或 artist 字符串
    const artists = song.artists || [song.artist || 'Unknown']

    artists.forEach((artist) => {
      if (!groups[artist]) {
        groups[artist] = {
          name: artist,
          songs: [],
          cover: ''
        }
      }
      groups[artist].songs.push(song)
      // 使用第一首歌曲的封面
      if (!groups[artist].cover && song.coverUrl) {
        groups[artist].cover = song.coverUrl
      }
    })
  })

  return Object.values(groups)
    .map((g) => ({
      name: g.name,
      count: g.songs.length,
      cover: g.cover,
      songs: g.songs
    }))
    .sort((a, b) => b.count - a.count)
})

// 专辑分类
const albumCategories = computed(() => {
  const groups = {}

  songs.value.forEach((song) => {
    const album = song.album || '未知专辑'
    if (!groups[album]) {
      groups[album] = {
        name: album,
        songs: [],
        cover: ''
      }
    }
    groups[album].songs.push(song)
    // 使用第一首歌曲的封面
    if (!groups[album].cover && song.coverUrl) {
      groups[album].cover = song.coverUrl
    }
  })

  return Object.values(groups)
    .map((g) => ({
      name: g.name,
      count: g.songs.length,
      cover: g.cover,
      songs: g.songs
    }))
    .sort((a, b) => b.count - a.count)
})

// 打开分类详情
function openCategory(type, name) {
  let categorySongs = []

  if (type === 'language') {
    const category = languageCategories.value.find((c) => c.name === name)
    categorySongs = category?.songs || []
  } else if (type === 'artist') {
    const category = artistCategories.value.find((c) => c.name === name)
    categorySongs = category?.songs || []
  } else if (type === 'album') {
    const category = albumCategories.value.find((c) => c.name === name)
    categorySongs = category?.songs || []
  }

  if (categorySongs.length === 0) return

  // 设置播放列表为该分类的所有歌曲
  playerStoreInstance.playList = categorySongs.map((s) => s.folderName)
  playerStoreInstance.playIndex = 0

  // 创建一个临时歌单名称
  const playlistName = `${name} (${type === 'language' ? '语言' : type === 'artist' ? '歌手' : '专辑'})`

  // 将当前分类歌曲作为临时歌单存储
  const tempPlaylist = {
    id: `category-${type}-${name}`,
    name: playlistName,
    songs: categorySongs.map((s) => s.folderName)
  }

  // 存储到全局状态（临时歌单）
  globalStoreInstance.currentPlaylistId = tempPlaylist.id

  // 播放第一首歌
  playerStoreInstance.playSong()
}
</script>

<style scoped>
.category-page {
  flex: 1;
  overflow-y: auto;
  padding: 20px 50px;
  padding-bottom: 100px;
}

.category-section {
  margin-bottom: 40px;
}

.category-title {
  color: white;
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 20px;
  padding-left: 8px;
  border-left: 4px solid #7fffb0;
}

.category-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 24px;
}

.category-card {
  background-color: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  padding: 16px;
  transition:
    background-color 0.3s,
    transform 0.2s;
  cursor: pointer;
}

.category-card:hover {
  background-color: rgba(255, 255, 255, 0.1);
  transform: translateY(-4px);
}

.category-cover {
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

.category-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.placeholder-cover {
  display: flex;
  align-items: center;
  justify-content: center;
}

.category-name {
  color: white;
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 4px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.category-count {
  color: rgba(255, 255, 255, 0.5);
  font-size: 12px;
}

/* 隐藏滚动条 */
.category-page::-webkit-scrollbar {
  width: 0;
}
</style>
