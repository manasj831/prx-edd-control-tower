import { clsx } from "clsx";

export function StatusBadge({ value }: { value: string }) {
  const normalized = value.toLowerCase();
  const tone = normalized.includes("worse") || normalized.includes("fail") || normalized.includes("high") || normalized.includes("delay")
    ? "bg-red-50 text-red-700 ring-red-100"
    : normalized.includes("warn") || normalized.includes("medium") || normalized.includes("risk")
      ? "bg-amber-50 text-amber-700 ring-amber-100"
      : normalized.includes("better") || normalized.includes("pass") || normalized.includes("selected") || normalized.includes("done")
        ? "bg-emerald-50 text-emerald-700 ring-emerald-100"
        : "bg-slate-100 text-slate-700 ring-slate-200";

  return <span className={clsx("badge ring-1", tone)}>{value}</span>;
}
