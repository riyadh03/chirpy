// src/components/PostCard.tsx
import "./PostCard.css";
import { PostActions } from "./PostActions";
import { PostBody } from "./PostBody";
import { PostHeader } from "./PostHeader";
import { PostImageBody } from "./PostImageBody";
import type { Post } from "../types";

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  return (
    <article className="post-card">
      <PostHeader author={post.author} createdAt={post.createdAt} />
      {/* Le discriminant garantit que imageUrl n'est lu que sur un post image. */}
      {post.kind === "image" ? (
        <div className="post-card__body">
          <PostBody content={post.content} />
          <PostImageBody imageUrl={post.imageUrl} alt={post.content} />
        </div>
      ) : (
        <PostBody content={post.content} />
      )}
      <PostActions likes={post.likes} comments={post.comments} />
    </article>
  );
}