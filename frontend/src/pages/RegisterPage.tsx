import { useState } from "react";
import type { FormEvent } from "react";
import { z } from "zod";
import { Link, Navigate, useNavigate } from "react-router";
import { Field } from "../components/Field";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import "./AuthPage.css";

const RegisterSchema = z.object({
  username: z
    .string()
    .trim()
    .min(3, "Au moins 3 caractères")
    .max(20, "Au plus 20 caractères")
    .regex(/^[a-z0-9_]+$/i, "Lettres, chiffres et underscore uniquement"),
  displayName: z
    .string()
    .trim()
    .min(1, "Le nom affiché est requis")
    .max(40, "40 caractères maximum"),
  password: z.string().min(6, "Au moins 6 caractères"),
});

type RegisterValues = z.infer<typeof RegisterSchema>;
type RegisterField = keyof RegisterValues;

export function RegisterPage() {
  const { register, status } = useAuth();
  const navigate = useNavigate();
  const [values, setValues] = useState<RegisterValues>({
    username: "",
    displayName: "",
    password: "",
  });
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<RegisterField, string>>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  function updateField(field: RegisterField, value: string) {
    setValues((previous) => ({ ...previous, [field]: value }));
    setFieldErrors((previous) => ({ ...previous, [field]: undefined }));
    setServerError(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerError(null);

    const result = RegisterSchema.safeParse(values);
    if (!result.success) {
      setFieldErrors({
        username: result.error.issues.find((issue) => issue.path[0] === "username")?.message,
        displayName: result.error.issues.find((issue) => issue.path[0] === "displayName")?.message,
        password: result.error.issues.find((issue) => issue.path[0] === "password")?.message,
      });
      return;
    }

    setFieldErrors({});
    setPending(true);
    try {
      await register(
        result.data.username,
        result.data.password,
        result.data.displayName,
      );
      navigate("/feed", { replace: true });
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Erreur inattendue");
    } finally {
      setPending(false);
    }
  }

  if (status === "loading") {
    return <p role="status">Vérification de la session…</p>;
  }
  if (status === "authed") {
    return <Navigate to="/feed" replace />;
  }

  return (
    <Layout header={<Header />}>
      <section className="auth-page">
        <h2 className="auth-page__title">Créer un compte</h2>
        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <Field label="Identifiant" id="register-username" error={fieldErrors.username}>
            <input
              className="auth-form__input"
              id="register-username"
              name="username"
              autoComplete="username"
              value={values.username}
              onChange={(event) => updateField("username", event.target.value)}
              aria-invalid={Boolean(fieldErrors.username)}
              aria-describedby={fieldErrors.username ? "register-username-error" : undefined}
            />
          </Field>
          <Field label="Nom affiché" id="register-display-name" error={fieldErrors.displayName}>
            <input
              className="auth-form__input"
              id="register-display-name"
              name="displayName"
              autoComplete="name"
              value={values.displayName}
              onChange={(event) => updateField("displayName", event.target.value)}
              aria-invalid={Boolean(fieldErrors.displayName)}
              aria-describedby={fieldErrors.displayName ? "register-display-name-error" : undefined}
            />
          </Field>
          <Field label="Mot de passe" id="register-password" error={fieldErrors.password}>
            <input
              className="auth-form__input"
              id="register-password"
              name="password"
              type="password"
              autoComplete="new-password"
              value={values.password}
              onChange={(event) => updateField("password", event.target.value)}
              aria-invalid={Boolean(fieldErrors.password)}
              aria-describedby={fieldErrors.password ? "register-password-error" : undefined}
            />
          </Field>
          {serverError && <p className="auth-form__error" role="alert">{serverError}</p>}
          <button className="btn btn--primary" type="submit" disabled={pending}>
            {pending ? "Création…" : "Créer mon compte"}
          </button>
        </form>
        <p className="auth-page__footer">
          Déjà un compte ? <Link to="/login">Se connecter</Link>
        </p>
      </section>
    </Layout>
  );
}
