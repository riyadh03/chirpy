import { useState } from "react";
import type { ChangeEvent } from "react";
import type { Post } from "../types";

/*
 * Exercice 2.4
 *
 * Code qui ment :
 * const [results, setResults] = useState<Post[]>(posts);
 * setResults(posts.filter((post) => post.content.includes(query)));
 *
 * Question : pourquoi un nouveau post reçu du parent n'apparaît-il pas ?
 *
 * Solution : useState(posts) ne copie la prop qu'au premier rendu, et results
 * duplique une valeur qui peut être calculée depuis posts et query. On garde
 * uniquement query en état et on dérive les résultats à chaque rendu.
 */
interface SearchablePostsProps {
  posts: Post[];
}

export function SearchablePosts({ posts }: SearchablePostsProps) {
  const [query, setQuery] = useState("");

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    setQuery(event.target.value);
  }

  const normalizedQuery = query.trim().toLowerCase();
  const results = posts.filter((post) =>
    post.content.toLowerCase().includes(normalizedQuery),
  );

  return (
    <>
      <label htmlFor="post-search">Rechercher un post</label>
      <input id="post-search" value={query} onChange={handleChange} />
      <ul>
        {results.map((post) => (
          <li key={post.id}>{post.content}</li>
        ))}
      </ul>
    </>
  );
}
