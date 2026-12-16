// src/components/PostCard.tsx
import "./PostCard.css";
import { PostActions } from "./PostActions";
import { PostBody } from "./PostBody";
import { PostHeader } from "./PostHeader";
import type { Post } from "../types";

interface PostCardProps {
  post: Post;
  currentUserId: string;
  onToggleLike: () => void;
  onDelete: () => void;
}

export function PostCard({
  post,
  currentUserId,
  onToggleLike,
  onDelete,
}: PostCardProps) {
  return (
    <article className="post-card">
      <PostHeader author={post.author} createdAt={post.createdAt} />
      <PostBody content={post.content} />
      <PostActions
        likes={post.likes}
        liked={post.likedByMe}
        onToggleLike={onToggleLike}
        canDelete={post.author.id === currentUserId}
        onDelete={onDelete}
      />
    </article>
  );
}