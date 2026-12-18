import { Link } from "react-router";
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
        <Link className="user-row__name" to={`/profile/${user.username}`}>
          {user.displayName}
        </Link>
        <Link className="user-row__handle" to={`/profile/${user.username}`}>
          @{user.username}
        </Link>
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
