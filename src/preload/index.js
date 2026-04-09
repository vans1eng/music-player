import { contextBridge, ipcRenderer } from 'electron'
import { electronAPI } from '@electron-toolkit/preload'

// Custom APIs for renderer
const api = {
  // 切换桌面歌词窗口显示/隐藏
  toggleLyricWindow: (show) => ipcRenderer.invoke('toggle-lyric-window', show),
  // 同步歌词数据
  syncLyric: (data) => ipcRenderer.send('sync-lyric', data),
  // 监听歌词更新
  onLyricUpdate: (callback) => {
    ipcRenderer.on('lyric-updated', (_, data) => callback(data))
  }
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
