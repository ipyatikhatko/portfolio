import Link from "@/components/transition-link";
export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className="not-found wrap">
      <h1>This page has moved.</h1>
      <p>
        You can find my work, experience and contact details on the home page.
      </p>
      <Link className="btn btn-primary" href="/">
        Return to overview
      </Link>
    </main>
  );
}
