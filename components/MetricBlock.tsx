import { formatFull, formatMetric, isAggregate, UNIT_LABEL } from "@/lib/format";
import type { Metric, MetricStatus } from "@/lib/types";
import { SourceList } from "./SourceList";

const STATUS_STYLE: Record<MetricStatus, string> = {
  official: "bg-emerald-100 text-emerald-900 dark:bg-emerald-900/40 dark:text-emerald-200",
  derived: "bg-sky-100 text-sky-900 dark:bg-sky-900/40 dark:text-sky-200",
  estimate: "bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-200",
};

const KIND_LABEL = { stock: "stock", flow: "flow (per year)", count: "count", ratio: "share" };

export function StatusBadge({ status }: { status: MetricStatus }) {
  return (
    <span className={`rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${STATUS_STYLE[status]}`}>
      {status}
    </span>
  );
}

function shownValue(m: Metric) {
  // Aggregates are rounded; per-adult money, shares and small counts are shown in full.
  return isAggregate(m) ? formatMetric(m) : formatFull(m.value, m.unit);
}

export function MetricBlock({ metric, headline = false }: { metric: Metric; headline?: boolean }) {
  return (
    <section className="rounded-lg border border-line p-4">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="font-medium">{metric.label}</h3>
        <StatusBadge status={metric.status} />
        <span className="text-xs text-muted">{KIND_LABEL[metric.kind]}</span>
      </div>
      <p className={`mt-1 font-semibold tabular-nums ${headline ? "text-4xl" : "text-2xl"}`}>{shownValue(metric)}</p>
      <p className="text-xs text-muted">
        {UNIT_LABEL[metric.unit]}, {metric.asOf}
      </p>

      {metric.formula && (
        <p className="mt-3 text-sm">
          <span className="text-muted">Formula: </span>
          {metric.formula}
        </p>
      )}

      {metric.inputs && metric.inputs.length > 0 && (
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-sm tabular-nums">
            <thead className="text-left text-xs text-muted">
              <tr>
                <th className="py-1 pr-3 font-normal">Input</th>
                <th className="py-1 pr-3 text-right font-normal">Value</th>
                <th className="py-1 pr-3 font-normal">As of</th>
                <th className="py-1 font-normal">Source</th>
              </tr>
            </thead>
            <tbody>
              {metric.inputs.map((input) => (
                <tr key={input.id} className="border-t border-line align-top">
                  <td className="py-1.5 pr-3">
                    {input.label} <StatusBadge status={input.status} />
                  </td>
                  <td className="py-1.5 pr-3 text-right">{formatFull(input.value, input.unit)}</td>
                  <td className="py-1.5 pr-3">{input.asOf}</td>
                  <td className="py-1.5">
                    {input.sources.map((s) => (
                      <a
                        key={s.url}
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block underline underline-offset-2 hover:text-accent"
                      >
                        {s.name}
                      </a>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {metric.note && <p className="mt-3 text-sm text-muted">{metric.note}</p>}

      <div className="mt-3 text-xs">
        <SourceList sources={metric.sources} />
      </div>
    </section>
  );
}
