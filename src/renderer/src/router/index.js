import { createRouter, createWebHashHistory } from 'vue-router'
import AllSongPage from '../pages/Home/pages/AllsongPage.vue'
import PlaylistPage from '../pages/Home/pages/PlaylistPage.vue'
import PlaylistDetailPage from '../pages/Home/pages/PlaylistDetailPage.vue'
import CategoryPage from '../pages/Home/pages/CategoryPage.vue'

const routes = [
  {
    path: '/',
    redirect: '/home/all'
  },
  {
    path: '/home/all',
    name: 'AllSongs',
    component: AllSongPage
  },
  {
    path: '/home/category',
    name: 'Category',
    component: CategoryPage
  },
  {
    path: '/home/playlist',
    name: 'Playlist',
    component: PlaylistPage
  },
  {
    path: '/home/playlist/:id',
    name: 'PlaylistDetail',
    component: PlaylistDetailPage
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
