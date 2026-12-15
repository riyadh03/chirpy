import { z } from "zod";

/*
 * Exercice 2.9
 *
 * Question : comment valider le formulaire de contact et obtenir son type
 * TypeScript sans décrire ses champs deux fois ?
 *
 * Solution : le schéma Zod décrit les règles de validation ; z.infer en
 * déduit le type validé et z.input le type accepté en entrée.
 */
export const ContactSchema = z.object({
  email: z.email("Email invalide"),
  message: z.string().trim().min(10, "Au moins 10 caractères"),
  newsletter: z.boolean().default(false),
});

export type Contact = z.infer<typeof ContactSchema>;
export type ContactInput = z.input<typeof ContactSchema>;

// safeParse permet d'afficher les messages de validation sans lancer d'exception.
export const invalidContactExample = ContactSchema.safeParse({
  email: "pas-un-email",
  message: "court",
});
