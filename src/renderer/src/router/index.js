import { createRouter, createWebHashHistory } from 'vue-router'
import AllSongPage from '../pages/Home/pages/AllsongPage.vue'
import PlaylistPage from '../pages/Home/pages/PlaylistPage.vue'

const routes = [
  {
    path: '/home',
    redirect: '/home/all'
  },
  {
    path: '/home/all',
    name: 'AllSongs',
    component: AllSongPage
  },
  {
    path: '/home/playlist',
    name: 'Playlist',
    component: PlaylistPage
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
