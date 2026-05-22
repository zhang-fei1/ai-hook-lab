export type Platform = 'xiaohongshu' | 'douyin' | 'bilibili'

export type ContentType = 'video' | 'image-text' | 'product-ad' | 'tutorial' | 'opinion'

export const PLATFORM_LABELS: Record<Platform, string> = {
  xiaohongshu: '小红书',
  douyin: '抖音',
  bilibili: 'B站',
}

export const CONTENT_TYPE_LABELS: Record<ContentType, string> = {
  video: '视频',
  'image-text': '图文',
  'product-ad': '产品广告',
  tutorial: '教程',
  opinion: '观点帖',
}

export const PLATFORM_OPTIONS = Object.entries(PLATFORM_LABELS).map(([value, label]) => ({
  value: value as Platform,
  label,
}))

export const CONTENT_TYPE_OPTIONS = Object.entries(CONTENT_TYPE_LABELS).map(
  ([value, label]) => ({
    value: value as ContentType,
    label,
  })
)

export interface HookResult {
  id: string
  hookText: string
  styleTag: string
  clickScore: number
  reason: string
}

export interface GenerateRequest {
  topic: string
  platform: Platform
  contentType: ContentType
}

export interface GenerateResponse {
  hooks?: HookResult[]
  error?: string
  message?: string
}

export interface HistoryItem {
  id: string
  topic: string
  platform: Platform
  contentType: ContentType
  hooks: HookResult[]
  createdAt: number
}

export interface FavoriteHook {
  hook: HookResult
  topic: string
  createdAt: number
}
