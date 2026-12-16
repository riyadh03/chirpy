import type { User } from "../types";
import { Avatar } from "./Avatar";

interface UserSuggestionProps {
  user: User;
  isFollowing: boolean;
  onToggleFollow: (userId: string) => void;
}

export function UserSuggestion({
  user,
  isFollowing,
  onToggleFollow,
}: UserSuggestionProps) {
  return (
    <li className="user-row">
      <Avatar user={user} size={40} />
      <div className="user-row__meta">
        <strong className="user-row__name">{user.displayName}</strong>
        <span className="user-row__handle">@{user.username}</span>
      </div>
      <button
        className="btn btn--outline btn--sm"
        type="button"
        aria-pressed={isFollowing}
        onClick={() => onToggleFollow(user.id)}
      >
        {isFollowing ? "Suivi" : "Suivre"}
      </button>
    </li>
  );
}
