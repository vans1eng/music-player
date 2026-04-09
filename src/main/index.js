import { app, shell, BrowserWindow, ipcMain, screen } from 'electron'
import { join } from 'path'
import { electronApp, optimizer, is } from '@electron-toolkit/utils'
import icon from '../../resources/icon.png?asset'
import fs from 'fs'

let lyricWindow = null

// 扫描 musics 文件夹，自动分配 id
async function scanMusicFolders() {
  const songs = []
  let id = 0

  // 根据环境确定 musics 文件夹路径
  const musicsPath = is.dev
    ? join(__dirname, '../../src/renderer/src/assets/musics')
    : join(process.resourcesPath, 'musics')

  console.log('Scanning music folder:', musicsPath)

  try {
    // 读取 musics 文件夹下的所有子文件夹
    const folders = fs.readdirSync(musicsPath, { withFileTypes: true })
      .filter(dirent => dirent.isDirectory())
      .map(dirent => dirent.name)
      .sort() // 按文件夹名排序

    console.log('Found folders:', folders)

    for (const folder of folders) {
      const folderPath = join(musicsPath, folder)
      const detailPath = join(folderPath, 'detail.json')

      // 检查 detail.json 是否存在
      if (fs.existsSync(detailPath)) {
        try {
          const detailData = JSON.parse(fs.readFileSync(detailPath, 'utf-8'))

          // 构建歌曲对象，自动分配 id
          const song = {
            id: id++, // 自动分配递增 id
            name: detailData.name || folder,
            artist: detailData.artist || 'Unknown',
            album: detailData.album || '',
            offset: detailData.offset || 0,
            duration: detailData.duration || 0,
            lyricType: detailData.lyricType || false,
            coverUrl: `musics/${folder}/cover.${detailData.coverForm || 'jpg'}`,
            songUrl: `musics/${folder}/song.mp3`,
            lyricUrl: `musics/${folder}/lyric.lrc`
          }

          songs.push(song)
          console.log(`Loaded song: ${song.name} (id: ${song.id})`)
        } catch (err) {
          console.error(`Error reading detail.json in ${folder}:`, err)
        }
      } else {
        console.warn(`No detail.json found in ${folder}`)
      }
    }
  } catch (err) {
    console.error('Error scanning music folders:', err)
  }

  console.log(`Total songs loaded: ${songs.length}`)
  return songs
}

function createWindow() {
  // Create the browser window.
  const mainWindow = new BrowserWindow({
    width: 1050,
    height: 650,
    minWidth: 1050,
    minHeight: 650,
    show: false,
    autoHideMenuBar: true,
    titleBarStyle: 'hidden',
    ...(process.platform === 'linux' ? { icon } : {}),
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false
    }
  })

  mainWindow.on('ready-to-show', () => {
    mainWindow.show()
  })

  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })

  // HMR for renderer base on electron-vite cli.
  // Load the remote URL for development or the local html file for production.
  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }

  return mainWindow
}

// 创建桌面歌词窗口
function createLyricWindow() {
  if (lyricWindow && !lyricWindow.isDestroyed()) {
    lyricWindow.show()
    return lyricWindow
  }

  // 获取屏幕尺寸，计算居中位置
  const { width: screenWidth, height: screenHeight } = screen.getPrimaryDisplay().workAreaSize
  const windowWidth = 800
  const windowHeight = 80

  lyricWindow = new BrowserWindow({
    width: screenWidth,
    height: windowHeight,
    x: 0,
    y: 0,
    show: false,
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    skipTaskbar: true,
    resizable: false,
    hasShadow: false,
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false
    }
  })

  lyricWindow.on('ready-to-show', () => {
    lyricWindow.show()
    // 设置点击穿透：true 表示忽略鼠标事件，{ forward: true } 会转发事件到后面的窗口
    lyricWindow.setIgnoreMouseEvents(true, { forward: true })
  })

  lyricWindow.on('closed', () => {
    lyricWindow = null
  })

  // 加载歌词窗口页面
  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    lyricWindow.loadURL(`${process.env['ELECTRON_RENDERER_URL']}/lyric.html`)
  } else {
    lyricWindow.loadFile(join(__dirname, '../renderer/lyric.html'))
  }

  return lyricWindow
}

// 关闭桌面歌词窗口
function closeLyricWindow() {
  if (lyricWindow && !lyricWindow.isDestroyed()) {
    lyricWindow.hide()
  }
}

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.whenReady().then(() => {
  // Set app user model id for windows
  electronApp.setAppUserModelId('com.electron')

  // Default open or close DevTools by F12 in development
  // and ignore CommandOrControl + R in production.
  // see https://github.com/alex8088/electron-toolkit/tree/master/packages/utils
  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })

  // IPC test
  ipcMain.on('ping', () => console.log('pong'))

  // 扫描歌曲并存储
  let songsCache = []

  // 创建主窗口
  const mainWindow = createWindow()

  // 处理获取歌曲列表请求
  ipcMain.handle('get-songs', async () => {
    if (songsCache.length === 0) {
      songsCache = await scanMusicFolders()
    }
    return songsCache
  })

  // 处理桌面歌词窗口开关
  ipcMain.handle('toggle-lyric-window', (_, show) => {
    if (show) {
      createLyricWindow()
    } else {
      closeLyricWindow()
    }
    return true
  })

  // 同步歌词数据到桌面歌词窗口
  ipcMain.on('sync-lyric', (_, data) => {
    if (lyricWindow && !lyricWindow.isDestroyed()) {
      lyricWindow.webContents.send('lyric-updated', data)
    }
  })

  // 桌面歌词窗口请求当前歌词，转发给主窗口
  ipcMain.on('request-current-lyric', () => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.webContents.send('request-current-lyric')
    }
  })

  // 主窗口关闭时也关闭歌词窗口
  mainWindow.on('closed', () => {
    closeLyricWindow()
  })

  app.on('activate', function () {
    // On macOS it's common to re-create a window in the app when the
    // dock icon is clicked and there are no other windows open.
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and require them here.
