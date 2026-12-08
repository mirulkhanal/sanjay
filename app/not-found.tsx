import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <p className="kicker">404</p>
      <h1>That page is not on the rundown.</h1>
      <p className="dek">That page isn&apos;t on this site.</p>
      <p>
        <Link className="btn primary" href="/onair">
          Browse On Air
        </Link>
      </p>
    </>
  );
}
