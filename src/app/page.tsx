'use client'

import { useState, useCallback } from 'react'
import InputForm from '@/components/InputForm'
import HookGrid from '@/components/HookGrid'
import ErrorBanner from '@/components/ErrorBanner'
import LoadingState from '@/components/LoadingState'
import { HookResult, Platform, ContentType, GenerateResponse } from '@/lib/types'
import { saveHistory } from '@/lib/storage'

export default function HomePage() {
  const [hooks, setHooks] = useState<HookResult[] | null>(null)
  const [currentTopic, setCurrentTopic] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<{ error: string; message: string } | null>(null)

  const handleGenerate = useCallback(
    async (topic: string, platform: Platform, contentType: ContentType) => {
      setIsLoading(true)
      setError(null)
      setHooks(null)
      setCurrentTopic(topic)

      try {
        const res = await fetch('/api/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ topic, platform, contentType }),
        })
        const data: GenerateResponse = await res.json()

        if (!res.ok || data.error) {
          setError({ error: data.error || 'UNKNOWN', message: data.message || '未知错误' })
          return
        }

        if (data.hooks) {
          setHooks(data.hooks)
          saveHistory({
            id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
            topic,
            platform,
            contentType,
            hooks: data.hooks,
            createdAt: Date.now(),
          })
        }
      } catch {
        setError({ error: 'NETWORK_ERROR', message: '网络请求失败，请检查网络连接' })
      } finally {
        setIsLoading(false)
      }
    },
    []
  )

  return (
    <div className="flex-1 px-4 py-8 md:py-12 space-y-8">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl md:text-4xl font-bold text-white">
          AI Hook Lab
        </h1>
        <p className="text-zinc-500 text-sm md:text-base">
          输入主题，一键生成10个爆款开头Hook
        </p>
      </div>

      {/* Input Form */}
      <InputForm onGenerate={handleGenerate} isLoading={isLoading} />

      {/* Error */}
      {error && <ErrorBanner error={error.error} message={error.message} />}

      {/* Loading */}
      {isLoading && <LoadingState />}

      {/* Results */}
      {hooks && !isLoading && <HookGrid hooks={hooks} topic={currentTopic} />}
    </div>
  )
}
