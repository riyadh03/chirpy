import "./SuggestionList.css";
import type { User } from "../types";
import { UserSuggestion } from "./UserSuggestion";

interface WhoToFollowProps {
  users: User[];
}

export function WhoToFollow({ users }: WhoToFollowProps) {
  return (
    <section className="suggestions" aria-labelledby="suggestions-title">
      <h2 className="suggestions__title" id="suggestions-title">
        Qui suivre
      </h2>
      <ul className="suggestions__list">
        {users.map((user) => (
          <UserSuggestion key={user.id} user={user} />
        ))}
      </ul>
    </section>
  );
}
