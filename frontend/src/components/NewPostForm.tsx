import { useState } from "react";
import type { ChangeEvent, FormEvent, KeyboardEvent } from "react";
import { PostSchema, MAX_POST_LENGTH } from "../schemas/post";
import { Field } from "./Field";
import "./NewPostForm.css";

interface NewPostFormProps {
  onCreate: (content: string) => void;
  isPending: boolean;
  mutationError: string | null;
}

export function NewPostForm({
  onCreate,
  isPending,
  mutationError,
}: NewPostFormProps) {
  const [content, setContent] = useState("");
  const [validationError, setValidationError] = useState<string | null>(null);
  const error = validationError ?? mutationError;

  const remaining = MAX_POST_LENGTH - content.length;
  const counterClassName =
    remaining < 0
      ? "post-form__counter is-over"
      : remaining < 20
        ? "post-form__counter is-warning"
        : "post-form__counter";

  function handleChange(event: ChangeEvent<HTMLTextAreaElement>) {
    setContent(event.target.value);
    setValidationError(null);
  }

  function publishPost() {
    const result = PostSchema.safeParse({ content });

    if (!result.success) {
      setValidationError(result.error.issues[0]?.message ?? "Le contenu est invalide.");
      return;
    }

    onCreate(result.data.content);
    setContent("");
    setValidationError(null);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    publishPost();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
      event.preventDefault();
      publishPost();
    }
  }

  return (
    <form className="post-form" onSubmit={handleSubmit} noValidate>
      <Field
        id="new-post-content"
        label="Votre message"
        hint={`${MAX_POST_LENGTH} caractères maximum`}
        error={error}
      >
        <textarea
          id="new-post-content"
          className="post-form__textarea"
          value={content}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder="Qu'avez-vous en tête ?"
          aria-invalid={error !== null}
          aria-describedby={
            error !== null
              ? "new-post-content-hint new-post-content-error"
              : "new-post-content-hint"
          }
        />
      </Field>
      <div className="post-form__footer">
        <span className={counterClassName} aria-live="polite">
          {remaining}
        </span>
        <button
          className="btn btn--primary"
          type="submit"
          disabled={!content.trim() || isPending}
        >
          Poster
        </button>
      </div>
    </form>
  );
}
