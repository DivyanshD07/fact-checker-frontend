import type { FactCheckView, Verdict } from "@/lib/types";

const TONE: Record<Verdict, string> = { matches_history: "ok", differs_from_history: "diff" };

interface Props {
  verdict: Verdict | null;
  verdictLabel: string | null;
  factCheck: FactCheckView;
}

export default function FactCheck({ verdict, verdictLabel, factCheck }: Props) {
  return (
    <section className={`factcheck ${verdict ? TONE[verdict] : ""}`} aria-live="polite">
      {verdictLabel && <h3 className="verdict">{verdictLabel}</h3>}
      <p className="lead-label">What happened</p>
      <p>{factCheck.what_happened}</p>

      {factCheck.historians_disagree.length > 0 && (
        <div className="disagree">
          <p className="lead-label">Historians disagree</p>
          <ul>{factCheck.historians_disagree.map((d, i) => <li key={i}>{d}</li>)}</ul>
        </div>
      )}

      {factCheck.sources.length > 0 && (
        <p className="sources">
          Sources:{" "}
          {factCheck.sources.map((s, i) => (
            <span key={s.id}>
              {i > 0 && ", "}
              <a href={s.url} target="_blank" rel="noreferrer">{s.title}</a>
            </span>
          ))}
        </p>
      )}
    </section>
  );
}
