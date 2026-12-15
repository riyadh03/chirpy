import { useState } from "react";

/*
 * Exercice 2.7
 *
 * Code qui ment : {todos.map((todo, index) => <li key={index}>…</li>)}
 *
 * Question : que se passe-t-il si on supprime la première tâche ?
 *
 * Solution : les index changent après la suppression. React peut alors
 * réutiliser le mauvais élément et conserver la valeur non contrôlée de son
 * input. Une clé fondée sur l'identifiant stable désigne toujours la même tâche.
 */
interface Todo {
  id: string;
  text: string;
}

export function Todos() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: "a", text: "Apprendre React" },
    { id: "b", text: "Finir le TP" },
    { id: "c", text: "Se reposer" },
  ]);

  function remove(id: string) {
    setTodos((previousTodos) =>
      previousTodos.filter((todo) => todo.id !== id),
    );
  }

  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>
          <input aria-label={`Tâche : ${todo.text}`} defaultValue={todo.text} />
          <button type="button" onClick={() => remove(todo.id)}>
            Supprimer
          </button>
        </li>
      ))}
    </ul>
  );
}
