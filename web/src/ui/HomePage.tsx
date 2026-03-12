import type { ReactElement } from 'react'
import { stories } from '../stories'
import { GameCard } from './GameCard'

export function HomePage(): ReactElement {
  return (
    <section className="space-y-6">
      <div className="rounded-lg border border-slate-800 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 px-5 py-4 shadow-lg shadow-slate-950/60">
        <p className="text-xs uppercase tracking-[0.18em] text-amber-300/80">mystery</p>
        <h2 className="mt-1 text-2xl font-semibold text-amber-400">AI海龟汤</h2>
        <p className="mt-2 text-sm text-slate-200">
          这里是属于夜猫子和推理爱好者的深夜汤馆。
          选择一个故事，向 AI 主持人提问「是 / 否 / 无关」，一步步揭开汤底的真相。
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-sm font-medium text-slate-200">游戏大厅</h3>
        <p className="text-xs text-slate-400">从这些故事开始你的第一碗海龟汤。</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {stories.map((story) => (
          <GameCard key={story.id} story={story} />
        ))}
      </div>
    </section>
  )
}

