import { contextBridge, ipcRenderer } from 'electron'
import { electronAPI } from '@electron-toolkit/preload'

// Custom APIs for renderer
const api = {
  // 切换桌面歌词窗口显示/隐藏
  toggleLyricWindow: (show) => ipcRenderer.invoke('toggle-lyric-window', show),
  // 同步歌词数据
  syncLyric: (data) => ipcRenderer.send('sync-lyric', data),
  // 监听歌词更新，返回清理函数
  onLyricUpdate: (callback) => {
    const handler = (_, data) => callback(data)
    ipcRenderer.on('lyric-updated', handler)
    // 返回清理函数
    return () => ipcRenderer.removeListener('lyric-updated', handler)
  },
  // 请求当前歌词（桌面歌词窗口打开时调用）
  requestCurrentLyric: () => ipcRenderer.send('request-current-lyric'),
  // 监听歌词请求（主窗口使用）
  onLyricRequest: (callback) => {
    const handler = () => callback()
    ipcRenderer.on('request-current-lyric', handler)
    return () => ipcRenderer.removeListener('request-current-lyric', handler)
  },
  // 获取歌曲列表（自动扫描 musics 文件夹）
  getSongs: () => ipcRenderer.invoke('get-songs')
}

// Use `contextBridge` APIs to expose Electron APIs to
// renderer only if context isolation is enabled, otherwise
// just add to the DOM global.
if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('electron', electronAPI)
    contextBridge.exposeInMainWorld('api', api)
  } catch (error) {
    console.error(error)
  }
} else {
  window.electron = electronAPI
  window.api = api
}
