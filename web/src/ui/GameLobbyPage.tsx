import type { ReactElement } from 'react'
import { stories } from '../stories'
import { GameCard } from './GameCard'

export function GameLobbyPage(): ReactElement {
  return (
    <section className="space-y-4">
      <div>
        <h2 className="mb-1 text-xl font-semibold text-amber-400">游戏大厅</h2>
        <p className="text-sm text-slate-400">选择一个故事，开始与你的 AI 主持人对话。</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {stories.map((story) => (
          <GameCard key={story.id} story={story} />
        ))}
      </div>
    </section>
  )
}

