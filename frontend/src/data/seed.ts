import type { Post, User } from "../types";

const alice: User = {
  id: "u-1",
  username: "alice",
  displayName: "Alice Martin",
  bio: "Dev front-end.",
  createdAt: "2026-01-15T10:00:00.000Z",
};

const bob: User = {
  id: "u-2",
  username: "bob",
  displayName: "Bob Diallo",
  bio: "Data engineer, café serré.",
  createdAt: "2026-01-15T10:00:00.000Z",
};

// Ce troisième profil sert aux suggestions et ajoute un nouvel auteur au fil.
const charlie: User = {
  id: "u-3",
  username: "charlie",
  displayName: "Charlie Nguyen",
  bio: "Photographe et amateur de randonnée.",
  createdAt: "2026-01-15T10:00:00.000Z",
};

export const currentUser: User = alice;

export const users: User[] = [alice, bob, charlie];

export const posts: Post[] = [
  {
    id: "p-1",
    author: alice,
    content: "Premier post sur Chirpy !",
    createdAt: "2026-12-14T08:30:00Z",
    likes: 42,
    likedByMe: true,
  },
  {
    id: "p-2",
    author: bob,
    content: "JSX, c'est juste du JavaScript.",
    createdAt: "2026-12-14T09:10:00Z",
    likes: 7,
    likedByMe: false,
  },
  {
    id: "p-3",
    author: charlie,
    content: "Petite pause au grand air avant de reprendre le code.",
    createdAt: "2026-12-14T10:25:00Z",
    likes: 18,
    likedByMe: false,
  },
  {
    id: "p-4",
    author: charlie,
    content: "Un peu de couleur dans le fil aujourd'hui.",
    createdAt: "2026-12-14T11:40:00Z",
    likes: 31,
    likedByMe: true,
  },
  {
    id: "p-5",
    author: alice,
    content: "Un composant, une responsabilité. Le feed prend forme !",
    createdAt: "2026-12-14T13:05:00Z",
    likes: 12,
    likedByMe: false,
  },
];