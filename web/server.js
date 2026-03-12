/**
 * 从 web 目录也能启动后端：node server.js
 * 会加载项目根目录的 server 并启动
 */
const path = require('path')
process.chdir(path.join(__dirname, '..'))
require('../server/index.js')
