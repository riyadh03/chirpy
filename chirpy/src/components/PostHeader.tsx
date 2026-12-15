// src/components/PostHeader.tsx
import { Avatar } from "./Avatar";
import type { User } from "../types";
import { formatRelativeTime } from "../utils/date";

interface PostHeaderProps {
  author: User;
  createdAt: string;
}

export function PostHeader({ author, createdAt }: PostHeaderProps) {
  return (
    <header className="post-card__header">
      <Avatar user={author} size={48} />
      <div className="post-card__meta">
        <strong className="post-card__name">{author.displayName}</strong>
        <span className="post-card__sub">@{author.username}</span>
      </div>
      <time className="post-card__sub" dateTime={createdAt}>
        {formatRelativeTime(createdAt)}
      </time>
    </header>
  );
}