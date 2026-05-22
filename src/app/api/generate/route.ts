import { NextRequest } from 'next/server'
import { buildSystemPrompt, buildUserPrompt } from '@/lib/prompts'

const API_KEY = process.env.AI_API_KEY
const API_BASE = process.env.AI_API_BASE || 'https://api.openai.com/v1'
const AI_MODEL = process.env.AI_MODEL || 'gpt-4o'

export async function POST(request: NextRequest) {
  if (!API_KEY) {
    return Response.json(
      {
        error: 'AI_API_KEY_NOT_CONFIGURED',
        message: '请在 .env.local 中配置 AI_API_KEY，然后重启开发服务器。',
      },
      { status: 401 }
    )
  }

  let body
  try {
    body = await request.json()
  } catch {
    return Response.json(
      { error: 'INVALID_JSON', message: '请求格式错误' },
      { status: 400 }
    )
  }

  const { topic, platform, contentType } = body
  if (!topic || !platform || !contentType) {
    return Response.json(
      { error: 'MISSING_FIELDS', message: '缺少必填字段: topic, platform, contentType' },
      { status: 400 }
    )
  }

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 60000)

  try {
    const response = await fetch(`${API_BASE}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        model: AI_MODEL,
        messages: [
          { role: 'system', content: buildSystemPrompt() },
          { role: 'user', content: buildUserPrompt(topic, platform, contentType) },
        ],
        temperature: 0.9,
        max_tokens: 3000,
      }),
      signal: controller.signal,
    })

    clearTimeout(timeout)

    if (!response.ok) {
      const errText = await response.text().catch(() => '')
      return Response.json(
        {
          error: 'AI_API_ERROR',
          message: `AI 接口返回错误 (${response.status}): ${errText.slice(0, 200)}`,
        },
        { status: 502 }
      )
    }

    const data = await response.json()
    const content = data.choices?.[0]?.message?.content

    if (!content) {
      return Response.json(
        { error: 'EMPTY_RESPONSE', message: 'AI 返回了空内容，请重试' },
        { status: 502 }
      )
    }

    const parsed = JSON.parse(content)
    const hooks = parsed.hooks

    if (!Array.isArray(hooks) || hooks.length === 0) {
      return Response.json(
        { error: 'INVALID_RESPONSE', message: 'AI 返回格式异常，请重试' },
        { status: 502 }
      )
    }

    const validated = hooks.map((h: Record<string, unknown>, i: number) => ({
      id: String(i),
      hookText: String(h.hookText || ''),
      styleTag: String(h.styleTag || ''),
      clickScore: Number(h.clickScore) || 5,
      reason: String(h.reason || ''),
    }))

    return Response.json({ hooks: validated })
  } catch (err: unknown) {
    clearTimeout(timeout)

    if (err instanceof DOMException && err.name === 'AbortError') {
      return Response.json(
        { error: 'TIMEOUT', message: '生成超时，请重试' },
        { status: 504 }
      )
    }

    const msg = err instanceof Error ? err.message : String(err)
    if (msg.includes('JSON')) {
      return Response.json(
        { error: 'PARSE_ERROR', message: 'AI 返回内容解析失败，请重试' },
        { status: 502 }
      )
    }

    return Response.json(
      { error: 'UNKNOWN', message: `未知错误: ${msg}` },
      { status: 500 }
    )
  }
}
