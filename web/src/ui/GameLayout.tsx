import type { PropsWithChildren, ReactElement } from 'react'
import { Link } from 'react-router-dom'

export function GameLayout({ children }: PropsWithChildren): ReactElement {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      <div className="mx-auto flex min-h-screen w-full max-w-5xl flex-col px-3 py-4 sm:px-4 sm:py-6">
        <header className="mb-6 flex items-center justify-between rounded-lg border border-slate-800 bg-slate-950/60 px-4 py-3 shadow-lg shadow-slate-950/40">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 shadow-inner shadow-slate-950/70">
              <span className="text-lg font-semibold text-amber-400">汤</span>
            </div>
            <div>
              <h1 className="text-lg font-semibold text-amber-400">AI 海龟汤</h1>
              <p className="text-xs text-slate-400">和 AI 一起玩推理游戏</p>
            </div>
          </Link>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="mt-6 text-center text-xs text-slate-500">
          <span>深蓝背景（bg-slate-900） · 金色点缀（text-amber-400）</span>
        </footer>
      </div>
    </div>
  )
}

