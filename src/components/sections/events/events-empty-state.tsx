import { Sparkles } from "lucide-react"

export function EventsEmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="mx-auto max-w-xl rounded-card border border-border-soft bg-surface/40 p-10 text-center">
      <Sparkles className="mx-auto h-10 w-10 text-accent" />
      <h3 className="mt-4 text-2xl font-black uppercase">Пока пусто</h3>
      <p className="mt-2 text-white/60">
        В этой категории мероприятий нет. Загляните позже — календарь обновляется каждую
        неделю.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent hover:bg-accent-hover text-black font-semibold px-5 py-2.5 uppercase tracking-wider text-sm transition"
      >
        Все события
      </button>
    </div>
  )
}
