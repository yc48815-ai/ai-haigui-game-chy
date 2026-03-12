import type { ReactElement } from 'react'
import { Link, useParams } from 'react-router-dom'
import { stories } from '../stories'

export function GameResultPage(): ReactElement {
  const params = useParams<{ id: string }>()
  const story =
    stories.find((item) => item.id === params.id) ?? stories[0]

  return (
    <section className="space-y-5">
      {/* 汤底揭晓卡片：标题 + 汤底，带一点“仪式感”动画 */}
      <div className="relative overflow-hidden rounded-lg border border-amber-500/60 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 px-5 py-5 shadow-lg shadow-amber-900/50">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(251,191,36,0.18),_transparent_55%)]" />
        <div className="relative space-y-3">
          <p className="text-xs uppercase tracking-[0.18em] text-amber-300/80">
            汤底揭晓
          </p>
          <h2 className="text-2xl font-semibold text-amber-400">
            {story.title}
          </h2>
          <div className="mt-2 rounded-lg border border-amber-400/50 bg-slate-950/60 px-4 py-3 text-sm leading-relaxed text-amber-50 shadow-inner shadow-amber-900/40 transition-transform duration-500 ease-out">
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-amber-300/80">
              STORY REVEAL
            </p>
            <p className="whitespace-pre-line text-[13px] leading-relaxed">
              {story.bottom}
            </p>
          </div>
        </div>
      </div>

      {/* 推理过程（目前占位） */}
      <div className="rounded-lg border border-slate-800 bg-slate-900/70 px-5 py-4 shadow-lg shadow-slate-950/60">
        <h3 className="text-sm font-medium text-slate-100">你的推理过程</h3>
        <p className="mt-1 text-xs text-slate-400">
          后续可以在这里展示你与 AI 的完整对话记录，帮助你回顾每一步推理。
        </p>
      </div>

      {/* 操作按钮 */}
      <div className="flex gap-3">
        <Link
          to="/"
          className="inline-flex flex-1 items-center justify-center rounded-lg border border-slate-700 bg-slate-900/80 px-4 py-2 text-xs font-medium text-slate-100 shadow-md hover:border-amber-400/70 hover:text-amber-200"
        >
          返回大厅
        </Link>
        <Link
          to={`/game/${story.id}`}
          className="inline-flex flex-1 items-center justify-center rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 shadow-lg shadow-amber-900/50 hover:bg-amber-400"
        >
          再来一局
        </Link>
      </div>
    </section>
  )
}

