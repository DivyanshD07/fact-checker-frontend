import type { StoryDetail, StorySummary } from "./types";

// Used by server components only. Browser code uses lib/api.ts instead.
const BACKEND_URL = process.env.BACKEND_URL || "http://127.0.0.1:8000";

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

async function get<T>(path: string): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${BACKEND_URL}/api${path}`, { cache: "no-store" });
  } catch {
    throw new ApiError("Can't reach the game server. Check that the backend is running.", 0);
  }
  if (!res.ok) throw new ApiError(`The server returned an error (${res.status}).`, res.status);
  return (await res.json()) as T;
}

export const serverApi = {
  stories: () => get<StorySummary[]>("/stories"),
  story: (slug: string) => get<StoryDetail>(`/stories/${encodeURIComponent(slug)}`),
};
