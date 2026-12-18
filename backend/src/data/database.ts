import Database from "better-sqlite3";
import { fileURLToPath } from "node:url";
import type { Post, User } from "../types.js";

const databasePath = fileURLToPath(new URL("../../chirpy.sqlite", import.meta.url));
const database = new Database(databasePath);

database.pragma("foreign_keys = ON");
database.pragma("journal_mode = WAL");
database.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    username TEXT NOT NULL COLLATE NOCASE UNIQUE,
    password_hash TEXT NOT NULL,
    display_name TEXT NOT NULL,
    bio TEXT NOT NULL,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS posts (
    id TEXT PRIMARY KEY,
    author_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS likes (
    post_id TEXT NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    PRIMARY KEY (post_id, user_id)
  );
`);

interface UserRow {
  id: string;
  username: string;
  password_hash: string;
  display_name: string;
  bio: string;
  created_at: string;
}

interface PostRow {
  id: string;
  author_id: string;
  content: string;
  created_at: string;
}

interface LikeRow {
  post_id: string;
  user_id: string;
}

export function loadUsers(): User[] {
  const rows = database
    .prepare("SELECT id, username, password_hash, display_name, bio, created_at FROM users")
    .all() as UserRow[];

  return rows.map((row) => ({
    id: row.id,
    username: row.username,
    passwordHash: row.password_hash,
    displayName: row.display_name,
    bio: row.bio,
    createdAt: row.created_at,
  }));
}

export function loadPosts(): Post[] {
  const rows = database
    .prepare("SELECT id, author_id, content, created_at FROM posts")
    .all() as PostRow[];
  const likes = database
    .prepare("SELECT post_id, user_id FROM likes ORDER BY rowid")
    .all() as LikeRow[];
  const likesByPost = new Map<string, string[]>();

  for (const like of likes) {
    const postLikes = likesByPost.get(like.post_id) ?? [];
    postLikes.push(like.user_id);
    likesByPost.set(like.post_id, postLikes);
  }

  return rows.map((row) => ({
    id: row.id,
    authorId: row.author_id,
    content: row.content,
    createdAt: row.created_at,
    likedBy: likesByPost.get(row.id) ?? [],
  }));
}

const saveUserStatement = database.prepare(`
  INSERT INTO users (id, username, password_hash, display_name, bio, created_at)
  VALUES (@id, @username, @passwordHash, @displayName, @bio, @createdAt)
  ON CONFLICT(id) DO UPDATE SET
    username = excluded.username,
    password_hash = excluded.password_hash,
    display_name = excluded.display_name,
    bio = excluded.bio,
    created_at = excluded.created_at
`);

export function saveUser(user: User): void {
  saveUserStatement.run(user);
}

const savePostTransaction = database.transaction((post: Post) => {
  database.prepare(`
    INSERT INTO posts (id, author_id, content, created_at)
    VALUES (@id, @authorId, @content, @createdAt)
    ON CONFLICT(id) DO UPDATE SET
      author_id = excluded.author_id,
      content = excluded.content,
      created_at = excluded.created_at
  `).run(post);

  database.prepare("DELETE FROM likes WHERE post_id = ?").run(post.id);
  const insertLike = database.prepare(
    "INSERT INTO likes (post_id, user_id) VALUES (?, ?)",
  );
  for (const userId of post.likedBy) {
    insertLike.run(post.id, userId);
  }
});

export function savePost(post: Post): void {
  savePostTransaction(post);
}

export function removePost(postId: string): void {
  database.prepare("DELETE FROM posts WHERE id = ?").run(postId);
}
