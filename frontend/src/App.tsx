import { useState } from "react";
import { Feed } from "./components/Feed";
import { Header } from "./components/Header";
import { Layout } from "./components/Layout";
import { WhoToFollow } from "./components/WhoToFollow";
import { currentUser, users } from "./data/seed";
import { usePosts } from "./hooks/usePosts";

function App() {
  const [followingIds, setFollowingIds] = useState<string[]>([]);
  const suggestedUsers = users.filter((user) => user.id !== currentUser.id);
  const { posts, loading, error } = usePosts();

  function toggleFollow(userId: string) {
    setFollowingIds((previousIds) =>
      previousIds.includes(userId)
        ? previousIds.filter((id) => id !== userId)
        : [...previousIds, userId],
    );
  }

  if (loading) {
    return <p>Chargement…</p>;
  }

  if (error) {
    return <p role="alert">Erreur : {error.message}</p>;
  }

  return (
    <Layout
      header={<Header followingCount={followingIds.length} />}
      sidebar={
        <WhoToFollow
          users={suggestedUsers}
          followingIds={followingIds}
          onToggleFollow={toggleFollow}
        />
      }
    >
      <Feed posts={posts} />
    </Layout>
  );
}

export default App;