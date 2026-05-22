interface Props {
  error: string
  message: string
}

export default function ErrorBanner({ error, message }: Props) {
  if (error === 'AI_API_KEY_NOT_CONFIGURED') {
    return (
      <div className="w-full max-w-2xl mx-auto rounded-2xl border border-amber-500/30 bg-amber-500/5 p-6">
        <div className="flex items-start gap-3">
          <span className="text-2xl flex-shrink-0">&#9888;</span>
          <div>
            <h3 className="text-amber-400 font-semibold mb-2">未配置 API Key</h3>
            <p className="text-zinc-400 text-sm leading-relaxed mb-3">
              请按以下步骤配置：
            </p>
            <ol className="text-zinc-400 text-sm space-y-1.5 list-decimal list-inside">
              <li>在项目根目录创建 <code className="px-1.5 py-0.5 rounded bg-zinc-700 text-amber-300 text-xs">.env.local</code> 文件</li>
              <li>添加 <code className="px-1.5 py-0.5 rounded bg-zinc-700 text-amber-300 text-xs">AI_API_KEY=你的API密钥</code></li>
              <li>如需自定义 API 地址，添加 <code className="px-1.5 py-0.5 rounded bg-zinc-700 text-amber-300 text-xs">AI_API_BASE=https://api.openai.com/v1</code></li>
              <li>
                支持 OpenAI、DeepSeek 等兼容接口，参考{' '}
                <code className="px-1.5 py-0.5 rounded bg-zinc-700 text-amber-300 text-xs">.env.local.example</code>
              </li>
              <li>重启开发服务器</li>
            </ol>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full max-w-2xl mx-auto rounded-2xl border border-red-500/30 bg-red-500/5 p-6">
      <div className="flex items-start gap-3">
        <span className="text-2xl flex-shrink-0">&#10060;</span>
        <div>
          <h3 className="text-red-400 font-semibold mb-1">生成失败</h3>
          <p className="text-zinc-400 text-sm">{message}</p>
        </div>
      </div>
    </div>
  )
}
