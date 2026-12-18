import { useState } from "react";
import type { FormEvent } from "react";
import "./PostCard.css";
import { Field } from "./Field";
import { PostActions } from "./PostActions";
import { PostBody } from "./PostBody";
import { PostHeader } from "./PostHeader";
import { PostSchema } from "../schemas/post";
import { useDeletePost } from "../hooks/useDeletePost";
import { useUpdatePost } from "../hooks/useUpdatePost";
import type { Post } from "../types";

interface PostCardProps {
  post: Post;
  isOwnPost: boolean;
  onToggleLike: () => void;
}

export function PostCard({ post, isOwnPost, onToggleLike }: PostCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [content, setContent] = useState(post.content);
  const [editError, setEditError] = useState<string | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const updatePost = useUpdatePost();
  const deletePost = useDeletePost();

  function startEditing() {
    setContent(post.content);
    setEditError(null);
    setIsEditing(true);
  }

  function cancelEditing() {
    setContent(post.content);
    setEditError(null);
    setIsEditing(false);
  }

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = PostSchema.safeParse({ content });
    if (!parsed.success) {
      setEditError(parsed.error.issues[0]?.message ?? "Le contenu est invalide.");
      return;
    }

    setEditError(null);
    try {
      await updatePost.mutateAsync({ postId: post.id, content: parsed.data.content });
      setIsEditing(false);
    } catch (error: unknown) {
      setEditError(
        error instanceof Error ? error.message : "La modification a échoué.",
      );
    }
  }

  async function handleDelete() {
    setDeleteError(null);
    try {
      await deletePost.mutateAsync(post.id);
    } catch (error: unknown) {
      setDeleteError(
        error instanceof Error ? error.message : "La suppression a échoué.",
      );
    }
  }

  return (
    <article className="post-card">
      <PostHeader author={post.author} createdAt={post.createdAt} />
      {isEditing ? (
        <form className="post-card__edit" onSubmit={handleSave} noValidate>
          <Field
            id={`edit-post-${post.id}`}
            label="Modifier votre post"
            error={editError}
          >
            <textarea
              id={`edit-post-${post.id}`}
              className="post-card__textarea"
              value={content}
              onChange={(event) => {
                setContent(event.target.value);
                setEditError(null);
              }}
              maxLength={280}
              aria-invalid={editError !== null}
            />
          </Field>
          <div className="post-card__manage">
            <button
              className="btn btn--primary btn--sm"
              type="submit"
              disabled={updatePost.isPending}
            >
              {updatePost.isPending ? "Enregistrement…" : "Enregistrer"}
            </button>
            <button
              className="btn btn--ghost btn--sm"
              type="button"
              onClick={cancelEditing}
              disabled={updatePost.isPending}
            >
              Annuler
            </button>
          </div>
        </form>
      ) : (
        <>
          <PostBody content={post.content} />
          <PostActions
            likes={post.likes}
            liked={post.likedByMe}
            onToggleLike={onToggleLike}
          />
          {isOwnPost && (
            <div className="post-card__manage">
              <button
                className="btn btn--outline btn--sm"
                type="button"
                onClick={startEditing}
              >
                Modifier
              </button>
              <button
                className="btn btn--ghost btn--sm"
                type="button"
                onClick={handleDelete}
                disabled={deletePost.isPending}
              >
                {deletePost.isPending ? "Suppression…" : "Supprimer"}
              </button>
              {deleteError && <p role="alert">{deleteError}</p>}
            </div>
          )}
        </>
      )}
    </article>
  );
}