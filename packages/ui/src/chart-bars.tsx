import { formatCompactNumber } from "@openroute/utils";

type ChartBarsProps = {
  data: { label: string; value: number }[];
  accentClassName?: string;
};

export function ChartBars({ data, accentClassName = "from-emerald-500 to-cyan-500" }: ChartBarsProps) {
  const max = Math.max(...data.map((item) => item.value), 1);

  return (
    <div className="space-y-3">
      {data.map((item) => (
        <div key={item.label} className="space-y-1">
          <div className="flex items-center justify-between gap-4 text-xs uppercase tracking-[0.18em] text-[color:var(--muted-foreground)]">
            <span>{item.label}</span>
            <span>{formatCompactNumber(item.value)}</span>
          </div>
          <div className="h-2 rounded-full bg-[color:var(--panel-muted)]">
            <div
              className={`h-2 rounded-full bg-gradient-to-r ${accentClassName}`}
              style={{ width: `${Math.max((item.value / max) * 100, 12)}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
