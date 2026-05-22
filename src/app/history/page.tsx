'use client'

import { useState, useEffect } from 'react'
import { getHistory, getFavorites, deleteHistory, deleteFavorite } from '@/lib/storage'
import { HistoryItem, FavoriteHook } from '@/lib/types'
import Link from 'next/link'

type Tab = 'history' | 'favorites'

export default function HistoryPage() {
  const [tab, setTab] = useState<Tab>('history')
  const [history, setHistory] = useState<HistoryItem[]>([])
  const [favorites, setFavorites] = useState<FavoriteHook[]>([])
  const [copiedId, setCopiedId] = useState<string | null>(null)

  useEffect(() => {
    setHistory(getHistory())
    setFavorites(getFavorites())
  }, [])

  const handleCopy = async (text: string, id: string) => {
    await navigator.clipboard.writeText(text)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  const handleDeleteHistory = (id: string) => {
    deleteHistory(id)
    setHistory(getHistory())
  }

  const handleDeleteFavorite = (hookId: string) => {
    deleteFavorite(hookId)
    setFavorites(getFavorites())
  }

  const formatDate = (ts: number) => {
    const d = new Date(ts)
    return `${d.getMonth() + 1}/${d.getDate()} ${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`
  }

  const platformLabel: Record<string, string> = {
    xiaohongshu: '小红书',
    douyin: '抖音',
    bilibili: 'B站',
  }

  const contentTypeLabel: Record<string, string> = {
    video: '视频',
    'image-text': '图文',
    'product-ad': '产品广告',
    tutorial: '教程',
    opinion: '观点帖',
  }

  return (
    <div className="flex-1 px-4 py-8 md:py-12 max-w-4xl mx-auto w-full space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">历史记录</h1>
          <p className="text-zinc-500 text-sm mt-1">保存在本地浏览器的生成历史和收藏</p>
        </div>
        <Link
          href="/"
          className="px-4 py-2 rounded-lg text-sm font-medium bg-zinc-800 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-700 transition-all"
        >
          返回首页
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-zinc-800/50 rounded-xl p-1 w-fit">
        <button
          onClick={() => setTab('history')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${
            tab === 'history'
              ? 'bg-zinc-700 text-white'
              : 'text-zinc-400 hover:text-zinc-200'
          }`}
        >
          生成历史 ({history.length})
        </button>
        <button
          onClick={() => setTab('favorites')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${
            tab === 'favorites'
              ? 'bg-zinc-700 text-white'
              : 'text-zinc-400 hover:text-zinc-200'
          }`}
        >
          我的收藏 ({favorites.length})
        </button>
      </div>

      {/* History Tab */}
      {tab === 'history' && (
        <div className="space-y-4">
          {history.length === 0 ? (
            <div className="text-center py-16 text-zinc-500">
              <p className="text-4xl mb-3">&#128203;</p>
              <p>暂无生成历史</p>
              <Link href="/" className="text-violet-400 hover:text-violet-300 text-sm mt-2 inline-block">
                去生成第一个Hook
              </Link>
            </div>
          ) : (
            history.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-zinc-700/50 bg-zinc-800/40 overflow-hidden"
              >
                <div className="flex items-center justify-between px-5 py-3 border-b border-zinc-700/30">
                  <div className="flex items-center gap-3">
                    <span className="text-white font-medium text-sm">{item.topic}</span>
                    <span className="text-zinc-500 text-xs">
                      {platformLabel[item.platform]} · {contentTypeLabel[item.contentType]}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-zinc-600 text-xs">{formatDate(item.createdAt)}</span>
                    <button
                      onClick={() => handleDeleteHistory(item.id)}
                      className="text-zinc-600 hover:text-red-400 text-xs transition-colors cursor-pointer"
                    >
                      删除
                    </button>
                  </div>
                </div>
                <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-3">
                  {item.hooks.map((hook) => (
                    <div
                      key={hook.id}
                      className="flex items-start justify-between gap-3 p-3 rounded-xl bg-zinc-800/50 hover:bg-zinc-700/30 transition-colors group"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs px-1.5 py-0.5 rounded-full bg-violet-500/10 text-violet-400">
                            {hook.styleTag}
                          </span>
                          <span className="text-xs text-zinc-600">
                            点击欲 {hook.clickScore}/10
                          </span>
                        </div>
                        <p className="text-white text-sm leading-relaxed">{hook.hookText}</p>
                      </div>
                      <button
                        onClick={() => handleCopy(hook.hookText, hook.id)}
                        className="flex-shrink-0 px-2 py-1 rounded text-xs text-zinc-600 hover:text-zinc-300 hover:bg-zinc-600/50 transition-all cursor-pointer opacity-0 group-hover:opacity-100"
                      >
                        {copiedId === hook.id ? '已复制' : '复制'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Favorites Tab */}
      {tab === 'favorites' && (
        <div className="space-y-3">
          {favorites.length === 0 ? (
            <div className="text-center py-16 text-zinc-500">
              <p className="text-4xl mb-3">&#11088;</p>
              <p>暂无收藏</p>
              <Link href="/" className="text-violet-400 hover:text-violet-300 text-sm mt-2 inline-block">
                去生成和收藏Hook
              </Link>
            </div>
          ) : (
            favorites.map((fav) => (
              <div
                key={fav.hook.id}
                className="flex items-start justify-between gap-4 p-4 rounded-2xl border border-zinc-700/50 bg-zinc-800/40 hover:bg-zinc-800/60 transition-colors group"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-xs px-1.5 py-0.5 rounded-full bg-violet-500/10 text-violet-400">
                      {fav.hook.styleTag}
                    </span>
                    <span className="text-xs text-amber-400 font-medium">
                      点击欲 {fav.hook.clickScore}/10
                    </span>
                    <span className="text-zinc-600 text-xs">
                      来源: {fav.topic} · {formatDate(fav.createdAt)}
                    </span>
                  </div>
                  <p className="text-white text-sm leading-relaxed mb-1">{fav.hook.hookText}</p>
                  <p className="text-zinc-500 text-xs">{fav.hook.reason}</p>
                </div>
                <div className="flex items-center gap-1 flex-shrink-0">
                  <button
                    onClick={() => handleCopy(fav.hook.hookText, fav.hook.id)}
                    className="px-2.5 py-1 rounded-lg text-xs text-zinc-500 hover:text-zinc-200 hover:bg-zinc-600/50 transition-all cursor-pointer opacity-0 group-hover:opacity-100"
                  >
                    {copiedId === fav.hook.id ? '已复制' : '复制'}
                  </button>
                  <button
                    onClick={() => handleDeleteFavorite(fav.hook.id)}
                    className="px-2.5 py-1 rounded-lg text-xs text-zinc-600 hover:text-red-400 transition-colors cursor-pointer opacity-0 group-hover:opacity-100"
                  >
                    取消收藏
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  )
}
