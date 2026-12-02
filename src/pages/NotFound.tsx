import { Link } from "react-router-dom";
import { PageMeta } from "@/components/PageMeta";

export function NotFound() {
  return (
    <>
      <PageMeta
        title="Page not found"
        description="This page does not exist."
        path="/404"
      />

      <div className="mx-auto w-full max-w-3xl px-5 pt-20 pb-24 sm:px-8">
        <p className="font-mono text-xs text-muted">404</p>
        <h1 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-4 text-base text-muted">The page you opened does not exist.</p>
        <Link
          to="/"
          className="mt-8 inline-flex min-h-11 items-center text-sm underline decoration-line underline-offset-4 hover:decoration-ink"
        >
          Go home
        </Link>
      </div>
    </>
  );
}
