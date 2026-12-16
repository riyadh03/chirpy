import { useState } from "react";

/*
 * Exercice 2.1
 *
 * Code qui ment :
 * function addThree() {
 *   setCount(count + 1);
 *   setCount(count + 1);
 *   setCount(count + 1);
 * }
 *
 * Question : pourquoi ce code n'ajoute-t-il pas toujours 3 ?
 *
 * Solution : React regroupe ces mises à jour. Elles lisent toutes la même
 * valeur de count, donc la valeur n'augmente que de 1. La fonction de mise à
 * jour reçoit la valeur précédente de la file et l'incrémente à chaque fois.
 */
export default function Counter() {
  const [count, setCount] = useState(0);

  function addThree() {
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
  }

  return (
    <button type="button" onClick={addThree}>
      +3 ({count})
    </button>
  );
}
