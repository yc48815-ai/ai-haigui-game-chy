import type { ReactElement } from 'react'
import { useParams } from 'react-router-dom'

export function GamePlayPage(): ReactElement {
  const params = useParams<{ id: string }>()

  return (
    <section className="flex h-[70vh] flex-col rounded-lg border border-slate-800 bg-slate-900/70 shadow-lg shadow-slate-950/60">
      <header className="border-b border-slate-800 px-4 py-3">
        <p className="text-xs uppercase tracking-wide text-slate-500">汤面故事</p>
        <h2 className="text-base font-semibold text-amber-300">示例故事 #{params.id}</h2>
        <p className="mt-1 text-xs text-slate-400">
          这是 AI 海龟汤的故事简介占位符，后续会接入真实题库和 AI 主持人。
        </p>
      </header>

      <div className="flex-1 overflow-hidden">
        <div className="flex h-full flex-col">
          <div className="flex-1 space-y-2 overflow-y-auto bg-gradient-to-b from-slate-950/60 to-slate-900/40 px-4 py-3 text-sm">
            <div className="flex justify-start">
              <div className="max-w-[80%] rounded-lg bg-slate-800 px-3 py-2 text-xs text-slate-100 shadow-md">
                你可以向我提问「是 / 否 / 无关」类问题，一步步还原故事真相。
              </div>
            </div>
            <div className="flex justify-end">
              <div className="max-w-[80%] rounded-lg bg-amber-500/20 px-3 py-2 text-xs text-amber-100 shadow-md">
                （聊天记录占位符，后续接入真实聊天逻辑）
              </div>
            </div>
          </div>

          <form className="border-t border-slate-800 bg-slate-950/70 px-4 py-3">
            <div className="flex items-center gap-2">
              <input
                disabled
                className="h-9 flex-1 rounded-lg border border-slate-700 bg-slate-900/80 px-3 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-amber-400/80"
                placeholder="输入你的问题（后续接入 AI 聊天逻辑）"
              />
              <button
                type="button"
                className="h-9 rounded-lg bg-amber-500 px-3 text-xs font-medium text-slate-950 shadow-lg shadow-amber-900/50 disabled:cursor-not-allowed disabled:bg-slate-600"
                disabled
              >
                发送
              </button>
              <button
                type="button"
                className="h-9 rounded-lg border border-amber-400/60 bg-slate-900/70 px-3 text-xs font-medium text-amber-300 shadow-md"
              >
                查看汤底
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

