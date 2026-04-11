export default class Song {
  /**
   * 构造函数
   * @param {Object} options - 初始化参数
   * @param {Number} options.id - id
   * @param {string} options.folderName - 文件夹名称（唯一标识）
   * @param {string} options.name - 歌曲名
   * @param {string} options.artist - 作者
   * @param {string} options.album - 专辑
   * @param {Number} options.duration - 长度
   * @param {string} options.coverUrl - 封面url
   * @param {string} options.coverForm - 封面格式
   * @param {string} options.songUrl - 歌曲url
   * @param {Array} options.lyrics - 歌词
   * @param {Number} options.offset - offset
   * @param {Boolean} options.lyricType - 歌词类型（true=逐字，false=逐行）
   * @param {Boolean} options.isBilingual - 是否是双语歌词
   */
  constructor(options = {}) {
    this.id = options.id || 0
    this.folderName = options.folderName || ''
    this.name = options.name || ''
    this.artist = options.artist || ''
    this.album = options.album || ''
    this.duration = options.duration || 0
    this.coverUrl = options.coverUrl || ''
    this.coverForm = options.coverForm || 'jpg'
    this.songUrl = options.songUrl || ''
    this.lyrics = options.lyrics || []
    this.offset = options.offset || 0
    this.lyricType = options.lyricType || false
    this.isBilingual = options.isBilingual || false
  }
}
