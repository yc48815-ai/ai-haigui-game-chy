import type { ReactElement } from 'react'
import { Link } from 'react-router-dom'
import type { TStory } from '../stories'

type TGameCardProps = {
  story: TStory
}

const DIFFICULTY_LABEL: Record<TStory['difficulty'], string> = {
  easy: '简单',
  medium: '普通',
  hard: '困难',
}

const DIFFICULTY_COLOR: Record<TStory['difficulty'], string> = {
  easy: 'bg-emerald-500/20 text-emerald-300',
  medium: 'bg-amber-500/20 text-amber-300',
  hard: 'bg-rose-500/20 text-rose-300',
}

export function GameCard({ story }: TGameCardProps): ReactElement {
  return (
    <Link
      to={`/game/${story.id}`}
      className="group flex flex-col justify-between rounded-lg border border-slate-800 bg-slate-900/70 p-4 shadow-lg shadow-slate-950/50 transition hover:-translate-y-0.5 hover:border-amber-400/70 hover:shadow-amber-900/40"
    >
      <div>
        <div className="mb-2 flex items-center justify-between gap-2">
          <h3 className="text-base font-semibold text-slate-100 group-hover:text-amber-300">
            {story.title}
          </h3>
          <span
            className={`rounded-full px-2 py-0.5 text-xs font-medium ${DIFFICULTY_COLOR[story.difficulty]}`}
          >
            {DIFFICULTY_LABEL[story.difficulty]}
          </span>
        </div>
        <p className="line-clamp-2 text-xs text-slate-400">{story.surface}</p>
      </div>
      <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
        <span>点击开始游戏</span>
        <span className="text-amber-400 transition group-hover:translate-x-0.5">→</span>
      </div>
    </Link>
  )
}

