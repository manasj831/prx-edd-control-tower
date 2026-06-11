import type { WarehouseCandidate } from "@/lib/types";
import { dateOnly } from "@/lib/data";
import { StatusBadge } from "./StatusBadge";

export function WarehouseCards({ candidates }: { candidates: WarehouseCandidate[] }) {
  return (
    <section className="card p-5">
      <div className="mb-5">
        <h2 className="text-lg font-black text-ink">Warehouse candidate breakdown</h2>
        <p className="mt-1 text-sm text-muted">Not just the selected WH — every candidate and why it won/lost.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {candidates.map((candidate) => {
          const isSelected = candidate.selected.toUpperCase() === "TRUE";
          return (
            <div key={`${candidate.order_id}-${candidate.warehouse_name}`} className="rounded-3xl border border-black/5 bg-white p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-black text-ink">{candidate.warehouse_name}</h3>
                  <p className="mt-1 text-sm text-muted">{candidate.courier} · {candidate.lane} · pickup {candidate.pickup_time}</p>
                </div>
                <StatusBadge value={isSelected ? "Selected" : "Rejected"} />
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-2xl bg-black/[0.03] p-3">
                  <p className="text-xs font-semibold text-muted">Inventory</p>
                  <p className="mt-1 font-black text-ink">{candidate.inventory_status}</p>
                </div>
                <div className="rounded-2xl bg-black/[0.03] p-3">
                  <p className="text-xs font-semibold text-muted">Serviceability</p>
                  <p className="mt-1 font-black text-ink">{candidate.serviceability_status}</p>
                </div>
                <div className="rounded-2xl bg-black/[0.03] p-3">
                  <p className="text-xs font-semibold text-muted">Computed EDD</p>
                  <p className="mt-1 font-black text-ink">{dateOnly(candidate.computed_edd)}</p>
                </div>
                <div className="rounded-2xl bg-black/[0.03] p-3">
                  <p className="text-xs font-semibold text-muted">Reason</p>
                  <p className="mt-1 font-black text-ink">{candidate.rejection_reason || "Best candidate"}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
