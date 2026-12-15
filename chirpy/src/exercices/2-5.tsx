import type { FormEvent } from "react";

/*
 * Exercice 2.5
 *
 * Code qui ment : un formulaire contrôlé garde le texte en état même si on
 * ne l'utilise qu'au moment de l'envoi.
 *
 * Question : comment le convertir en formulaire non contrôlé, et lequel choisir ?
 *
 * Solution : FormData lit le champ au submit grâce à son attribut name.
 * Le non contrôlé suffit ici ; un champ contrôlé devient utile si l'interface
 * doit réagir à la saisie avant l'envoi.
 */
export function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const content = String(formData.get("content") ?? "");
    console.log(content);
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="contact-content">Message</label>
      <input id="contact-content" name="content" />
      <button type="submit">OK</button>
    </form>
  );
}
