"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api, saved, toError } from "@/lib/api";
import { ErrorBox } from "@/components/Status";

// Start a new game, or pick up the unfinished one this browser remembers.
export default function StartPanel({ slug }: { slug: string }) {
  const router = useRouter();
  const [resumeId, setResumeId] = useState<string | null>(null);
  const [error, setError] = useState<Error | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const pid = saved.get(slug);
    if (!pid) return;
    api.playthrough(pid).then(
      (s) => (s.status === "in_progress" ? setResumeId(pid) : saved.set(slug, null)),
      () => saved.set(slug, null),
    );
  }, [slug]);

  const start = async () => {
    setBusy(true);
    setError(null);
    try {
      const state = await api.start(slug);
      saved.set(slug, state.playthrough_id);
      router.push(`/play/${state.playthrough_id}`);
    } catch (e) {
      setError(toError(e));
      setBusy(false);
    }
  };

  return (
    <>
      {error && <ErrorBox error={error} />}
      <div className="actions">
        <button className="btn" disabled={busy} onClick={start}>Start the story</button>
        {resumeId && (
          <button className="btn secondary" disabled={busy} onClick={() => router.push(`/play/${resumeId}`)}>
            Continue your game
          </button>
        )}
      </div>
    </>
  );
}
