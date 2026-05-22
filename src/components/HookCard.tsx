'use client'

import { HookResult } from '@/lib/types'
import { useState, useEffect } from 'react'
import { isFavorite, saveFavorite, deleteFavorite } from '@/lib/storage'

interface Props {
  hook: HookResult
  topic: string
  index: number
}

const SCORE_COLORS: Record<number, string> = {
  1: 'text-red-400',
  2: 'text-red-400',
  3: 'text-orange-400',
  4: 'text-orange-400',
  5: 'text-amber-400',
  6: 'text-amber-400',
  7: 'text-lime-400',
  8: 'text-lime-400',
  9: 'text-emerald-400',
  10: 'text-emerald-400',
}

const SCORE_BG: Record<number, string> = {
  1: 'bg-red-500/10',
  2: 'bg-red-500/10',
  3: 'bg-orange-500/10',
  4: 'bg-orange-500/10',
  5: 'bg-amber-500/10',
  6: 'bg-amber-500/10',
  7: 'bg-lime-500/10',
  8: 'bg-lime-500/10',
  9: 'bg-emerald-500/10',
  10: 'bg-emerald-500/10',
}

export default function HookCard({ hook, topic, index }: Props) {
  const [copied, setCopied] = useState(false)
  const [faved, setFaved] = useState(false)

  useEffect(() => {
    setFaved(isFavorite(hook.id))
  }, [hook.id])

  const handleCopy = async () => {
    await navigator.clipboard.writeText(hook.hookText)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleFavorite = () => {
    if (faved) {
      deleteFavorite(hook.id)
      setFaved(false)
    } else {
      saveFavorite(hook, topic)
      setFaved(true)
    }
  }

  return (
    <div className="group relative rounded-2xl border border-zinc-700/50 bg-zinc-800/40 p-5 hover:border-zinc-600/50 hover:bg-zinc-800/60 transition-all">
      {/* Top row: style tag + score */}
      <div className="flex items-center justify-between mb-3">
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-violet-500/10 text-violet-400 border border-violet-500/20">
          {hook.styleTag}
        </span>
        <span
          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${SCORE_COLORS[hook.clickScore] || 'text-zinc-400'} ${SCORE_BG[hook.clickScore] || 'bg-zinc-500/10'}`}
        >
          点击欲 {hook.clickScore}/10
        </span>
      </div>

      {/* Hook text */}
      <p className="text-white text-base leading-relaxed mb-3 min-h-[48px]">
        {hook.hookText}
      </p>

      {/* Reason */}
      <p className="text-zinc-500 text-xs leading-relaxed mb-3">
        {hook.reason}
      </p>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium
            bg-zinc-700/50 text-zinc-400 hover:bg-zinc-600 hover:text-zinc-200
            transition-all cursor-pointer"
        >
          {copied ? (
            <>
              <CheckIcon />
              已复制
            </>
          ) : (
            <>
              <CopyIcon />
              复制
            </>
          )}
        </button>
        <button
          onClick={handleFavorite}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
            faved
              ? 'bg-amber-500/10 text-amber-400 hover:bg-amber-500/20'
              : 'bg-zinc-700/50 text-zinc-400 hover:bg-zinc-600 hover:text-zinc-200'
          }`}
        >
          {faved ? <StarFilledIcon /> : <StarIcon />}
          {faved ? '已收藏' : '收藏'}
        </button>
      </div>
    </div>
  )
}

function CopyIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}

function StarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  )
}

function StarFilledIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  )
}
