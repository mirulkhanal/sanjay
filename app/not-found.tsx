import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <p className="kicker">404</p>
      <h1>That page is not on the rundown.</h1>
      <p className="dek">The episode, topic, or path does not exist on this site.</p>
      <p>
        <Link className="btn primary" href="/onair">
          Browse episodes
        </Link>
      </p>
    </>
  );
}
