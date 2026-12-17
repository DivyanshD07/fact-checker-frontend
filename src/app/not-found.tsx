import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <h1>That page was not found</h1>
      <p className="lede">The story or game you asked for does not exist, or it has expired.</p>
      <div className="actions">
        <Link className="btn" href="/">All stories</Link>
      </div>
    </>
  );
}
