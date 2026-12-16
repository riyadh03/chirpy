import type { Post, User } from "../types";

const alice: User = {
  id: "u-1",
  username: "alice",
  displayName: "Alice Martin",
  avatarUrl: "",
  bio: "Dev front-end.",
};

const bob: User = {
  id: "u-2",
  username: "bob",
  displayName: "Bob Diallo",
  avatarUrl: "",
  bio: "Data engineer, café serré.",
};

// Ce troisième profil sert aux suggestions et ajoute un nouvel auteur au fil.
const charlie: User = {
  id: "u-3",
  username: "charlie",
  displayName: "Charlie Nguyen",
  avatarUrl: "",
  bio: "Photographe et amateur de randonnée.",
};

export const currentUser: User = alice;

export const users: User[] = [alice, bob, charlie];

export const posts: Post[] = [
  {
    id: "p-1",
    kind: "text",
    author: alice,
    content: "Premier post sur Chirpy !",
    createdAt: "2026-12-14T08:30:00Z",
    likes: 42,
    comments: 3,
    likedByMe: true,
  },
  {
    id: "p-2",
    kind: "text",
    author: bob,
    content: "JSX, c'est juste du JavaScript.",
    createdAt: "2026-12-14T09:10:00Z",
    likes: 7,
    comments: 0,
    likedByMe: false,
  },
  {
    id: "p-3",
    kind: "text",
    author: charlie,
    content: "Petite pause au grand air avant de reprendre le code.",
    createdAt: "2026-12-14T10:25:00Z",
    likes: 18,
    comments: 2,
    likedByMe: false,
  },
  {
    id: "p-4",
    kind: "image",
    author: charlie,
    content: "Un peu de couleur dans le fil aujourd'hui.",
    imageUrl: "/chirpy-landscape.svg",
    createdAt: "2026-12-14T11:40:00Z",
    likes: 31,
    comments: 5,
    likedByMe: true,
  },
  {
    id: "p-5",
    kind: "text",
    author: alice,
    content: "Un composant, une responsabilité. Le feed prend forme !",
    createdAt: "2026-12-14T13:05:00Z",
    likes: 12,
    comments: 1,
    likedByMe: false,
  },
];