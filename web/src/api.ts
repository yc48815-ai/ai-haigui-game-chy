import type { TStory } from './stories'

// 开发时用相对路径，由 Vite 代理到后端；生产环境用环境变量
const AI_API_URL =
  (import.meta.env.VITE_AI_API_URL as string | undefined) || '/api/chat'

export async function askAI(question: string, story: TStory): Promise<string> {
  if (!AI_API_URL) {
    throw new Error('AI 配置未完成：请在环境变量中设置 VITE_AI_API_URL。')
  }

  try {
    const response = await fetch(AI_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ question, story }),
    })

    if (!response.ok) {
      const text = await response.text().catch(() => '')
      throw new Error(`AI 接口请求失败：${response.status} ${response.statusText} ${text}`)
    }

    const data = (await response.json()) as { ok: boolean; answer?: string; message?: string }

    if (!data.ok || !data.answer) {
      throw new Error(data.message || 'AI 返回结果不符合预期，请稍后再试。')
    }

    return data.answer
  } catch (error) {
    console.error('调用 AI 失败', error)
    throw new Error('调用 AI 失败，请检查网络或稍后再试。')
  }
}

