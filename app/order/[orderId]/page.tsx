import Link from "next/link";
import { EddWaterfall } from "@/components/EddWaterfall";
import { IssueList } from "@/components/IssueList";
import { MetricCard } from "@/components/MetricCard";
import { Shell } from "@/components/Shell";
import { StatusBadge } from "@/components/StatusBadge";
import { Timeline } from "@/components/Timeline";
import { WarehouseCards } from "@/components/WarehouseCards";
import { dateOnly, getOrderDebugData, parseDate } from "@/lib/data";

export default async function OrderPage({ params }: { params: { orderId: string } }) {
  const { orderId } = params;
  const { order, candidates, steps, timeline, issues } = await getOrderDebugData(orderId);

  if (!order) {
    return (
      <Shell>
        <div className="card p-8">
          <h2 className="text-2xl font-black text-ink">Order not found</h2>
          <p className="mt-2 text-muted">This order_id was not found in the current cache.</p>
          <Link className="mt-5 inline-flex rounded-2xl bg-ink px-5 py-3 font-bold text-white" href="/">Back to dashboard</Link>
        </div>
      </Shell>
    );
  }

  return (
    <Shell>
      <Link href="/" className="mb-4 inline-flex rounded-full bg-white/70 px-4 py-2 text-sm font-bold text-muted shadow-soft hover:text-ink">← Back to overview</Link>

      <section className="glass-panel debug-grid rounded-[2rem] p-6 md:p-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.24em] text-muted">Order debugger</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight text-ink md:text-6xl">{order.order_id}</h2>
            <div className="mt-5 flex flex-wrap gap-2">
              <StatusBadge value={order.edd_result} />
              <StatusBadge value={order.sla_lane} />
              <StatusBadge value={order.current_status} />
            </div>
          </div>
          <div className="rounded-3xl bg-white/85 p-5 shadow-soft">
            <p className="text-sm font-semibold text-muted">Primary diagnosis</p>
            <p className="mt-2 max-w-md text-xl font-black text-ink">
              {issues[0]?.explanation ?? "No major issue flag found for this order."}
            </p>
          </div>
        </div>
      </section>

      <section className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Selected WH" value={order.selected_wh} helper={`Pincode ${order.pincode}`} icon="🏬" />
        <MetricCard label="Current EDD" value={dateOnly(order.current_edd)} helper={`Placed ${parseDate(order.placed_at)}`} icon="📅" />
        <MetricCard label="Shadow EDD" value={dateOnly(order.shadow_edd)} helper="Compare against V3 / shadow logic" icon="🧪" />
        <MetricCard label="Risk score" value={order.risk_score} helper={`${order.issue_count} detected issue flag(s)`} icon="📈" />
      </section>

      <section className="mt-5 grid gap-5 xl:grid-cols-[1.1fr_.9fr]">
        <EddWaterfall steps={steps} />
        <IssueList issues={issues} />
      </section>

      <section className="mt-5">
        <WarehouseCards candidates={candidates} />
      </section>

      <section className="mt-5">
        <Timeline events={timeline} />
      </section>
    </Shell>
  );
}
