import Link from "next/link";
import { ErrorBox } from "@/components/Status";
import type { StorySummary } from "@/lib/types";
import { serverApi } from "@/lib/server-api";

export const dynamic = "force-dynamic"; // the story list lives in the backend

export default async function HomePage() {
  let stories: StorySummary[] | null = null;
  let error: Error | null = null;
  try {
    stories = await serverApi.stories();
  } catch (e) {
    error = e instanceof Error ? e : new Error(String(e));
  }

  return (
    <>
      <h1>Choose a story. Then see what really happened.</h1>
      <p className="lede">
        You make the decisions of a real historical figure. After each one on the real story, you see what
        actually happened, and where historians disagree. Step away from history and you are on your own.
      </p>
      {error && <ErrorBox error={error} />}
      {stories && stories.length === 0 && (
        <p className="status">No stories yet. Import one with the importer command in the README.</p>
      )}
      <ul className="story-list">
        {stories?.map((s) => (
          <li key={s.slug}>
            <Link className="story-link" href={`/stories/${s.slug}`}>
              <span className="story-title">{s.title}</span>
              <span className="story-sub">{s.subtitle}</span>
              <span className="story-meta">{s.era}, {s.steps} decisions</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
