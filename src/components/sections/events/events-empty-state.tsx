import { Sparkles } from "lucide-react"
import { useDictionary } from "@/components/providers/locale-provider"

export function EventsEmptyState({ onReset }: { onReset: () => void }) {
  const dict = useDictionary()
  return (
    <div className="mx-auto max-w-xl rounded-card border border-border-soft bg-surface/40 p-10 text-center">
      <Sparkles className="mx-auto h-10 w-10 text-accent" />
      <h3 className="mt-4 text-2xl font-black uppercase">{dict.eventsUi.emptyTitle}</h3>
      <p className="mt-2 text-white/60">{dict.eventsUi.emptyText}</p>
      <button
        type="button"
        onClick={onReset}
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent hover:bg-accent-hover text-black font-semibold px-5 py-2.5 uppercase tracking-wider text-sm transition"
      >
        {dict.eventsUi.allEvents}
      </button>
    </div>
  )
}
