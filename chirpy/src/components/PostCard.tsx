// src/components/PostCard.tsx
import "./PostCard.css";
import { PostActions } from "./PostActions";
import { PostBody } from "./PostBody";
import { PostHeader } from "./PostHeader";
import { PostImageBody } from "./PostImageBody";
import type { Post } from "../types";

interface PostCardProps {
  post: Post;
  onToggleLike: () => void;
}

export function PostCard({ post, onToggleLike }: PostCardProps) {
  return (
    <article className="post-card">
      <PostHeader author={post.author} createdAt={post.createdAt} />
      {/* Le discriminant garantit que imageUrl n'est lu que sur un post image. */}
      <PostBody content={post.content} />
      {post.kind === "image" && (
        <PostImageBody imageUrl={post.imageUrl} alt={post.content} />
      )}
      <PostActions
        likes={post.likes}
        comments={post.comments}
        liked={post.likedByMe}
        onToggleLike={onToggleLike}
      />
    </article>
  );
}