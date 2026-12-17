// One tick per history step. On a detour the bar freezes where the player left
// the real story, so it is clear they are off the path rather than further along it.
export default function Progress({ step, total, drift = false }: { step: number; total: number; drift?: boolean }) {
  const label = drift ? `Off the real story. You left it at step ${step} of ${total}` : `Step ${step} of ${total}`;
  return (
    <div className={`progress${drift ? " drift" : ""}`} role="img" aria-label={label}>
      <ol>
        {Array.from({ length: total }, (_, i) => (
          <li key={i} className={i + 1 < step ? "done" : i + 1 === step ? (drift ? "left" : "now") : ""} />
        ))}
      </ol>
      <p>{label}</p>
    </div>
  );
}
