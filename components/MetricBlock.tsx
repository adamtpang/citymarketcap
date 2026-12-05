import { formatFull, formatMetric, isAggregate, UNIT_LABEL } from "@/lib/format";
import type { Metric, MetricStatus, SourceRef } from "@/lib/types";
import { SourceList } from "./SourceList";

const STATUS_STYLE: Record<MetricStatus, string> = {
  official: "border-line text-muted",
  derived: "border-line text-muted",
  estimate: "border-accent text-accent",
};

const KIND_LABEL = { stock: "stock", flow: "flow, per year", count: "count", ratio: "share" };

export function StatusBadge({ status }: { status: MetricStatus }) {
  return (
    <span className={`inline-block border px-1.5 text-xs leading-5 font-semibold ${STATUS_STYLE[status]}`}>{status}</span>
  );
}

export function shownValue(m: Metric) {
  // Aggregates are rounded; per-adult money, shares and small counts are shown in full.
  return isAggregate(m) ? formatMetric(m) : formatFull(m.value, m.unit);
}

function SourceLinks({ sources }: { sources: SourceRef[] }) {
  return (
    <>
      {sources.map((s, i) => (
        <span key={s.url + s.name}>
          {i > 0 && "; "}
          <a href={s.url} target="_blank" rel="noopener noreferrer" className="link">
            {s.name}
          </a>{" "}
          <span className="tabular-nums text-muted">(retrieved {s.retrieved})</span>
        </span>
      ))}
    </>
  );
}

/**
 * The inputs behind a figure, one per row: value on the left, what it is and
 * where it comes from on the right. Stacks cleanly at phone width.
 */
export function InputList({ inputs, operators = false }: { inputs: Metric[]; operators?: boolean }) {
  return (
    <ol className="border-t border-foreground">
      {inputs.map((input, i) => (
        <li key={input.id} className="flex flex-col gap-1 border-b border-line py-3 sm:flex-row sm:items-baseline sm:gap-5">
          <span className="shrink-0 font-semibold tabular-nums text-lg sm:w-44 sm:text-right">
            {operators && i > 0 && <span className="mr-1.5 font-normal text-accent">×</span>}
            {formatFull(input.value, input.unit)}
          </span>
          <span className="text-[15px] leading-snug text-ink-soft">
            {input.label}, {input.asOf}. <StatusBadge status={input.status} />{" "}
            <span className="text-sm">
              <SourceLinks sources={input.sources} />
            </span>
          </span>
        </li>
      ))}
    </ol>
  );
}

export function MetricBlock({ metric }: { metric: Metric }) {
  const inputs = metric.inputs ?? [];
  const covered = new Set(inputs.flatMap((i) => i.sources.map((s) => s.url + s.name)));
  const extraSources = metric.sources.filter((s) => !covered.has(s.url + s.name));

  return (
    <section className="border-t border-foreground pt-3">
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <h3 className="font-semibold">{metric.label}</h3>
        <StatusBadge status={metric.status} />
        <span className="text-sm text-muted">{KIND_LABEL[metric.kind]}</span>
      </div>
      <p className="mt-1 font-serif text-3xl font-semibold tabular-nums">{shownValue(metric)}</p>
      <p className="text-sm text-muted">
        {UNIT_LABEL[metric.unit]}, {metric.asOf}
      </p>

      {metric.formula && (
        <p className="mt-3 text-[15px]">
          <span className="text-muted">Formula: </span>
          {metric.formula}
        </p>
      )}

      {inputs.length > 0 && (
        <div className="mt-3">
          <InputList inputs={inputs} />
        </div>
      )}

      {metric.note && <p className="mt-3 text-[15px] leading-relaxed text-muted">{metric.note}</p>}

      {extraSources.length > 0 && (
        <div className="mt-3 text-sm">
          <SourceList sources={extraSources} />
        </div>
      )}
    </section>
  );
}
