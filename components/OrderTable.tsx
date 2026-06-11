import Link from "next/link";
import type { OrderSummary } from "@/lib/types";
import { dateOnly, parseDate } from "@/lib/data";
import { StatusBadge } from "./StatusBadge";

export function OrderTable({ orders }: { orders: OrderSummary[] }) {
  return (
    <div className="card overflow-hidden">
      <div className="border-b border-black/5 p-5">
        <h2 className="text-lg font-black text-ink">High signal orders</h2>
        <p className="mt-1 text-sm text-muted">Open any row to inspect the exact warehouse and EDD path.</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="bg-black/[0.03] text-xs uppercase tracking-wide text-muted">
            <tr>
              <th className="px-5 py-3">Order</th>
              <th className="px-5 py-3">Placed</th>
              <th className="px-5 py-3">WH</th>
              <th className="px-5 py-3">Lane</th>
              <th className="px-5 py-3">Current EDD</th>
              <th className="px-5 py-3">Shadow EDD</th>
              <th className="px-5 py-3">Result</th>
              <th className="px-5 py-3">Risk</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/5">
            {orders.map((order) => (
              <tr key={order.order_id} className="bg-white/50 transition hover:bg-amber-50/40">
                <td className="px-5 py-4 font-black text-ink">
                  <Link href={`/order/${order.order_id}`} className="underline decoration-amberline/60 underline-offset-4">
                    {order.order_id}
                  </Link>
                </td>
                <td className="px-5 py-4 text-muted">{parseDate(order.placed_at)}</td>
                <td className="px-5 py-4 font-semibold">{order.selected_wh}</td>
                <td className="px-5 py-4"><StatusBadge value={order.sla_lane} /></td>
                <td className="px-5 py-4">{dateOnly(order.current_edd)}</td>
                <td className="px-5 py-4">{dateOnly(order.shadow_edd)}</td>
                <td className="px-5 py-4"><StatusBadge value={order.edd_result} /></td>
                <td className="px-5 py-4 font-bold">{order.risk_score}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
