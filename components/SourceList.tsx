import type { SourceRef } from "@/lib/types";

export function SourceList({ sources }: { sources: SourceRef[] }) {
  const unique = sources.filter((s, i) => sources.findIndex((t) => t.url === s.url && t.name === s.name) === i);
  return (
    <ul className="space-y-1">
      {unique.map((s) => (
        <li key={`${s.name}-${s.url}`}>
          <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-accent">
            {s.name}
          </a>{" "}
          <span className="text-muted">(retrieved {s.retrieved})</span>
        </li>
      ))}
    </ul>
  );
}
