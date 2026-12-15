import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { PostSchema, MAX_POST_LENGTH } from "../schemas/post";
import "./NewPostForm.css";

interface NewPostFormProps {
  onCreate: (content: string) => void;
}

export function NewPostForm({ onCreate }: NewPostFormProps) {
  const [content, setContent] = useState("");
  const [error, setError] = useState<string | null>(null);

  const remaining = MAX_POST_LENGTH - content.length;
  const counterClassName =
    remaining < 0
      ? "post-form__counter is-over"
      : remaining < 20
        ? "post-form__counter is-warning"
        : "post-form__counter";

  function handleChange(event: ChangeEvent<HTMLTextAreaElement>) {
    setContent(event.target.value);
    setError(null);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = PostSchema.safeParse({ content });

    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Le contenu est invalide.");
      return;
    }

    onCreate(result.data.content);
    setContent("");
    setError(null);
  }

  return (
    <form className="post-form" onSubmit={handleSubmit} noValidate>
      <label className="sr-only" htmlFor="new-post-content">
        Qu'avez-vous en tête ?
      </label>
      <textarea
        id="new-post-content"
        className="post-form__textarea"
        value={content}
        onChange={handleChange}
        placeholder="Qu'avez-vous en tête ?"
        aria-invalid={error !== null}
        aria-describedby={error !== null ? "new-post-error" : undefined}
      />
      {error !== null && (
        <p className="post-form__error" id="new-post-error" role="alert">
          {error}
        </p>
      )}
      <div className="post-form__footer">
        <span className={counterClassName} aria-live="polite">
          {remaining}
        </span>
        <button className="btn btn--primary" type="submit" disabled={!content.trim()}>
          Poster
        </button>
      </div>
    </form>
  );
}
