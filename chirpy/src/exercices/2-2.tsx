/*
 * Exercice 2.2
 *
 * Code qui ment :
 * <button onClick={onDelete(id)}>Supprimer</button>
 *
 * Question : que signale TypeScript et que ferait cette expression sans lui ?
 *
 * Solution : l'appel retourne void, alors que onClick attend une fonction.
 * L'appel se ferait pendant le rendu et supprimerait l'élément tout de suite.
 * Une fonction fléchée reporte l'appel au clic.
 */
interface TodoItemProps {
  id: string;
  text: string;
  onDelete: (id: string) => void;
}

export function TodoItem({ id, text, onDelete }: TodoItemProps) {
  return (
    <li>
      {text}
      <button type="button" onClick={() => onDelete(id)}>
        Supprimer
      </button>
    </li>
  );
}
