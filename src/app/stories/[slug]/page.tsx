import Link from "next/link";
import { notFound } from "next/navigation";
import { ErrorBox } from "@/components/Status";
import StartPanel from "@/components/StartPanel";
import type { StoryDetail } from "@/lib/types";
import { ApiError, serverApi } from "@/lib/server-api";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

type Params = { params: Promise<{ slug: string }> };

async function load(slug: string): Promise<{ story?: StoryDetail; error?: Error }> {
  try {
    return { story: await serverApi.story(slug) };
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) notFound();
    return { error: e instanceof Error ? e : new Error(String(e)) };
  }
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const { story } = await load(slug);
  return { title: story ? story.title : "Story" };
}

export default async function StoryPage({ params }: Params) {
  const { slug } = await params;
  const { story, error } = await load(slug);
  if (error || !story) return <ErrorBox error={error ?? new Error("Story not found.")} />;

  return (
    <>
      <Link className="back" href="/">Back to stories</Link>
      <h1>{story.title}</h1>
      <p className="subtitle">{story.subtitle}</p>
      <p className="overview">{story.overview}</p>

      {story.quick_facts.length > 0 && (
        <dl className="facts">
          {story.quick_facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      )}

      <p className="howto">
        You will face {story.steps} moments in history. Pick what you would do. Some options are what really
        happened and some are not. Choose something else and the story can wander off into what might have
        been, with a chance to find your way back.
      </p>
      <StartPanel slug={slug} />
    </>
  );
}
