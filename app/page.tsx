import { DonutChart, SimpleBarChart } from "@/components/Charts";
import { MetricCard } from "@/components/MetricCard";
import { OrderSearch } from "@/components/OrderSearch";
import { OrderTable } from "@/components/OrderTable";
import { Shell } from "@/components/Shell";
import { StatusBadge } from "@/components/StatusBadge";
import { formatNumber, getDashboardData, parseDate } from "@/lib/data";

function countBy<T>(rows: T[], getKey: (row: T) => string) {
  const counts = new Map<string, number>();
  rows.forEach((row) => {
    const key = getKey(row) || "Unknown";
    counts.set(key, (counts.get(key) ?? 0) + 1);
  });
  return Array.from(counts.entries()).map(([name, value]) => ({ name, value }));
}

export default async function Home() {
  const data = await getDashboardData();
  const totalOrders = data.orders.length;
  const worseOrders = data.orders.filter((order) => order.edd_result.toLowerCase().includes("worse")).length;
  const issueOrders = data.orders.filter((order) => Number(order.issue_count) > 0).length;
  const highRisk = data.orders.filter((order) => Number(order.risk_score) >= 75).length;
  const latestRefresh = data.refreshLog[0];

  const warehouseData = countBy(data.orders, (order) => order.selected_wh);
  const laneData = countBy(data.orders, (order) => order.sla_lane);
  const issueData = countBy(data.issues, (issue) => issue.issue_type);

  return (
    <Shell>
      <section id="overview" className="grid gap-5 lg:grid-cols-[1.25fr_.75fr]">
        <div className="glass-panel debug-grid rounded-[2rem] p-6 md:p-8">
          <p className="text-sm font-black uppercase tracking-[0.24em] text-muted">PRx dashboard MVP</p>
          <h2 className="mt-4 max-w-3xl text-4xl font-black tracking-tight text-ink md:text-6xl">
            Investigate delivery promises like a product, not a spreadsheet.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted">
            Start with Google Sheets / CSV refreshes. Search an order, see the EDD waterfall, candidate warehouses, status timeline, and business-readable issue flags.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <StatusBadge value="Google Sheet powered" />
            <StatusBadge value="Order-level debugger" />
            <StatusBadge value="Warehouse allocation" />
            <StatusBadge value="EDD waterfall" />
          </div>
        </div>
        <div className="space-y-5">
          <OrderSearch orderIds={data.orders.map((order) => order.order_id)} />
          <div className="card p-5">
            <p className="text-sm font-black text-muted">Latest refresh</p>
            <p className="mt-2 text-xl font-black text-ink">{latestRefresh ? parseDate(latestRefresh.refreshed_at) : "Sample data"}</p>
            <p className="mt-2 text-sm text-muted">{latestRefresh?.notes ?? "Using bundled sample CSV files."}</p>
          </div>
        </div>
      </section>

      <section className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Orders in cache" value={formatNumber(totalOrders)} helper="Rows in orders_summary" icon="📦" />
        <MetricCard label="EDD worse than shadow" value={formatNumber(worseOrders)} helper="Needs business review" icon="⚠️" />
        <MetricCard label="Orders with flags" value={formatNumber(issueOrders)} helper="Generated issue flags" icon="🚩" />
        <MetricCard label="High risk orders" value={formatNumber(highRisk)} helper="Risk score >= 75" icon="🔥" />
      </section>

      <section className="mt-5 grid gap-5 xl:grid-cols-3">
        <div id="warehouse" className="card p-5 xl:col-span-2">
          <div className="mb-4">
            <h2 className="text-lg font-black text-ink">Selected warehouse mix</h2>
            <p className="mt-1 text-sm text-muted">Quickly see whether one WH is absorbing bad EDDs or unexpected fallback traffic.</p>
          </div>
          <SimpleBarChart data={warehouseData} />
        </div>
        <div className="card p-5">
          <div className="mb-4">
            <h2 className="text-lg font-black text-ink">SLA lane split</h2>
            <p className="mt-1 text-sm text-muted">SDD / NDD / Standard exposure in the current cache.</p>
          </div>
          <DonutChart data={laneData} />
        </div>
      </section>

      <section id="issues" className="mt-5 grid gap-5 xl:grid-cols-[.9fr_1.1fr]">
        <div className="card p-5">
          <div className="mb-4">
            <h2 className="text-lg font-black text-ink">Issue distribution</h2>
            <p className="mt-1 text-sm text-muted">The first version of your “why did this break?” taxonomy.</p>
          </div>
          <SimpleBarChart data={issueData} />
        </div>
        <OrderTable orders={data.orders} />
      </section>
    </Shell>
  );
}
