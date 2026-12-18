import type { Post, User } from "../types.js";
import { loadPosts, loadUsers } from "./database.js";

export interface Store {
  users: Map<string, User>;
  usersByUsername: Map<string, string>;
  posts: Map<string, Post>;
}

export function createStore(): Store {
  const users = loadUsers();
  const posts = loadPosts();

  return {
    users: new Map(users.map((user) => [user.id, user])),
    usersByUsername: new Map(users.map((user) => [user.username, user.id])),
    posts: new Map(posts.map((post) => [post.id, post])),
  };
}

export const store = createStore();
