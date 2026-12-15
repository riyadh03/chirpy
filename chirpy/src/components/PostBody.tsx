// src/components/PostBody.tsx
interface PostBodyProps {
  content: string;
}

export function PostBody({ content }: PostBodyProps) {
  return <p className="post-card__content">{content}</p>;
}