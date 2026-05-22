'use client'

import { useState } from 'react'
import { Platform, ContentType, PLATFORM_OPTIONS, CONTENT_TYPE_OPTIONS } from '@/lib/types'

interface Props {
  onGenerate: (topic: string, platform: Platform, contentType: ContentType) => void
  isLoading: boolean
}

export default function InputForm({ onGenerate, isLoading }: Props) {
  const [topic, setTopic] = useState('')
  const [platform, setPlatform] = useState<Platform>('xiaohongshu')
  const [contentType, setContentType] = useState<ContentType>('product-ad')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!topic.trim() || isLoading) return
    onGenerate(topic.trim(), platform, contentType)
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto space-y-6">
      {/* Topic Input */}
      <div>
        <label
          htmlFor="topic"
          className="block text-sm font-medium text-zinc-300 mb-2"
        >
          输入主题
        </label>
        <input
          id="topic"
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="例如：夏天防晒霜推荐、Python入门教程、如何做时间管理..."
          className="w-full rounded-xl border border-zinc-700 bg-zinc-800/50 px-4 py-3 text-white placeholder-zinc-500 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20 transition-all"
          disabled={isLoading}
        />
      </div>

      {/* Platform Select */}
      <div>
        <label className="block text-sm font-medium text-zinc-300 mb-2">
          选择平台
        </label>
        <div className="flex gap-2 flex-wrap">
          {PLATFORM_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setPlatform(opt.value)}
              disabled={isLoading}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                platform === opt.value
                  ? 'bg-violet-600 text-white shadow-lg shadow-violet-600/25'
                  : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-zinc-200'
              } ${isLoading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content Type Select */}
      <div>
        <label className="block text-sm font-medium text-zinc-300 mb-2">
          内容类型
        </label>
        <div className="flex gap-2 flex-wrap">
          {CONTENT_TYPE_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setContentType(opt.value)}
              disabled={isLoading}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                contentType === opt.value
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/25'
                  : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-zinc-200'
              } ${isLoading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isLoading || !topic.trim()}
        className="w-full py-3.5 rounded-xl font-semibold text-base transition-all
          bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white
          hover:from-violet-500 hover:to-fuchsia-500
          shadow-lg shadow-violet-600/20 hover:shadow-xl hover:shadow-violet-600/30
          disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none
          cursor-pointer"
      >
        {isLoading ? '正在生成...' : '生成 10 个 Hook'}
      </button>
    </form>
  )
}
