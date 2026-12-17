import type { ChooseResult, PlaythroughState, StoryDetail, StorySummary, Summary } from "./types";

// Browser-side calls. next.config.ts forwards /api/* to the FastAPI server.
const BASE = "/api";

export function toError(e: unknown): Error {
  return e instanceof Error ? e : new Error(String(e));
}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  let res: Response;
  try {
    res = await fetch(BASE + path, options);
  } catch {
    throw new Error("Can't reach the game server. Check that the backend is running.");
  }
  if (!res.ok) {
    let detail: unknown = "";
    try {
      detail = ((await res.json()) as { detail?: unknown }).detail;
    } catch {}
    throw new Error(typeof detail === "string" && detail ? detail : `The server returned an error (${res.status}).`);
  }
  return (await res.json()) as T;
}

const post = <T,>(path: string, body?: unknown) =>
  request<T>(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });

export const api = {
  stories: () => request<StorySummary[]>("/stories"),
  story: (slug: string) => request<StoryDetail>(`/stories/${slug}`),
  start: (slug: string) => post<PlaythroughState>(`/stories/${slug}/start`),
  playthrough: (pid: string) => request<PlaythroughState>(`/playthroughs/${pid}`),
  choose: (pid: string, choiceId: string) => post<ChooseResult>(`/playthroughs/${pid}/choose`, { choice_id: choiceId }),
  summary: (pid: string) => request<Summary>(`/playthroughs/${pid}/summary`),
};

// Remembers the unfinished game per story, so a refresh does not lose progress.
export const saved = {
  get(slug: string): string | null {
    try {
      return localStorage.getItem("storymode:" + slug);
    } catch {
      return null;
    }
  },
  set(slug: string, pid: string | null): void {
    try {
      if (pid) localStorage.setItem("storymode:" + slug, pid);
      else localStorage.removeItem("storymode:" + slug);
    } catch {}
  },
};
