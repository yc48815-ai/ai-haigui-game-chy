import type { ReactElement } from 'react'
import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { stories } from '../stories'
import { ChatBox } from './ChatBox'

export function GamePage(): ReactElement {
  const params = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [status, setStatus] = useState<'playing' | 'ended'>('playing')

  const story = useMemo(
    () => stories.find((item) => item.id === params.id),
    [params.id],
  )

  if (!story) {
    return (
      <section className="flex h-[60vh] flex-col items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-300 shadow-lg shadow-slate-950/60">
        <p className="text-sm">未找到对应的故事，可能链接已失效。</p>
        <button
          type="button"
          onClick={() => navigate('/')}
          className="mt-4 rounded-lg border border-amber-400/70 bg-slate-900/80 px-4 py-1.5 text-xs font-medium text-amber-300 shadow-md hover:bg-slate-800"
        >
          返回游戏大厅
        </button>
      </section>
    )
  }

  const handleEndGame = (): void => {
    setStatus('ended')
    navigate('/')
  }

  const handleViewResult = (): void => {
    setStatus('ended')
    navigate(`/result/${story.id}`)
  }

  return (
    <section className="space-y-4">
      {/* 顶部：标题 + 汤面 */}
      <header className="rounded-lg border border-slate-800 bg-slate-950/70 px-5 py-4 shadow-lg shadow-slate-950/60">
        <p className="text-xs uppercase tracking-[0.18em] text-amber-300/80">
          story #{story.id}
        </p>
        <h2 className="mt-1 text-xl font-semibold text-amber-400">{story.title}</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-100">{story.surface}</p>
        <p className="mt-2 inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/80 px-3 py-1 text-[11px] text-slate-300">
          <span
            className={`inline-block h-2 w-2 rounded-full ${
              status === 'playing' ? 'bg-emerald-400' : 'bg-slate-500'
            }`}
          />
          <span>当前状态：{status === 'playing' ? '进行中' : '已结束'}</span>
        </p>
      </header>

      {/* 中间：聊天区域 */}
      <ChatBox story={story} disabled={status === 'ended'} />

      {/* 底部：操作按钮 */}
      <footer className="flex justify-end gap-3">
        <button
          type="button"
          onClick={handleEndGame}
          className="rounded-lg border border-slate-700 bg-slate-900/80 px-4 py-2 text-xs font-medium text-slate-100 shadow-md hover:border-amber-400/70 hover:text-amber-200"
        >
          结束游戏
        </button>
        <button
          type="button"
          onClick={handleViewResult}
          className="rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 shadow-lg shadow-amber-900/50 hover:bg-amber-400"
        >
          查看汤底
        </button>
      </footer>
    </section>
  )
}

