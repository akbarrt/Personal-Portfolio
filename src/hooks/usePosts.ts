import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { supabase } from "@/lib/supabase";
import type { Post } from "@/types";

const POST_COLUMNS = "id, slug, title, excerpt, content, created_at";

export type PostsStatus = "loading" | "success" | "error";

type PostsSnapshot = {
  posts: Post[];
  status: PostsStatus;
  error: string | null;
};

let snapshot: PostsSnapshot = {
  posts: [],
  status: "loading",
  error: null,
};
let started = false;
const listeners = new Set<() => void>();

function emit(next: PostsSnapshot) {
  snapshot = next;
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  return snapshot;
}

function start() {
  if (started) return;
  started = true;
  emit({ posts: snapshot.posts, status: "loading", error: null });

  if (!supabase) {
    emit({ posts: [], status: "error", error: "The blog is not configured." });
    return;
  }

  void (async () => {
    const { data, error } = await supabase
      .from("posts")
      .select(POST_COLUMNS)
      .eq("published", true)
      .order("created_at", { ascending: false })
      .returns<Post[]>();

    if (error) {
      emit({ posts: [], status: "error", error: "Could not load posts." });
      return;
    }

    emit({ posts: data ?? [], status: "success", error: null });
  })();
}

export function usePosts() {
  const state = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  useEffect(() => {
    start();
  }, []);

  const retry = useCallback(() => {
    started = false;
    start();
  }, []);

  return { ...state, retry };
}

export type PostStatus = "loading" | "success" | "not-found" | "error";

type PostSnapshot = {
  post: Post | null;
  status: PostStatus;
  error: string | null;
};

export function usePost(slug: string | undefined) {
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState<PostSnapshot>({
    post: null,
    status: "loading",
    error: null,
  });

  useEffect(() => {
    if (!slug) {
      setState({ post: null, status: "not-found", error: null });
      return;
    }

    const cached = snapshot.posts.find((post) => post.slug === slug);
    if (cached) {
      setState({ post: cached, status: "success", error: null });
      return;
    }

    if (!supabase) {
      setState({ post: null, status: "error", error: "The blog is not configured." });
      return;
    }

    let cancelled = false;
    setState({ post: null, status: "loading", error: null });

    void (async () => {
      const { data, error } = await supabase
        .from("posts")
        .select(POST_COLUMNS)
        .eq("slug", slug)
        .eq("published", true)
        .limit(1)
        .returns<Post[]>();

      if (cancelled) return;

      if (error) {
        setState({ post: null, status: "error", error: "Could not load this post." });
        return;
      }

      const post = data?.[0] ?? null;
      setState(
        post
          ? { post, status: "success", error: null }
          : { post: null, status: "not-found", error: null },
      );
    })();

    return () => {
      cancelled = true;
    };
  }, [slug, attempt]);

  const retry = useCallback(() => {
    setAttempt((value) => value + 1);
  }, []);

  return { ...state, retry };
}
