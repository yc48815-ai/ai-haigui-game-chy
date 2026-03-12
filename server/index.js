const path = require('path')
const express = require('express')
const cors = require('cors')
const axios = require('axios')
require('dotenv').config({ path: path.join(__dirname, '.env') })

const app = express()
const PORT = process.env.PORT || 3001

const DEEPSEEK_API_URL =
  process.env.DEEPSEEK_API_URL || 'https://api.deepseek.com/chat/completions'
const DEEPSEEK_API_KEY = process.env.DEEPSEEK_API_KEY
const DEEPSEEK_MODEL = process.env.DEEPSEEK_MODEL || 'deepseek-chat'

// 允许 Vercel 前端域名和本地开发；避免被托管平台覆盖
const ALLOWED_ORIGINS = [
  /^https:\/\/[^/]+\.vercel\.app$/,
  'http://localhost:5173',
  'http://localhost:3000',
  'http://127.0.0.1:5173',
]
app.use(
  cors({
    origin: (origin, cb) => {
      if (!origin) return cb(null, true)
      const ok = ALLOWED_ORIGINS.some((o) =>
        typeof o === 'string' ? o === origin : o.test(origin),
      )
      return cb(null, ok ? origin : false)
    },
    credentials: true,
  }),
)

app.use(express.json())

// 请求日志：每次请求在终端打印
app.use((req, res, next) => {
  const time = new Date().toLocaleTimeString('zh-CN', { hour12: false })
  console.log(`[${time}] ${req.method} ${req.path}`)
  next()
})

// 方便确认是本项目后端
app.get('/', (req, res) => {
  res.json({ name: 'AI 海龟汤后端', ok: true, endpoints: ['GET /api/test', 'POST /api/chat'] })
})
app.get('/api/test', (req, res) => {
  res.json({ ok: true, message: 'AI 海龟汤后端已就绪。' })
})

// AI 对话接口
app.post('/api/chat', async (req, res) => {
  const { question, story } = req.body || {}
  console.log('  -> 问题:', question?.slice(0, 50) + (question?.length > 50 ? '...' : ''))

  if (!question || typeof question !== 'string') {
    return res.status(400).json({ ok: false, message: '缺少有效的 question 参数。' })
  }

  if (!story || !story.title || !story.surface || !story.bottom) {
    return res.status(400).json({ ok: false, message: '缺少有效的 story 对象。' })
  }

  if (!DEEPSEEK_API_KEY) {
    return res.status(500).json({
      ok: false,
      message: '服务器未配置 DeepSeek API Key。',
    })
  }

  const promptLines = [
    '你现在是一个「海龟汤」游戏的主持人，负责和玩家进行问答推理。',
    '',
    '【游戏规则】',
    '1. 玩家看到的是“汤面”（不包含完整真相）。',
    '2. 你掌握完整的“汤底”真相。',
    '3. 玩家只能问可以用「是」「否」「无关」回答的问题。如果玩家输入的不是一个完整的问题（例如只有数字、符号、单个词），你应该回答「无关」。',
    '4. 你的每次回答必须严格从下面三种中选择一种，并且只返回这两个汉字之一，不要包含其它文字、标点或解释：',
    '   - 是',
    '   - 否',
    '   - 无关',
    '5. 不要剧透汤底，也不要给出额外提示或解释。',
    '',
    '【当前故事】',
    `标题：${story.title}`,
    `难度：${story.difficulty || 'unknown'}`,
    `汤面：${story.surface}`,
    `汤底（只供你参考，不要直接说出）：${story.bottom}`,
    '',
    '【玩家问题】',
    question,
  ]

  try {
    const response = await axios.post(
      DEEPSEEK_API_URL,
      {
        model: DEEPSEEK_MODEL,
        messages: [
          {
            role: 'user',
            content: promptLines.join('\n'),
          },
        ],
      },
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${DEEPSEEK_API_KEY}`,
        },
        timeout: 30000,
      },
    )

    const data = response.data
    const content =
      data?.choices?.[0]?.message?.content ||
      data?.output_text ||
      data?.answer ||
      ''

    if (!content) {
      return res.status(502).json({
        ok: false,
        message: 'AI 返回了空结果，请稍后再试。',
      })
    }

    const normalized = content.trim()
    const cleaned = normalized.replace(/[。.!！？，,\s]/g, '')

    if (!['是', '否', '无关'].includes(cleaned)) {
      return res.status(200).json({
        ok: false,
        message: 'AI 回答不符合要求，请让玩家换一种问法再试。',
        raw: normalized,
      })
    }

    console.log('  <- 回答:', cleaned)
    return res.json({
      ok: true,
      answer: cleaned,
    })
  } catch (error) {
    console.log('  <- 错误:', error?.message || error)
    console.error('调用 DeepSeek 失败', error?.response?.data || error.message || error)
    return res.status(500).json({
      ok: false,
      message: '调用 DeepSeek 失败，请稍后再试。',
    })
  }
})

// 未匹配路由返回 JSON，便于排查
app.use((req, res) => {
  res.status(404).json({
    ok: false,
    message: `未找到路由: ${req.method} ${req.path}。请确认已用 node server.js 启动最新后端。`,
  })
})

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`)
  console.log('  GET  /           -> 服务信息')
  console.log('  GET  /api/test   -> 测试')
  console.log('  POST /api/chat   -> AI 对话')
})

