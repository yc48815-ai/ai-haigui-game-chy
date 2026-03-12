import type { ReactElement } from 'react'

export type TMessageRole = 'user' | 'assistant'

export type TMessage = {
  role: TMessageRole
  content: string
}

type TMessageProps = {
  message: TMessage
}

export function Message({ message }: TMessageProps): ReactElement {
  const isUser = message.role === 'user'

  return (
    <div
      className={`flex items-start gap-2 ${
        isUser ? 'flex-row-reverse' : 'flex-row'
      } animate-[fadeIn_0.2s_ease-out]`}
    >
      {/* 头像 / 图标 */}
      <div
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold shadow-md ${
          isUser
            ? 'bg-amber-500 text-slate-950 shadow-amber-900/50'
            : 'bg-slate-800 text-amber-300 shadow-slate-950/70'
        }`}
      >
        {isUser ? '你' : 'AI'}
      </div>

      {/* 气泡 */}
      <div
        className={`max-w-[80%] rounded-lg px-3 py-2 text-xs leading-relaxed shadow-md transition-transform duration-150 ${
          isUser
            ? 'border border-amber-400/60 bg-amber-500/15 text-amber-100 shadow-amber-900/40 hover:-translate-y-0.5'
            : 'border border-slate-700 bg-slate-800/90 text-slate-100 shadow-slate-950/60 hover:-translate-y-0.5'
        }`}
      >
        {message.content}
      </div>
    </div>
  )
}

