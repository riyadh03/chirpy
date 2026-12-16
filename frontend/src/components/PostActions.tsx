import "./PostActions.css";

interface PostActionsProps {
  likes: number;
  liked: boolean;
}

export function PostActions({ likes, liked }: PostActionsProps) {
  return (
    <footer className="post-actions">
      <button
        className="post-actions__btn"
        type="button"
        aria-label={liked ? "Retirer le j'aime" : "Aimer"}
        aria-pressed={liked}
        disabled
      >
        <span aria-hidden="true">♡</span>
        <span>{likes}</span>
      </button>
    </footer>
  );
}
