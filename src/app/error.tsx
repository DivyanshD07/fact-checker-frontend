"use client";

import { ErrorBox } from "@/components/Status";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <ErrorBox error={new Error("Something went wrong loading this page.")} onRetry={reset} />;
}
