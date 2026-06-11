import type { StatusTimelineEvent } from "@/lib/types";
import { parseDate } from "@/lib/data";
import { StatusBadge } from "./StatusBadge";

export function Timeline({ events }: { events: StatusTimelineEvent[] }) {
  return (
    <section className="card p-5">
      <div className="mb-5">
        <h2 className="text-lg font-black text-ink">Order timeline</h2>
        <p className="mt-1 text-sm text-muted">A timeline view helps spot gaps between allocation, SO, manifestation and pickup.</p>
      </div>
      <div className="relative space-y-4">
        <div className="absolute bottom-4 left-5 top-4 w-px bg-black/10" />
        {events.map((event) => (
          <div key={`${event.order_id}-${event.event_name}-${event.event_time}`} className="relative flex gap-4 rounded-3xl bg-white p-4">
            <div className="relative z-10 mt-1 h-10 w-10 shrink-0 rounded-full border-4 border-white bg-ink shadow-soft" />
            <div className="min-w-0 flex-1">
              <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <h3 className="font-black text-ink">{event.event_name}</h3>
                <StatusBadge value={event.event_status} />
              </div>
              <p className="mt-1 text-sm font-semibold text-muted">{parseDate(event.event_time)}</p>
              <p className="mt-2 text-sm text-muted">{event.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
