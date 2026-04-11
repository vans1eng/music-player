import { app, shell, BrowserWindow, ipcMain, screen } from 'electron'
import { join } from 'path'
import { electronApp, optimizer, is } from '@electron-toolkit/utils'
import icon from '../../resources/icon.png?asset'
import fs from 'fs'

let lyricWindow = null

// 初始化日志重定向（在 app ready 后调用）
function initLogging() {
  if (is.dev) return
  
  try {
    const exePath = app.getPath('exe')
    let appDir
    if (process.platform === 'darwin') {
      // 日志也放在 Desktop，与 musics 文件夹同级
      appDir = join(exePath, '..', '..', '..', '..')
    } else {
      appDir = join(exePath, '..')
    }
    const logPath = join(appDir, 'app-log.txt')
    const logStream = fs.createWriteStream(logPath, { flags: 'a' })
    
    const originalLog = console.log
    const originalError = console.error
    const originalWarn = console.warn
    
    console.log = (...args) => {
      const message = `[${new Date().toISOString()}] [LOG] ${args.join(' ')}\n`
      logStream.write(message)
      originalLog.apply(console, args)
    }
    
    console.error = (...args) => {
      const message = `[${new Date().toISOString()}] [ERROR] ${args.join(' ')}\n`
      logStream.write(message)
      originalError.apply(console, args)
    }
    
    console.warn = (...args) => {
      const message = `[${new Date().toISOString()}] [WARN] ${args.join(' ')}\n`
      logStream.write(message)
      originalWarn.apply(console, args)
    }
    
    console.log('Logging initialized to:', logPath)
  } catch (err) {
    console.error('Failed to initialize logging:', err)
  }
}

// 扫描 musics 文件夹，自动分配 id
async function scanMusicFolders() {
  const songs = []
  let id = 0

  // 根据环境确定 musics 文件夹路径
  let musicsPath
  
  // 使用 process.env.NODE_ENV 判断环境更可靠
  const isDev = process.env.NODE_ENV === 'development' || !app.isPackaged
  
  if (isDev) {
    musicsPath = join(__dirname, '../../src/renderer/src/assets/musics')
    console.log('Development mode - using dev path')
  } else {
    // 生产环境：读取应用程序同目录下的 musics 文件夹
    const exePath = app.getPath('exe')
    console.log('Executable path:', exePath)
    console.log('Platform:', process.platform)
    
    // macOS: exe 在 xxx.app/Contents/MacOS/，需要回到 .app 同级目录
    // Windows: exe 在安装目录，直接取 dirname
    let appDir
    if (process.platform === 'darwin') {
      // macOS: xxx.app/Contents/MacOS/xxx -> xxx.app/Contents -> xxx.app -> xxx.app 父目录(Desktop)
      appDir = join(exePath, '..', '..', '..', '..')
    } else {
      // Windows/Linux: 直接取 exe 所在目录
      appDir = join(exePath, '..')
    }
    musicsPath = join(appDir, 'musics')
    console.log('Production mode - appDir:', appDir)
  }

  console.log('Scanning music folder:', musicsPath)

  // 检查 musics 文件夹是否存在
  if (!fs.existsSync(musicsPath)) {
    console.warn('Musics folder does not exist:', musicsPath)
    console.warn('Please create a "musics" folder next to the application')
    return songs
  }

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

          // 读取歌词文件内容
          const lyricPath = join(folderPath, `lyric.lrc`)
          let lyrics = []
          if (fs.existsSync(lyricPath)) {
            const lyricContent = fs.readFileSync(lyricPath, 'utf-8')
            lyrics = parseLyrics(lyricContent, detailData.lyricType || false, detailData.isBilingual || false)
          }

          // 解析歌手（支持多歌手，用 / 分隔）
          const artistStr = detailData.artist || 'Unknown'
          const artists = artistStr.split('/').map(a => a.trim()).filter(Boolean)

          // 构建歌曲对象，自动分配 id
          // 使用 file:// 协议让渲染进程可以访问这些文件
          const song = {
            id: id++, // 自动分配递增 id
            folderName: folder,
            name: detailData.name || folder,
            artist: artistStr,        // 原始歌手字符串
            artists: artists,         // 歌手数组（支持多歌手）
            album: detailData.album || '',
            language: detailData.language || '其他',  // 语言分类
            offset: detailData.offset || 0,
            duration: detailData.duration || 0,
            lyricType: detailData.lyricType || false,
            isBilingual: detailData.isBilingual || false,
            coverUrl: `file://${join(folderPath, `cover.${detailData.coverForm || 'jpg'}`)}`,
            songUrl: `file://${join(folderPath, 'song.mp3')}`,
            lyrics: lyrics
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

// 解析歌词内容
function parseLyrics(content, type, isBilingual = false) {
  const lyricList = []
  
  if (!content) return lyricList

  if (isBilingual) {
    // 双语歌词：一行原文，一行翻译
    const lines = content.split('\n').filter((v) => v && v.includes('['))
    for (let i = 0; i < lines.length; i += 2) {
      const original = parseLyricLine(lines[i])
      if (!original) continue

      const result = {
        time: original.time,
        lyric: original.lyric
      }

      // 检查下一行是否是翻译（时间戳接近）
      if (i + 1 < lines.length) {
        const translation = parseLyricLine(lines[i + 1])
        if (translation) {
          result.translation = translation.lyric
        }
      }

      lyricList.push(result)
    }
  } else if (!type) {
    // 普通歌词
    content.split('\n').forEach(function (v) {
      const parsed = parseLyricLine(v)
      if (parsed) {
        lyricList.push(parsed)
      }
    })
  } else {
    // 逐字歌词
    content.split('\n').forEach(function (v) {
      if (v === '') {
        return
      }
      const parts = extractAllParts(v)
      lyricList.push(parts)
    })
  }

  return lyricList
}

// 解析单行歌词
function parseLyricLine(line) {
  if (!line || !line.includes('[')) return null

  const parts = line.split('[')
  if (parts.length < 2) return null
  const timePart = parts[1].split(']')
  if (timePart.length < 2) return null
  const time = timePart[0]
  const lyric = timePart[1]
  const timeSplit = time.split(':')
  if (timeSplit.length < 2) return null
  const min = Number(timeSplit[0])
  const sec = min * 60 + Number(timeSplit[1])

  return { time: sec, lyric: lyric }
}

// 提取逐字歌词的所有部分
function extractAllParts(text) {
  const regex = /\[(.*?)\]|([^\[\]]+)/g
  const parts = []
  let match

  while ((match = regex.exec(text)) !== null) {
    if (match[1]) {
      // 括号内的内容（时间戳）
      const min = Number(match[1].split(':')[0])
      const sec = min * 60 + Number(match[1].split(':')[1])
      parts.push({ type: 'time', content: sec })
    } else if (match[2]) {
      // 括号间的文字
      parts.push({ type: 'text', content: match[2] })
    }
  }

  return parts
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
  // 初始化日志（必须在 app ready 后）
  initLogging()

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
