<template>
  <div
    v-if="!playerStoreInstance.nowPlaySong.lyricType"
    class="lyric-words-false"
    :style="{
      transform: `translateY(${nowPos}px)`,
      fontSize: props.index - playerStoreInstance.lyricIndex === 0 ? '2rem' : '1.8rem',
      opacity: props.index - playerStoreInstance.lyricIndex < 0 ? 0 : 0.1
    }"
    @click="jumpToLyric(props.index)"
  >
    {{ playerStoreInstance.nowPlaySong.lyrics[props.index].lyric }}
  </div>
  <div
    v-else
    class="lyric-words-true"
    :style="{
      transform: `translateY(${nowPos}px)`,
      fontSize: props.index - playerStoreInstance.lyricIndex === 0 ? '2rem' : '1.8rem',
      opacity: props.index - playerStoreInstance.lyricIndex < 0 ? 0 : 0.1,
      background: `linear-gradient(90deg,#fff 0%,#fff ${
        ((playerStoreInstance.currentTime - lyricWords[0].startTime) /
          (lyricWords[lyricWords.length - 1].endTime - lyricWords[0].startTime)) *
        100
      }%,rgba(255, 255, 255, 0.3) ${
        ((playerStoreInstance.currentTime - lyricWords[0].startTime) /
          (lyricWords[lyricWords.length - 1].endTime - lyricWords[0].startTime)) *
        100
      }%,rgba(255, 255, 255, 0.3) 100%
  )`
    }"
  >
    <span
      v-for="(lyricWord, wordIndex) in lyricWords"
      :key="wordIndex"
      class="lyric-word"
      :style="{
        transform: `translateY(-${playerStoreInstance.currentTime >= lyricWord.startTime ? 0.3 : 0}rem)`,
        transition: `${Math.max(0.05, Math.min(lyricWord.duration, 1.0))}s`
      }"
    >
      {{ lyricWord.lyricWord }}
    </span>
  </div>
</template>

<script setup>
import { computed, defineProps, onMounted, ref } from 'vue'
import { usePlayerStore } from '../stores/player'

const playerStoreInstance = usePlayerStore()

const props = defineProps({
  index: Number
})

const nowPos = computed(() => {
  if (props.index === 0) console.log((props.index - playerStoreInstance.lyricIndex) * 80)
  return (props.index - playerStoreInstance.lyricIndex) * 80
})

const lyricArray = computed(() => {
  if (playerStoreInstance.nowPlaySong.lyrics.length === 0) {
    return []
  }
  return playerStoreInstance.nowPlaySong.lyrics[props.index]
})

const lyricWords = computed(() => {
  let lyricWordArray = []
  if (playerStoreInstance.nowPlaySong.lyrics.length === 0) {
    return lyricWordArray
  }
  if (playerStoreInstance.nowPlaySong.lyricType) {
    for (var i = 0; i < lyricArray.value.length; i++) {
      if (lyricArray.value[i].type === 'time') continue
      else {
        lyricWordArray.push({
          startTime: lyricArray.value[i - 1].content,
          endTime: lyricArray.value[i + 1].content,
          duration: lyricArray.value[i + 1].content - lyricArray.value[i - 1].content,
          lyricWord: lyricArray.value[i].contentÇ
        })
      }
    }
  }
  return lyricWordArray
})

function jumpToLyric(index) {
  playerStoreInstance.audio.currentTime = playerStoreInstance.nowPlaySong.lyrics[index].time
  playerStoreInstance.lyricIndex = index
}
</script>

<style scoped>
.lyric-words-true,
.lyric-words-false {
  position: absolute;
  transition:
    opacity 0.3s,
    font-size 0.1s,
    transform 0.3s;
  background: 0.1s;
  font-weight: 600;
  color: #fff;
  background-clip: text;
  -webkit-background-clip: text;
  display: flex;
  align-items: center;
}
</style>
