import crypto from "node:crypto";
import { Router } from "express";
import { z } from "zod";
import { removePost, savePost } from "../data/database.js";
import { store } from "../data/store.js";
import { optionalAuth, requireAuth } from "../middleware/auth.js";
import { toPostView } from "../views.js";

const router = Router();

const createPostSchema = z.object({
  content: z
    .string()
    .trim()
    .min(1, "Le contenu ne peut pas être vide")
    .max(280, "Maximum 280 caractères"),
});

router.get("/", optionalAuth, (req, res) => {
  const posts = Array.from(store.posts.values())
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .map((p) => {
      const author = store.users.get(p.authorId);
      if (!author) {
        throw new Error(`auteur ${p.authorId} introuvable`);
      }
      return toPostView(p, author, req.auth?.sub);
    });
  res.json(posts);
});

router.get("/:id", optionalAuth, (req, res) => {
  const post = store.posts.get(req.params.id);
  if (!post) {
    res.status(404).json({ error: "Post introuvable" });
    return;
  }
  const author = store.users.get(post.authorId);
  if (!author) {
    res.status(500).json({ error: "Auteur manquant" });
    return;
  }
  res.json(toPostView(post, author, req.auth?.sub));
});

router.post("/", optionalAuth, requireAuth, (req, res) => {
  const parsed = createPostSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message ?? "Payload invalide" });
    return;
  }
  const authorId = req.auth!.sub;
  const author = store.users.get(authorId);
  if (!author) {
    res.status(401).json({ error: "Utilisateur introuvable" });
    return;
  }
  const post = {
    id: crypto.randomUUID(),
    authorId,
    content: parsed.data.content,
    createdAt: new Date().toISOString(),
    likedBy: [],
  };
  savePost(post);
  store.posts.set(post.id, post);
  res.status(201).json(toPostView(post, author, authorId));
});

router.patch("/:id", optionalAuth, requireAuth, (req, res) => {
  const post = store.posts.get(req.params.id);
  if (!post) {
    res.status(404).json({ error: "Post introuvable" });
    return;
  }
  if (post.authorId !== req.auth!.sub) {
    res.status(403).json({ error: "Vous ne pouvez modifier que vos propres posts" });
    return;
  }
  const parsed = createPostSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message ?? "Payload invalide" });
    return;
  }
  const author = store.users.get(post.authorId);
  if (!author) {
    res.status(500).json({ error: "Auteur manquant" });
    return;
  }
  const updatedPost = { ...post, content: parsed.data.content };
  savePost(updatedPost);
  store.posts.set(updatedPost.id, updatedPost);
  res.json(toPostView(updatedPost, author, req.auth!.sub));
});

router.delete("/:id", optionalAuth, requireAuth, (req, res) => {
  const post = store.posts.get(req.params.id);
  if (!post) {
    res.status(404).json({ error: "Post introuvable" });
    return;
  }
  if (post.authorId !== req.auth!.sub) {
    res.status(403).json({ error: "Vous ne pouvez supprimer que vos propres posts" });
    return;
  }
  removePost(post.id);
  store.posts.delete(post.id);
  res.status(204).end();
});

router.post("/:id/like", optionalAuth, requireAuth, (req, res) => {
  const post = store.posts.get(req.params.id);
  if (!post) {
    res.status(404).json({ error: "Post introuvable" });
    return;
  }
  const author = store.users.get(post.authorId);
  if (!author) {
    res.status(500).json({ error: "Auteur manquant" });
    return;
  }
  const userId = req.auth!.sub;
  const likedBy = post.likedBy.includes(userId)
    ? post.likedBy.filter((likedById) => likedById !== userId)
    : [...post.likedBy, userId];
  const updatedPost = { ...post, likedBy };
  savePost(updatedPost);
  store.posts.set(updatedPost.id, updatedPost);
  res.json(toPostView(updatedPost, author, userId));
});

export default router;
