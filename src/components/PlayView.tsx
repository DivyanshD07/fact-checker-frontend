"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { api, saved, toError } from "@/lib/api";
import type { ChooseResult, NodeView, PlaythroughState } from "@/lib/types";
import FactCheck from "@/components/FactCheck";
import Progress from "@/components/Progress";
import { ErrorBox, Loading } from "@/components/Status";

// Loads the game named in the URL, so a refresh or a shared tab lands on the same step.
export default function PlayView() {
  const { pid } = useParams<{ pid: string }>();
  const router = useRouter();
  const [state, setState] = useState<PlaythroughState | null>(null);
  const [error, setError] = useState<Error | null>(null);

  const load = () => {
    setError(null);
    api.playthrough(pid).then(
      (s) => {
        if (s.status === "finished") router.replace(`/summary/${pid}`);
        else setState(s);
      },
      (e) => setError(toError(e)),
    );
  };
  useEffect(load, [pid]);

  if (error) return <ErrorBox error={error} onRetry={load} />;
  if (!state) return <Loading what="Loading your game" />;
  return (
    <Play
      pid={pid}
      slug={state.story_slug}
      initialNode={state.node}
      onFinish={() => router.push(`/summary/${pid}`)}
    />
  );
}

interface PlayProps {
  pid: string;
  slug: string;
  initialNode: NodeView | null;
  onFinish: () => void;
}

function Play({ pid, slug, initialNode, onFinish }: PlayProps) {
  const [node, setNode] = useState<NodeView | null>(initialNode);
  const [result, setResult] = useState<ChooseResult | null>(null); // answer to the last choice
  const [error, setError] = useState<Error | null>(null);
  const [busy, setBusy] = useState(false);

  const choose = async (choiceId: string) => {
    setBusy(true);
    setError(null);
    try {
      const res = await api.choose(pid, choiceId);
      // Detour scenes never happened: there is nothing to reveal, so keep the
      // story moving. Only the step back into history gets a pause.
      if (!res.fact_check && !res.back_in_history) {
        advance(res);
      } else {
        setResult(res);
      }
    } catch (e) {
      setError(toError(e));
    } finally {
      setBusy(false);
    }
  };

  const advance = (res: ChooseResult) => {
    if (res.finished) {
      saved.set(slug, null);
      onFinish();
    } else {
      setNode(res.next_node);
      setResult(null);
      window.scrollTo(0, 0);
    }
  };
  const next = () => {
    if (result) advance(result);
  };

  if (!node)
    return (
    <>
      <ErrorBox error={new Error("This game has no current step.")} />
      <div className="actions"><Link className="btn" href={`/stories/${slug}`}>Back to the story</Link></div>
    </>
  );

  return (
    <>
      <Progress step={node.step} total={node.total_steps} drift={node.mode === "drift"} />
      {node.mode === "drift" ? (
        <p className="drift-tag">{node.label}</p>
      ) : (
        <p className="year">{node.year_label}</p>
      )}
      <h1>{node.title}</h1>
      <p className="narrative">{node.narrative}</p>

      {!result && (
        <>
          <p className="prompt">{node.choices.length > 1 ? "What do you do?" : "There is only one way forward."}</p>
          <ul className="choices">
            {node.choices.map((c) => (
              <li key={c.id}>
                <button className="choice" disabled={busy} onClick={() => choose(c.id)}>{c.label}</button>
              </li>
            ))}
          </ul>
        </>
      )}

      {error && <ErrorBox error={error} />}

      {result && (
        <>
          <p className="picked"><span>You chose</span> {result.picked.label}</p>
          {result.fact_check && (
            <FactCheck verdict={result.verdict} verdictLabel={result.verdict_label} factCheck={result.fact_check} />
          )}
          {result.back_in_history && (
            <section className="bridge" aria-live="polite">
              <h3 className="verdict">Back in the real story</h3>
              <p>{result.bridge}</p>
              <p className="sources">From here, your choices are checked against history again.</p>
            </section>
          )}
          {result.next_node?.mode === "drift" && (
            <aside className="whatif">
              <p className="lead-label">{result.next_node.label}</p>
              <p>You are leaving the real story. The scenes ahead never happened, so they come without fact checks. A way back will appear along the road.</p>
            </aside>
          )}
          <div className="actions">
            <button className="btn" autoFocus onClick={next}>{result.finished ? "See how it ended" : "Continue"}</button>
          </div>
        </>
      )}
    </>
  );
}
