import { useState } from "react";

/*
 * Exercice 2.3
 *
 * Code qui ment :
 * like.byMe = !like.byMe;
 * like.count += like.byMe ? 1 : -1;
 * setLike(like);
 *
 * Question : pourquoi le clic ne met-il pas toujours l'affichage à jour ?
 *
 * Solution : modifier l'objet mute l'état et conserve la même référence.
 * React ne détecte donc pas de nouvelle valeur. On crée un nouvel objet à
 * partir de l'état précédent.
 */
export function LikeButton() {
  const [like, setLike] = useState({ count: 0, byMe: false });

  function toggle() {
    setLike((prev) => ({
      byMe: !prev.byMe,
      count: prev.byMe ? prev.count - 1 : prev.count + 1,
    }));
  }

  return (
    <button type="button" aria-pressed={like.byMe} onClick={toggle}>
      {like.byMe ? "♥" : "♡"} {like.count}
    </button>
  );
}
