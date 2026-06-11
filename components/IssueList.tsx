import type { IssueFlag } from "@/lib/types";
import { StatusBadge } from "./StatusBadge";

export function IssueList({ issues }: { issues: IssueFlag[] }) {
  return (
    <section className="card p-5">
      <div className="mb-5">
        <h2 className="text-lg font-black text-ink">Detected issue flags</h2>
        <p className="mt-1 text-sm text-muted">Business-readable flags generated from your parsed logic columns.</p>
      </div>
      <div className="space-y-3">
        {issues.length === 0 ? (
          <div className="rounded-3xl bg-emerald-50 p-4 text-sm font-semibold text-emerald-800">No issue flags found for this order.</div>
        ) : issues.map((issue) => (
          <div key={`${issue.order_id}-${issue.issue_type}`} className="rounded-3xl border border-black/5 bg-white p-4">
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="font-black text-ink">{issue.issue_type}</h3>
                <p className="mt-1 text-sm text-muted">Owner: {issue.owner}</p>
              </div>
              <StatusBadge value={issue.severity} />
            </div>
            <p className="mt-3 text-sm text-muted">{issue.explanation}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
