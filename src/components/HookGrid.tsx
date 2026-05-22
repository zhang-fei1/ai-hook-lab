import { HookResult } from '@/lib/types'
import HookCard from './HookCard'

interface Props {
  hooks: HookResult[]
  topic: string
}

export default function HookGrid({ hooks, topic }: Props) {
  return (
    <div className="w-full max-w-6xl mx-auto">
      <h2 className="text-lg font-semibold text-white mb-4">
        生成结果
        <span className="text-zinc-500 text-sm font-normal ml-2">
          共 {hooks.length} 个 Hook
        </span>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {hooks.map((hook, i) => (
          <HookCard key={hook.id} hook={hook} topic={topic} index={i} />
        ))}
      </div>
    </div>
  )
}
