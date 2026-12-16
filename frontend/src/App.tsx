import { useState } from "react";
import { Feed } from "./components/Feed";
import { Header } from "./components/Header";
import { Layout } from "./components/Layout";
import { NewPostForm } from "./components/NewPostForm";
import { WhoToFollow } from "./components/WhoToFollow";
import { currentUser, posts as initialPosts, users } from "./data/seed";
import type { Post } from "./types";

function App() {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [followingIds, setFollowingIds] = useState<string[]>([]);
  const suggestedUsers = users.filter((user) => user.id !== currentUser.id);

  function toggleLike(postId: string) {
    setPosts((previousPosts) =>
      previousPosts.map((post) => {
        if (post.id !== postId) {
          return post;
        }

        const likedByMe = !post.likedByMe;
        return {
          ...post,
          likedByMe,
          likes: post.likes + (likedByMe ? 1 : -1),
        };
      }),
    );
  }

  function handleCreate(content: string) {
    const newPost: Post = {
      id: crypto.randomUUID(),
      kind: "text",
      author: currentUser,
      content,
      createdAt: new Date().toISOString(),
      likes: 0,
      comments: 0,
      likedByMe: false,
    };

    setPosts((previousPosts) => [newPost, ...previousPosts]);
  }

  function toggleFollow(userId: string) {
    setFollowingIds((previousIds) =>
      previousIds.includes(userId)
        ? previousIds.filter((id) => id !== userId)
        : [...previousIds, userId],
    );
  }

  function deletePost(postId: string) {
    setPosts((previousPosts) =>
      previousPosts.filter((post) => post.id !== postId),
    );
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
      <NewPostForm onCreate={handleCreate} />
      <Feed
        posts={posts}
        currentUserId={currentUser.id}
        onToggleLike={toggleLike}
        onDeletePost={deletePost}
      />
    </Layout>
  );
}

export default App;