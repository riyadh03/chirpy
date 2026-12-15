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
    <header className="post-header">
      <Avatar user={author} size={48} />
      <div className="post-header__identity">
        <strong className="post-header__name">{author.displayName}</strong>
        <span className="post-header__username">@{author.username}</span>
      </div>
      <time className="post-header__time" dateTime={createdAt}>
        {formatRelativeTime(createdAt)}
      </time>
    </header>
  );
}