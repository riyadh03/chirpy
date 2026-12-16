import { useState } from "react";
import "./Feed.css";
import type { Post } from "../types";
import type { SortMode } from "./FeedToolbar";
import { FeedToolbar } from "./FeedToolbar";
import { PostCard } from "./PostCard";

interface FeedProps {
  posts: Post[];
  currentUserId: string;
  onToggleLike: (postId: string) => void;
  onDeletePost: (postId: string) => void;
}

export function Feed({
  posts,
  currentUserId,
  onToggleLike,
  onDeletePost,
}: FeedProps) {
  const [query, setQuery] = useState("");
  const [sortMode, setSortMode] = useState<SortMode>("recent");
  const normalizedQuery = query.trim().toLowerCase();
  const filteredPosts = normalizedQuery
    ? posts.filter((post) =>
        post.content.toLowerCase().includes(normalizedQuery),
      )
    : posts;
  const sortedPosts = [...filteredPosts].sort((first, second) =>
    sortMode === "recent"
      ? Date.parse(second.createdAt) - Date.parse(first.createdAt)
      : second.likes - first.likes,
  );

  return (
    <>
      <FeedToolbar
        query={query}
        onQueryChange={setQuery}
        sortMode={sortMode}
        onSortModeChange={setSortMode}
      />
      {sortedPosts.length === 0 ? (
        <section className="feed-empty" aria-label="Fil d’actualité">
          <h2 className="feed-empty__title">
            {normalizedQuery
              ? `Aucun post ne contient « ${query.trim()} ».`
              : "Aucun post pour l'instant."}
          </h2>
        </section>
      ) : (
        <section className="feed" aria-label="Fil d’actualité">
          {sortedPosts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              currentUserId={currentUserId}
              onToggleLike={() => onToggleLike(post.id)}
              onDelete={() => onDeletePost(post.id)}
            />
          ))}
        </section>
      )}
    </>
  );
}
