interface PostImageBodyProps {
  imageUrl: string;
  alt: string;
}

export function PostImageBody({ imageUrl, alt }: PostImageBodyProps) {
  return (
    <img className="post-card__image" src={imageUrl} alt={alt} loading="lazy" />
  );
}
