"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { api, toError } from "@/lib/api";
import type { Summary, Verdict } from "@/lib/types";
import { ErrorBox, Loading } from "@/components/Status";

const TONE: Record<Verdict, "ok" | "diff"> = { matches_history: "ok", differs_from_history: "diff" };
const MARK = { ok: "Matched history", diff: "Differed" };

export default function SummaryView() {
  const { pid } = useParams<{ pid: string }>();
  const [s, setS] = useState<Summary | null>(null);
  const [error, setError] = useState<Error | null>(null);
  useEffect(() => {
    api.summary(pid).then(setS, (e) => setError(toError(e)));
  }, [pid]);

  if (error) return <ErrorBox error={error} />;
  if (!s) return <Loading what="Loading your result" />;
  const alt = s.ending.ending_type === "alternate";

  return (
    <>
      <p className="year">{alt ? "Your ending, not history" : "Your ending, as it happened"}</p>
      <h1>{s.ending.title}</h1>
      <p className="narrative">{s.ending.narrative}</p>
      {alt && s.ending.real_history && (
        <section className="factcheck diff">
          <p className="lead-label">What really happened</p>
          <p>{s.ending.real_history}</p>
        </section>
      )}

      <p className="score">
        <strong>{s.score.matched}</strong> of {s.score.total} decisions matched history
      </p>

      <h2>Your decisions on the real story</h2>
      <ol className="picks">
        {s.picks.map((p) => {
          const tone = p.verdict ? TONE[p.verdict] : p.matched ? "ok" : "diff";
          return (
            <li key={p.node.id} className={tone}>
              <p className="pick-where">{p.node.year_label}: {p.node.title}</p>
              <p>You chose: {p.your_label}</p>
              {!p.matched && <p className="pick-real">History: {p.historical_label}</p>}
              <p className="pick-tag">{p.scored ? MARK[tone] : "No alternative at this step"}</p>
            </li>
          );
        })}
      </ol>

      {s.detours.length > 0 && (
        <>
          <h2>Where you left the real story</h2>
          <ul className="others">
            {s.detours.map((d, i) => (
              <li key={i}>
                <strong>{d.from_node.year_label}: {d.from_node.title}</strong>
                <span>
                  {d.scenes} what-if {d.scenes === 1 ? "scene" : "scenes"},{" "}
                  {d.returned ? "then you found your way back to history" : "and you never came back"}
                </span>
              </li>
            ))}
          </ul>
        </>
      )}

      {s.other_endings.length > 0 && (
        <>
          <h2>Other endings to find</h2>
          <ul className="others">
            {s.other_endings.map((o) => (
              <li key={o.id}>
                <strong>{o.title}</strong>
                {o.found_at ? (
                  <span>Found by leaving history at: {o.found_at.title}</span>
                ) : (
                  <span>The path history took</span>
                )}
              </li>
            ))}
          </ul>
        </>
      )}

      <div className="actions">
        <Link className="btn" href={`/stories/${s.story_slug}`}>Play again</Link>
        <Link className="btn secondary" href="/">All stories</Link>
      </div>
    </>
  );
}
