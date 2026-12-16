import { useState } from "react";

/*
 * Exercice 2.8
 *
 * Code qui ment : chaque compteur possède son propre état, donc Sum ne peut
 * pas lire les deux valeurs pour calculer leur somme.
 *
 * Question : où placer l'état partagé par les deux compteurs ?
 *
 * Solution : l'état monte dans leur ancêtre commun. Counter reçoit une valeur
 * et un callback ; la somme est calculée directement, sans état supplémentaire.
 */
interface CounterProps {
  value: number;
  onInc: () => void;
}

function Counter({ value, onInc }: CounterProps) {
  return (
    <button type="button" onClick={onInc}>
      {value}
    </button>
  );
}

export function LiftedCounters() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);

  return (
    <>
      <Counter value={a} onInc={() => setA((previous) => previous + 1)} />
      <Counter value={b} onInc={() => setB((previous) => previous + 1)} />
      <p>Somme : {a + b}</p>
    </>
  );
}
