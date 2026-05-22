export default function LoadingState() {
  return (
    <div className="w-full max-w-6xl mx-auto">
      <h2 className="text-lg font-semibold text-white mb-4">
        正在生成...
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            className="rounded-2xl border border-zinc-700/50 bg-zinc-800/40 p-5 animate-pulse"
          >
            <div className="flex justify-between mb-3">
              <div className="h-5 w-16 rounded-full bg-zinc-700/50" />
              <div className="h-5 w-20 rounded-full bg-zinc-700/50" />
            </div>
            <div className="space-y-2 mb-4">
              <div className="h-4 rounded bg-zinc-700/50 w-full" />
              <div className="h-4 rounded bg-zinc-700/50 w-3/4" />
            </div>
            <div className="h-3 rounded bg-zinc-700/50 w-2/3 mb-3" />
            <div className="flex gap-2">
              <div className="h-7 w-14 rounded-lg bg-zinc-700/50" />
              <div className="h-7 w-14 rounded-lg bg-zinc-700/50" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
