import "./PostActions.css";

interface PostActionsProps {
  likes: number;
  comments: number;
}

export function PostActions({ likes, comments }: PostActionsProps) {
  return (
    <footer className="post-actions">
      <button className="post-actions__btn" type="button" aria-label={`${likes} j'aime`}>
        <span aria-hidden="true">♡</span>
        <span>{likes}</span>
      </button>
      <button
        className="post-actions__btn"
        type="button"
        aria-label={`${comments} commentaires`}
      >
        <span aria-hidden="true">◯</span>
        <span>{comments}</span>
      </button>
    </footer>
  );
}
