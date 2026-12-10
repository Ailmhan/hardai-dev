import Link from "next/link";

export default function NotFound() {
  return (
    <article>
      <p className="meta">404</p>
      <h1>No page here.</h1>
      <p>
        <Link href="/">Home</Link>
        {" · "}
        <Link href="/work">Work</Link>
      </p>
    </article>
  );
}
