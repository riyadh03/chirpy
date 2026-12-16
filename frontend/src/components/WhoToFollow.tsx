import "./SuggestionList.css";
import type { User } from "../types";
import { UserSuggestion } from "./UserSuggestion";

interface WhoToFollowProps {
  users: User[];
  followingIds: string[];
  onToggleFollow: (userId: string) => void;
}

export function WhoToFollow({
  users,
  followingIds,
  onToggleFollow,
}: WhoToFollowProps) {
  return (
    <section className="suggestions" aria-labelledby="suggestions-title">
      <h2 className="suggestions__title" id="suggestions-title">
        Qui suivre
      </h2>
      <ul className="suggestions__list">
        {users.map((user) => (
          <UserSuggestion
            key={user.id}
            user={user}
            isFollowing={followingIds.includes(user.id)}
            onToggleFollow={onToggleFollow}
          />
        ))}
      </ul>
    </section>
  );
}
