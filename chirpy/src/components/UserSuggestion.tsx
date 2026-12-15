import type { User } from "../types";
import { Avatar } from "./Avatar";

interface UserSuggestionProps {
  user: User;
}

export function UserSuggestion({ user }: UserSuggestionProps) {
  return (
    <li className="user-row">
      <Avatar user={user} size={40} />
      <div className="user-row__meta">
        <strong className="user-row__name">{user.displayName}</strong>
        <span className="user-row__handle">@{user.username}</span>
      </div>
      <button className="btn btn--outline btn--sm" type="button">
        Suivre
      </button>
    </li>
  );
}
