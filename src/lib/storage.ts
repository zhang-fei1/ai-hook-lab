import { HistoryItem, FavoriteHook, HookResult } from './types'

const HISTORY_KEY = 'ai-hook-lab-history'
const FAVORITES_KEY = 'ai-hook-lab-favorites'
const MAX_HISTORY = 50

function read<T>(key: string): T[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function write<T>(key: string, data: T[]) {
  if (typeof window === 'undefined') return
  localStorage.setItem(key, JSON.stringify(data))
}

export function getHistory(): HistoryItem[] {
  return read<HistoryItem>(HISTORY_KEY)
}

export function saveHistory(item: HistoryItem) {
  const history = getHistory()
  history.unshift(item)
  if (history.length > MAX_HISTORY) {
    history.length = MAX_HISTORY
  }
  write(HISTORY_KEY, history)
}

export function deleteHistory(id: string) {
  const history = getHistory().filter((h) => h.id !== id)
  write(HISTORY_KEY, history)
}

export function getFavorites(): FavoriteHook[] {
  return read<FavoriteHook>(FAVORITES_KEY)
}

export function saveFavorite(hook: HookResult, topic: string) {
  const favorites = getFavorites()
  const exists = favorites.find((f) => f.hook.id === hook.id)
  if (exists) return
  favorites.unshift({ hook, topic, createdAt: Date.now() })
  write(FAVORITES_KEY, favorites)
}

export function deleteFavorite(hookId: string) {
  const favorites = getFavorites().filter((f) => f.hook.id !== hookId)
  write(FAVORITES_KEY, favorites)
}

export function isFavorite(hookId: string): boolean {
  return getFavorites().some((f) => f.hook.id === hookId)
}
