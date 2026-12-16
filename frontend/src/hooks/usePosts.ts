import { useEffect, useState } from "react";
import { apiFetch } from "../api/client";
import type { Post } from "../types";

export function usePosts(): {
  posts: Post[];
  loading: boolean;
  error: Error | null;
} {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const ctrl = new AbortController();

    apiFetch("/posts", { signal: ctrl.signal })
      .then((res) => res.json())
      .then((data: Post[]) => setPosts(data))
      .catch((err: unknown) => {
        const isAbortError =
          (err instanceof Error && err.name === "AbortError") ||
          (typeof err === "object" &&
            err !== null &&
            "name" in err &&
            err.name === "AbortError");

        if (!isAbortError) {
          setError(err instanceof Error ? err : new Error(String(err)));
        }
      })
      .finally(() => {
        if (!ctrl.signal.aborted) {
          setLoading(false);
        }
      });

    return () => ctrl.abort();
  }, []);

  return { posts, loading, error };
}