// Shared loading and error blocks, so every screen words them the same way.
// No hooks in here, so server and client components can both use it.
export function Loading({ what = "Loading" }: { what?: string }) {
  return <p className="status" role="status">{what}…</p>;
}

export function ErrorBox({ error, onRetry }: { error: Error; onRetry?: () => void }) {
  return (
    <div className="status error" role="alert">
      <p>{error.message}</p>
      {onRetry && <button className="btn secondary" onClick={onRetry}>Try again</button>}
    </div>
  );
}
