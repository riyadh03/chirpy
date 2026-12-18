import { useParams } from "react-router";
import { Feed } from "../components/Feed";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import { usePosts } from "../hooks/usePosts";
import { useToggleLike } from "../hooks/useToggleLike";
import "./ProfilePage.css";

export function ProfilePage() {
  const { username } = useParams();
  const { user } = useAuth();
  const { data: posts = [], isPending, error } = usePosts();
  const toggleLike = useToggleLike();
  const profilePosts = posts.filter((post) => post.author.username === username);
  const profileUser = profilePosts[0]?.author;
  const totalLikes = profilePosts.reduce((total, post) => total + post.likes, 0);

  if (isPending) {
    return <p role="status">Chargement du profil…</p>;
  }
  if (error) {
    return <p role="alert">Erreur : {error.message}</p>;
  }

  return (
    <Layout header={<Header />}>
      <section className="profile-page">
        <h2 className="profile-page__title">
          {profileUser?.displayName ?? `@${username ?? ""}`}
        </h2>
        {profileUser && <p className="profile-page__handle">@{profileUser.username}</p>}
        {profileUser?.bio && <p className="profile-page__bio">{profileUser.bio}</p>}
        <p className="profile-page__stats">
          {profilePosts.length} post{profilePosts.length === 1 ? "" : "s"} ·{" "}
          {totalLikes} j’aime reçus
        </p>
      </section>
      {profilePosts.length === 0 ? (
        <p className="profile-page__empty">Aucun post pour l’instant.</p>
      ) : (
        <Feed
          posts={profilePosts}
          currentUserId={user?.id ?? ""}
          onToggleLike={(postId) => toggleLike.mutate(postId)}
        />
      )}
    </Layout>
  );
}
