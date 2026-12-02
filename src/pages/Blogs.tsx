import { Link } from "react-router-dom";
import { PageMeta } from "@/components/PageMeta";
import { Button } from "@/components/ui/Button";
import { PageIntro } from "@/components/ui/PageIntro";
import { formatDate } from "@/lib/formatDate";
import { usePosts } from "@/hooks/usePosts";

export function Blogs() {
  const { posts, status, error, retry } = usePosts();

  return (
    <>
      <PageMeta title="Blogs" description="Posts by Akbar Noviandi." path="/blogs" />

      <PageIntro title="Blogs" />

      <div className="mx-auto w-full max-w-3xl px-5 pb-16 sm:px-8 sm:pb-24">
        {status === "loading" ? (
          <p role="status" className="text-sm text-muted">
            Loading posts.
          </p>
        ) : null}

        {status === "error" ? (
          <div>
            <p role="alert" className="text-sm">
              {error ?? "Could not load posts."}
            </p>
            <Button variant="quiet" className="mt-4" onClick={retry}>
              Try again
            </Button>
          </div>
        ) : null}

        {status === "success" && posts.length === 0 ? (
          <p className="text-sm text-muted">No posts yet.</p>
        ) : null}

        {status === "success" && posts.length > 0 ? (
          <ul className="border-t border-line">
            {posts.map((post) => (
              <li key={post.id} className="border-b border-line py-6">
                <article>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                    <h2 className="text-lg font-medium">
                      <Link
                        to={`/blogs/${post.slug}`}
                        className="underline decoration-line underline-offset-4 hover:decoration-accent"
                      >
                        {post.title}
                      </Link>
                    </h2>
                    <time
                      dateTime={post.created_at}
                      className="font-mono text-xs text-muted"
                    >
                      {formatDate(post.created_at)}
                    </time>
                  </div>

                  {post.excerpt ? (
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                      {post.excerpt}
                    </p>
                  ) : null}
                </article>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </>
  );
}
