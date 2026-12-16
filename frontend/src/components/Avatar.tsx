// src/components/Avatar.tsx
import "./Avatar.css";
import type { User } from "../types";

interface AvatarProps {
  user: User;
  size?: number;
}

export function Avatar({ user, size = 48 }: AvatarProps) {
  const initials = user.displayName
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2);

  return (
    <span className="avatar avatar--initials" style={{ width: size, height: size }} aria-hidden="true">
      {initials}
    </span>
  );
}