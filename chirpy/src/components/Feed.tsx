import "./Feed.css";
import type { Post } from "../types";
import { PostCard } from "./PostCard";

interface FeedProps {
  posts: Post[];
  onToggleLike: (postId: string) => void;
}

export function Feed({ posts, onToggleLike }: FeedProps) {
  if (posts.length === 0) {
    return (
      <section className="feed-empty" aria-label="Fil d’actualité">
        <h2 className="feed-empty__title">Aucun post pour l'instant.</h2>
      </section>
    );
  }

  return (
    <section className="feed" aria-label="Fil d’actualité">
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          onToggleLike={() => onToggleLike(post.id)}
        />
      ))}
    </section>
  );
}
