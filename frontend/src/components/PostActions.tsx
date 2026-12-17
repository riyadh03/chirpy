import "./PostActions.css";

interface PostActionsProps {
  likes: number;
  liked: boolean;
  onToggleLike: () => void;
}

export function PostActions({ likes, liked, onToggleLike }: PostActionsProps) {
  return (
    <footer className="post-actions">
      <button
        className="post-actions__btn"
        type="button"
        aria-label={liked ? "Retirer le j'aime" : "Aimer"}
        aria-pressed={liked}
        onClick={onToggleLike}
      >
        <span aria-hidden="true">♡</span>
        <span>{likes}</span>
      </button>
    </footer>
  );
}
