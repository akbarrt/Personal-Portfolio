import ReactMarkdown from "react-markdown";
import { Link, useParams } from "react-router-dom";
import { PageMeta } from "@/components/PageMeta";
import { Button } from "@/components/ui/Button";
import { usePost } from "@/hooks/usePosts";
import { formatDate } from "@/lib/formatDate";

const statusContainer =
  "mx-auto w-full max-w-3xl px-5 pt-14 pb-16 sm:px-8 sm:pt-20 sm:pb-24";

export function BlogDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { post, status, error, retry } = usePost(slug);
  const path = `/blogs/${slug ?? ""}`;

  if (status === "loading") {
    return (
      <>
        <PageMeta title="Blog" description="A post by Akbar Noviandi." path={path} />
        <div className={statusContainer}>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Blog</h1>
          <p role="status" className="mt-4 text-sm text-muted">
            Loading post.
          </p>
        </div>
      </>
    );
  }

  if (status === "error") {
    return (
      <>
        <PageMeta title="Blog" description="A post by Akbar Noviandi." path={path} />
        <div className={statusContainer}>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Blog</h1>
          <p role="alert" className="mt-4 text-sm">
            {error ?? "Could not load this post."}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-5">
            <Button variant="quiet" onClick={retry}>
              Try again
            </Button>
            <Link
              to="/blogs"
              className="text-sm underline decoration-line underline-offset-4 hover:decoration-ink"
            >
              Back to blogs
            </Link>
          </div>
        </div>
      </>
    );
  }

  if (status === "not-found" || !post) {
    return (
      <>
        <PageMeta
          title="Post not found"
          description="This post does not exist."
          path={path}
        />
        <div className={statusContainer}>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Post not found
          </h1>
          <p className="mt-4 text-sm text-muted">The post you opened does not exist.</p>
          <Link
            to="/blogs"
            className="mt-6 inline-flex min-h-11 items-center text-sm underline decoration-line underline-offset-4 hover:decoration-ink"
          >
            Back to blogs
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <PageMeta title={post.title} description={post.excerpt ?? post.title} path={path} />

      <article className="mx-auto w-full max-w-3xl px-5 pb-16 sm:px-8 sm:pb-24">
        <header className="pt-14 pb-10 sm:pt-20">
          <p className="font-mono text-xs text-muted">
            <Link to="/blogs" className="hover:text-ink">
              Blogs
            </Link>{" "}
            / {formatDate(post.created_at)}
          </p>
          <h1 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">
            {post.title}
          </h1>
          {post.excerpt ? (
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
              {post.excerpt}
            </p>
          ) : null}
        </header>

        <div className="prose prose-neutral max-w-none dark:prose-invert prose-headings:tracking-tight prose-a:text-accent prose-a:underline-offset-4 prose-pre:rounded-sm">
          <ReactMarkdown>{post.content}</ReactMarkdown>
        </div>
      </article>
    </>
  );
}
