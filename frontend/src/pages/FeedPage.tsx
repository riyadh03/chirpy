import { useState } from "react";
import { Feed } from "../components/Feed";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";
import { NewPostForm } from "../components/NewPostForm";
import { WhoToFollow } from "../components/WhoToFollow";
import { useAuth } from "../context/AuthContext";
import { users } from "../data/seed";
import { useCreatePost } from "../hooks/useCreatePost";
import { usePosts } from "../hooks/usePosts";
import { useToggleLike } from "../hooks/useToggleLike";
import "./FeedPage.css";

export function FeedPage() {
  const [followingIds, setFollowingIds] = useState<string[]>([]);
  const { user } = useAuth();
  const suggestedUsers = users.filter(
    (suggestedUser) => suggestedUser.username !== user?.username,
  );
  const { data: posts = [], isPending, error } = usePosts();
  const createPost = useCreatePost();
  const toggleLike = useToggleLike();

  function toggleFollow(userId: string) {
    setFollowingIds((previousIds) =>
      previousIds.includes(userId)
        ? previousIds.filter((id) => id !== userId)
        : [...previousIds, userId],
    );
  }

  function handleCreate(content: string) {
    createPost.mutate(content);
  }

  function handleToggleLike(postId: string) {
    toggleLike.mutate(postId);
  }

  if (isPending) {
    return <p role="status">Chargement…</p>;
  }

  if (error) {
    return <p role="alert">Erreur : {error.message}</p>;
  }

  return (
    <Layout
      header={<Header />}
      sidebar={
        <WhoToFollow
          users={suggestedUsers}
          followingIds={followingIds}
          onToggleFollow={toggleFollow}
        />
      }
    >
      <p className="feed-page__following">
        Vous suivez {followingIds.length} comptes
      </p>
      <NewPostForm
        onCreate={handleCreate}
        isPending={createPost.isPending}
        mutationError={createPost.error?.message ?? null}
      />
      <Feed
        posts={posts}
        currentUserId={user?.id ?? ""}
        onToggleLike={handleToggleLike}
      />
    </Layout>
  );
}
