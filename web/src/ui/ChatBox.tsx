import type { FormEvent, KeyboardEvent, ReactElement } from 'react'
import { useEffect, useRef, useState } from 'react'
import { askAI } from '../api'
import type { TStory } from '../stories'
import { Message, type TMessage } from './Message'

type TChatBoxProps = {
  story: TStory
  disabled?: boolean
}

export function ChatBox({ story, disabled = false }: TChatBoxProps): ReactElement {
  const [messages, setMessages] = useState<TMessage[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const scrollRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault()
    if (isLoading || disabled) return
    const trimmed = input.trim()
    if (!trimmed) return

    const newMessage: TMessage = { role: 'user', content: trimmed }
    const loadingMessage: TMessage = { role: 'assistant', content: '思考中...' }

    setMessages((prev) => [...prev, newMessage, loadingMessage])
    setInput('')
    setError(null)
    setIsLoading(true)

    void (async () => {
      try {
        const answer = await askAI(trimmed, story)
        setMessages((prev) => {
          if (prev.length === 0) return prev
          const next = [...prev]
          const lastIndex = next.length - 1
          next[lastIndex] = { ...next[lastIndex], content: answer }
          return next
        })
      } catch (error) {
        console.error(error)
        const isInvalidAnswer =
          error instanceof Error &&
          error.message.includes('AI 回答不符合要求')

        setMessages((prev) => {
          if (prev.length === 0) return prev
          const next = [...prev]
          const lastIndex = next.length - 1
          next[lastIndex] = {
            ...next[lastIndex],
            content: isInvalidAnswer
              ? '这个问题没法用「是 / 否 / 无关」来回答，请换一种问法再试～'
              : 'AI 出错了，请稍后再试。',
          }
          return next
        })
        setError('AI 出现了一点小问题，可以稍后再试一次。')
      } finally {
        setIsLoading(false)
      }
    })()
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>): void => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      // 模拟表单提交
      const fakeFormEvent = {
        preventDefault() {},
        currentTarget: event.currentTarget.form!,
        target: event.currentTarget.form!,
      } as unknown as FormEvent<HTMLFormElement>
      handleSubmit(fakeFormEvent)
    }
  }

  return (
    <section className="flex h-[60vh] flex-col rounded-lg border border-slate-800 bg-slate-900/70 shadow-lg shadow-slate-950/60">
      {/* 消息列表 */}
      <div
        ref={scrollRef}
        className="flex-1 space-y-3 overflow-y-auto bg-gradient-to-b from-slate-950/70 to-slate-900/40 px-3 py-3 text-sm sm:px-4"
      >
        {messages.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center gap-2 text-center text-xs text-slate-400">
            <div className="h-10 w-10 rounded-full border border-dashed border-slate-700/80 bg-slate-900/60 shadow-inner shadow-slate-950/60" />
            <p>还没有任何提问。</p>
            <p className="text-[11px] text-slate-500">
              尝试问：「主角是成年人吗？」「和时间有关吗？」这类可以用「是 / 否 / 无关」回答的问题。
            </p>
          </div>
        ) : (
          messages.map((message, index) => <Message key={index} message={message} />)
        )}
      </div>

      {/* 输入框 */}
      <form
        onSubmit={handleSubmit}
        className="border-t border-slate-800 bg-slate-950/80 px-3 py-3 sm:px-4"
      >
        {!!error && (
          <div className="mb-2 flex items-center gap-2 rounded-md border border-rose-500/60 bg-rose-500/10 px-3 py-1.5 text-[11px] text-rose-100 shadow-sm shadow-rose-900/40">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
            <span>{error}</span>
          </div>
        )}
        <div className="flex items-end gap-2">
          <textarea
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={handleKeyDown}
            rows={1}
            disabled={disabled}
            className="max-h-28 min-h-[2.25rem] flex-1 resize-none rounded-lg border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-amber-400/80 disabled:cursor-not-allowed disabled:border-slate-700/60 disabled:bg-slate-900/40"
            placeholder={
              disabled
                ? '本局已结束，不能继续提问。'
                : '输入你的问题，回车发送（Shift+Enter 换行）'
            }
          />
          <button
            type="submit"
            className="inline-flex h-9 items-center justify-center rounded-lg bg-amber-500 px-3 text-xs font-semibold text-slate-950 shadow-lg shadow-amber-900/50 disabled:cursor-not-allowed disabled:bg-slate-600"
            disabled={!input.trim() || isLoading || disabled}
          >
            {isLoading ? (
              <span className="flex items-center gap-1">
                <span className="h-3 w-3 animate-spin rounded-full border border-slate-900 border-t-transparent" />
                思考中...
              </span>
            ) : (
              '发送'
            )}
          </button>
        </div>
      </form>
    </section>
  )
}

