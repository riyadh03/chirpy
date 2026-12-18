// src/components/PostHeader.tsx
import { Link } from "react-router";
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
        <Link
          className="post-card__name"
          to={`/profile/${author.username}`}
        >
          {author.displayName}
        </Link>
        <span className="post-card__sub">@{author.username}</span>
      </div>
      <time className="post-card__sub" dateTime={createdAt}>
        {formatRelativeTime(createdAt)}
      </time>
    </header>
  );
}