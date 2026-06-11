export function MetricCard({
  label,
  value,
  helper,
  icon,
}: {
  label: string;
  value: string;
  helper?: string;
  icon?: string;
}) {
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-muted">{label}</p>
          <p className="mt-2 text-3xl font-black tracking-tight text-ink">{value}</p>
          {helper ? <p className="mt-2 text-xs font-medium text-muted">{helper}</p> : null}
        </div>
        {icon ? <div className="rounded-2xl bg-black/[0.04] p-3 text-xl">{icon}</div> : null}
      </div>
    </div>
  );
}
