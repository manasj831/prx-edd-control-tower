"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function OrderSearch({ orderIds }: { orderIds: string[] }) {
  const router = useRouter();
  const [orderId, setOrderId] = useState(orderIds[0] ?? "");

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!orderId.trim()) return;
    router.push(`/order/${orderId.trim()}`);
  }

  return (
    <form onSubmit={submit} className="card debug-grid p-5">
      <p className="text-sm font-bold text-muted">Order debugger</p>
      <div className="mt-3 flex flex-col gap-3 md:flex-row">
        <input
          value={orderId}
          onChange={(event) => setOrderId(event.target.value)}
          list="order-ids"
          placeholder="Search order_id"
          className="min-h-12 flex-1 rounded-2xl border border-black/10 bg-white px-4 text-base font-semibold outline-none transition focus:border-slateblue focus:ring-4 focus:ring-indigo-100"
        />
        <datalist id="order-ids">
          {orderIds.map((id) => <option value={id} key={id} />)}
        </datalist>
        <button className="min-h-12 rounded-2xl bg-ink px-6 font-bold text-white transition hover:scale-[1.01] hover:bg-black">
          Investigate
        </button>
      </div>
      <p className="mt-3 text-xs text-muted">Try a sample order from the dropdown. Later this will search your latest Google Sheet data.</p>
    </form>
  );
}
