<template>
  <div class="bottom-box-area" @click.stop @mouseover="bottomAreaShow" @mouseleave="bottomAreaHide">
    <div
      class="bottom-box"
      :style="{
        transform: `translateY(${globalStoreInstance.playDetailPageShow && !globalStoreInstance.bottomAreaShow ? 100 : 0}px)`
      }"
    >
      <span class="bottom-left-box">
        <div
          class="song-cover-img"
          :style="{ backgroundImage: `url(${playerStoreInstance.nowPlaySong.coverUrl})` }"
          @click="showPlayDetailPage"
        >
          <div class="playDetailShow-btn">
            <svg
              t="1774066613782"
              class="icon"
              viewBox="0 0 1024 1024"
              version="1.1"
              xmlns="http://www.w3.org/2000/svg"
              p-id="3474"
              width="24"
              height="24"
            >
              <path
                d="M895.4 153.7c0-0.9-0.6-1.8-0.8-2.7s-0.6-2.2-1-3.2a30.7 30.7 0 0 0-1.7-3.1 18.3 18.3 0 0 0-1.3-2.4 30 30 0 0 0-8.9-8.9c-0.7-0.5-1.6-0.9-2.3-1.3l-3.2-2.1a30 30 0 0 0-3.2 0l-3-1.4a33.6 33.6 0 0 0-6.3-0.6H672a32 32 0 0 0 0 64h114.7L553.4 425.4a31.9 31.9 0 0 0 0 45.2 31.9 31.9 0 0 0 45.2 0L832 237.3V352a32 32 0 1 0 64 0V160a33.6 33.6 0 0 0-0.6-6.3zM425.4 553.4L192 786.7V672a32 32 0 1 0-64 0v192a33.6 33.6 0 0 0 0.6 6.3c0 0.9 0.6 1.8 0.8 2.7s0.6 2.2 1 3.2a30.7 30.7 0 0 0 1.7 3.1 18.3 18.3 0 0 0 1.3 2.4 29.1 29.1 0 0 0 8.9 8.9 18.3 18.3 0 0 0 2.4 1.3 30.7 30.7 0 0 0 3.1 1.7l3.2 1 2.7 0.8a33.6 33.6 0 0 0 6.3 0.6h192a32 32 0 0 0 0-64H237.3l233.3-233.4a32 32 0 0 0-45.2-45.2z"
                fill="#ffffff"
                p-id="3475"
              ></path>
            </svg>
          </div>
        </div>
        <div class="song-message-box">
          <span class="song-name">{{ playerStoreInstance.nowPlaySong.name }}</span>
          <span class="song-artist">{{ playerStoreInstance.nowPlaySong.artist }} </span>
        </div>
      </span>
      <span class="bottom-mid-box">
        <span class="action-btns">
          <span class="last-btn" @click="playerStoreInstance.lastSong()">
            <svg
              t="1773989274834"
              class="icon"
              viewBox="0 0 1024 1024"
              version="1.1"
              xmlns="http://www.w3.org/2000/svg"
              p-id="2728"
              width="20"
              height="20"
            >
              <path
                d="M853.333333 123.938133a68.266667 68.266667 0 0 0-36.522666 10.581334L301.8752 460.253867c-14.336 9.079467-24.1664 22.596267-28.7744 37.649066V204.8a68.266667 68.266667 0 1 0-136.533333 0v614.4a68.266667 68.266667 0 1 0 136.533333 0l-0.068267-281.326933a68.334933 68.334933 0 0 0 32.085334 39.697066l514.9696 287.402667A68.266667 68.266667 0 0 0 921.6 805.307733V192.170667a68.266667 68.266667 0 0 0-68.266667-68.266667z"
                fill="#ffffff"
                p-id="2729"
                data-spm-anchor-id="a313x.search_index.0.i0.bac03a818i1W77"
                class="selected"
              ></path>
            </svg>
          </span>
          <span class="play-btn" @click="playerStoreInstance.togglePlay()">
            <svg
              t="1773989385079"
              class="icon"
              viewBox="0 0 1024 1024"
              version="1.1"
              xmlns="http://www.w3.org/2000/svg"
              p-id="3762"
              width="20"
              height="20"
              :style="{
                scale: playerStoreInstance.isPlaying ? 0 : 1,
                opacity: playerStoreInstance.isPlaying ? 0 : 1
              }"
            >
              <path
                d="M906.56 421.44L214.4 44.48A102.08 102.08 0 0 0 64 135.04v753.92a102.08 102.08 0 0 0 150.4 90.56l692.16-376.96a103.36 103.36 0 0 0 0-181.12z"
                fill="#ffffff"
                p-id="3763"
              ></path>
            </svg>
            <svg
              t="1773989622582"
              class="icon"
              viewBox="0 0 1024 1024"
              version="1.1"
              xmlns="http://www.w3.org/2000/svg"
              p-id="4795"
              width="24"
              height="24"
              :style="{
                scale: playerStoreInstance.isPlaying ? 1 : 0,
                opacity: playerStoreInstance.isPlaying ? 1 : 0
              }"
            >
              <path
                d="M288 128C235 128 192 171 192 224v576c0 53 43 96 96 96h64c53 0 96-43 96-96V224c0-53-43-96-96-96H288z m384 0c-53 0-96 43-96 96v576c0 53 43 96 96 96h64c53 0 96-43 96-96V224c0-53-43-96-96-96h-64z"
                p-id="4796"
                fill="#ffffff"
              ></path>
            </svg>
          </span>
          <span class="next-btn" @click="playerStoreInstance.nextSong()">
            <svg
              t="1773989274834"
              class="icon"
              viewBox="0 0 1024 1024"
              version="1.1"
              xmlns="http://www.w3.org/2000/svg"
              p-id="2728"
              width="20"
              height="20"
              style="scale: -1"
            >
              <path
                d="M853.333333 123.938133a68.266667 68.266667 0 0 0-36.522666 10.581334L301.8752 460.253867c-14.336 9.079467-24.1664 22.596267-28.7744 37.649066V204.8a68.266667 68.266667 0 1 0-136.533333 0v614.4a68.266667 68.266667 0 1 0 136.533333 0l-0.068267-281.326933a68.334933 68.334933 0 0 0 32.085334 39.697066l514.9696 287.402667A68.266667 68.266667 0 0 0 921.6 805.307733V192.170667a68.266667 68.266667 0 0 0-68.266667-68.266667z"
                fill="#ffffff"
                p-id="2729"
                data-spm-anchor-id="a313x.search_index.0.i0.bac03a818i1W77"
                class="selected"
              ></path>
            </svg>
          </span>
        </span>
        <span class="scrollBar-box">
          <span class="song-time">{{ formatTime(playerStoreInstance.currentTime) }}</span>
          <div class="song-scrollBar-bg" ref="songProcessRef" @mousedown="startSongProcessDrag">
            <div class="song-scrollBar-filled" :style="{ width: songProcessPercent }"></div>
          </div>
          <span class="song-time">{{ formatTime(playerStoreInstance.audio.duration || 0) }}</span>
        </span>
      </span>
      <span class="bottom-right-box">
        <!-- 桌面歌词切换按钮 -->
        <span
          class="desktop-lyric-icon"
          :class="{ active: globalStoreInstance.desktopLyricShow }"
          @click="globalStoreInstance.toggleDesktopLyric()"
          title="桌面歌词"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="M6 8h.01" />
            <path d="M10 8h.01" />
            <path d="M14 8h.01" />
            <path d="M18 8h.01" />
            <path d="M8 12h.01" />
            <path d="M12 12h.01" />
            <path d="M16 12h.01" />
            <path d="M7 16h10" />
          </svg>
        </span>
        <span class="volume-icon">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="lucide lucide-volume2-icon lucide-volume-2"
          >
            <path
              d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"
            />
            <path d="M16 9a5 5 0 0 1 0 6" />
            <path d="M19.364 18.364a9 9 0 0 0 0-12.728" />
          </svg>
        </span>
        <div class="volume-scrollBar-bg" ref="volumeRef" @mousedown="startVolumeDrag">
          <div class="volume-scrollBar-filled" :style="{ width: volumePercent }"></div>
        </div>
        <span class="playList-icon" @click="togglePlayListBoxShow">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="lucide lucide-list-music-icon lucide-list-music"
          >
            <path d="M16 5H3" />
            <path d="M11 12H3" />
            <path d="M11 19H3" />
            <path d="M21 16V5" />
            <circle cx="18" cy="16" r="3" />
          </svg>
        </span>
      </span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { usePlayerStore } from '../stores/player'
import { useGlobalStore } from '../stores/global'

const playerStoreInstance = usePlayerStore()
const globalStoreInstance = useGlobalStore()

const isVolumeDragging = ref(false)
const volumeRef = ref(null)

const isSongProcessDragging = ref(false)
const songProcessRef = ref(null)
const tempSongProcess = ref(0) // 拖动时的临时进度值

function bottomAreaShow() {
  if (globalStoreInstance.playDetailPageShow) {
    globalStoreInstance.bottomAreaShow = true
  }
}

function bottomAreaHide() {
  if (globalStoreInstance.playDetailPageShow) {
    globalStoreInstance.bottomAreaShow = false
  }
}

// 音量百分比
const volumePercent = computed(() => {
  return `${playerStoreInstance.volume * 100}%`
})

// 歌曲进度百分比
const songProcessPercent = computed(() => {
  // 如果正在拖动，使用临时值；否则使用实际播放进度
  if (isSongProcessDragging.value) {
    return `${tempSongProcess.value * 100}%`
  }

  const percent = playerStoreInstance.currentTime / playerStoreInstance.audio.duration
  return `${Math.max(0, Math.min(1, percent)) * 100}%`
})

function showPlayDetailPage() {
  globalStoreInstance.playDetailPageShow = true
}

// 格式化时间
function formatTime(seconds) {
  if (isNaN(seconds)) return '00:00'
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
}

// 更新音量
function updateVolume(clientX) {
  if (!volumeRef.value) return

  const rect = volumeRef.value.getBoundingClientRect()
  const x = clientX - rect.left
  let percent = x / rect.width

  // 限制在 0-1 之间
  percent = Math.max(0, Math.min(1, percent))

  playerStoreInstance.volume = percent

  // 更新 audio 音量
  if (playerStoreInstance.audio) {
    playerStoreInstance.audio.volume = percent
  }
}

// 更新歌曲进度（只更新临时值）
function updateSongProcess(clientX) {
  if (!songProcessRef.value) return

  const rect = songProcessRef.value.getBoundingClientRect()
  const x = clientX - rect.left
  let percent = x / rect.width

  // 限制在 0-1 之间
  percent = Math.max(0, Math.min(1, percent))

  // 只更新临时值，不更新 audio.currentTime
  tempSongProcess.value = percent
}

// 开始拖动歌曲进度条
function startSongProcessDrag(e) {
  isSongProcessDragging.value = true
  updateSongProcess(e.clientX)
}

// 开始拖动音量条
function startVolumeDrag(e) {
  isVolumeDragging.value = true
  updateVolume(e.clientX)
}

// 拖动中
function onDrag(e) {
  if (isVolumeDragging.value) {
    updateVolume(e.clientX)
  }
  if (isSongProcessDragging.value) {
    updateSongProcess(e.clientX)
  }
}

// 结束拖动
function endDrag() {
  if (isSongProcessDragging.value) {
    // 拖动结束时，才真正更新音频播放时间
    if (playerStoreInstance.audio.duration) {
      playerStoreInstance.audio.currentTime =
        tempSongProcess.value * playerStoreInstance.audio.duration
    }
  }

  isVolumeDragging.value = false
  isSongProcessDragging.value = false
}

// 更新播放时间
function updateTime() {
  playerStoreInstance.currentTime = playerStoreInstance.audio.currentTime
}

function togglePlayListBoxShow() {
  globalStoreInstance.playListBoxShow = !globalStoreInstance.playListBoxShow
}

// 全局事件监听
onMounted(() => {
  window.addEventListener('mousemove', onDrag)
  window.addEventListener('mouseup', endDrag)

  // 监听音频播放进度
  if (playerStoreInstance.audio) {
    playerStoreInstance.audio.addEventListener('timeupdate', updateTime)
    // 初始化音量
    playerStoreInstance.audio.volume = playerStoreInstance.volume || 0.5
  }
})

onUnmounted(() => {
  window.removeEventListener('mousemove', onDrag)
  window.removeEventListener('mouseup', endDrag)

  // 移除音频事件监听
  if (playerStoreInstance.audio) {
    playerStoreInstance.audio.removeEventListener('timeupdate', updateTime)
  }
})
</script>

<style scoped>
.bottom-box-area {
  width: 100%;
  height: 100px;
  display: flex;
  z-index: 100;
  align-items: end;
  position: absolute;
  bottom: 0;
}
.bottom-box {
  transition: 0.2s;
  width: 100%;
  height: 80px;
  display: flex;
  position: relative;
  padding-inline: 15px;
  background-color: rgb(20, 20, 20);
}

.left-tabbar {
  width: 200px;
  height: 100%;
  border-radius: 15px;
}

.right-tabbar {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.playList-box {
  flex: 1;
  border-radius: 15px;
  margin-bottom: 10px;
}
.bottom-left-box {
  padding-top: 15px;
  padding-bottom: 15px;
  display: flex;
  flex: 1;
  min-width: 200px;
  margin-right: 20px;
}

.bottom-mid-box {
  flex: 3;
  display: flex;
}

.scrollBar-box {
  flex: 3;
  display: flex;
  align-items: center;
  padding: 0 15px;
}

.action-btns {
  display: flex;
  align-items: center;
  margin-right: 20px;
}

.play-btn svg {
  transition: 0.2s;
  position: absolute;
}

.play-btn {
  margin-inline: 10px;
}

.action-btns span {
  width: 30px;
  height: 30px;
  transition: 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.action-btns span:hover {
  cursor: pointer;
}

.action-btns span:active {
  scale: 0.8;
}
.time-display {
  display: flex;
  justify-content: space-between;
  color: #fff;
  font-size: 0.75rem;
  margin-bottom: 5px;
}

.song-time {
  color: #fff;
  font-size: 0.8rem;
  min-width: 36px;
  text-align: center;
}

.song-scrollBar-bg {
  width: 100%;
  height: 3px;
  border-radius: 3px;
  background-color: #7b7b7b;
  display: flex;
  position: relative;
  align-items: center;
  cursor: pointer;
  margin-inline: 10px;
}

.song-scrollBar-filled {
  height: 100%;
  border-radius: 5px;
  background-color: #fff;
  position: absolute;
  left: 0;
  top: 0;
  pointer-events: none;
}

.song-scrollBar-holder {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background-color: #fff;
  position: absolute;
  transform: translateX(-50%);
  cursor: pointer;
  pointer-events: auto;
  transition: background-color 0.2s;
}

.song-scrollBar-holder:hover {
  background-color: #e8e8e8;
}

.song-scrollBar-holder:active {
  background-color: #a1a1a1;
}

.bottom-right-box {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: end;
  padding-left: 10px;
}
.volume-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
}

.volume-scrollBar-bg {
  margin-inline: 10px;
  width: 100%;
  height: 3px;
  border-radius: 3px;
  background-color: #7b7b7b;
  display: flex;
  position: relative;
  align-items: center;
  cursor: pointer;
  max-width: 150px;
}

.volume-scrollBar-filled {
  height: 100%;
  border-radius: 5px;
  background-color: #fff;
  position: absolute;
  left: 0;
  top: 0;
  pointer-events: none;
}

.volumn-scrollBar-holder {
  width: 15px;
  height: 15px;
  border-radius: 15px;
  background-color: #fff;
  position: absolute;
  transform: translateX(-50%);
  cursor: pointer;
  pointer-events: auto;
}

.volumn-scrollBar-holder:hover {
  background-color: #e8e8e8;
}

.volumn-scrollBar-holder:active {
  background-color: #a1a1a1;
}

.song-cover-img {
  min-width: 80px;
  width: 80px;
  height: 80px;
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
  border-radius: 64px;
  margin-right: 20px;
  display: flex;
  overflow: hidden;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  transform: translateY(-32px);
  z-index: 10;
}

.song-cover-img::after {
  content: '';
  position: absolute;
  width: 20px;
  height: 20px;
  background-color: rgb(20, 20, 20);
  border-radius: 20px;
  pointer-events: none;
}

.playDetailShow-btn {
  transition: 0.3s;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.song-cover-img:hover .playDetailShow-btn {
  cursor: pointer;
  background-color: rgba(0, 0, 0, 0.3);
}

.song-cover-img:hover svg {
  opacity: 0.5;
}

.playDetailShow-btn svg {
  transition: 0.3s;
  width: 70%;
  height: 70%;
  stroke: #fff;
  opacity: 0;
}

.song-message-box {
  color: #fff;
  font-weight: 600;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  justify-content: center;
}

.song-name {
  width: 100%; /* 继承父元素宽度 */
  font-size: 0.9rem;
  margin-bottom: 5px;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.song-artist {
  font-size: 0.7rem;
  opacity: 0.5;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.playList-icon {
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  margin-inline: 15px;
  transition: 0.2s;
}

.playList-icon:hover {
  cursor: pointer;
}

.playList-icon:active {
  scale: 0.8;
}

.desktop-lyric-icon {
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  margin-right: 10px;
  transition: 0.2s;
  opacity: 0.6;
}

.desktop-lyric-icon:hover {
  cursor: pointer;
  opacity: 1;
}

.desktop-lyric-icon:active {
  scale: 0.8;
}

.desktop-lyric-icon.active {
  opacity: 1;
  color: #4ade80;
}
</style>
