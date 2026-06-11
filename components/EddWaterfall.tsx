import type { EddStep } from "@/lib/types";
import { StatusBadge } from "./StatusBadge";

export function EddWaterfall({ steps }: { steps: EddStep[] }) {
  return (
    <section className="card p-5">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-black text-ink">EDD calculation waterfall</h2>
          <p className="mt-1 text-sm text-muted">Every decision that pushed or preserved the final customer promise.</p>
        </div>
      </div>
      <div className="space-y-4">
        {steps.map((step, index) => (
          <div key={`${step.step_order}-${step.step_name}`} className="relative rounded-3xl border border-black/5 bg-white p-4">
            {index < steps.length - 1 ? <div className="absolute -bottom-4 left-8 h-4 w-px bg-black/10" /> : null}
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div className="flex gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-black/[0.04] text-sm font-black text-ink">
                  {step.step_order}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-black text-ink">{step.step_name}</h3>
                    <StatusBadge value={step.step_status} />
                  </div>
                  <p className="mt-1 text-sm text-muted">{step.explanation}</p>
                </div>
              </div>
              <div className="rounded-2xl bg-black/[0.03] px-4 py-3 text-sm font-semibold text-ink">
                <span className="text-muted">{step.before_value || "—"}</span>
                <span className="mx-2 text-muted">→</span>
                <span>{step.after_value || "—"}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
