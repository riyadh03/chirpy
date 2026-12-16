import type { ReactNode } from "react";
import "./Field.css";

interface FieldProps {
  label: string;
  children: ReactNode;
  id?: string;
  hint?: string;
  error?: string | null;
}

export function Field({ label, children, id, hint, error }: FieldProps) {
  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>
        {label}
      </label>
      {children}
      {hint && (
        <p className="field__hint" id={id ? `${id}-hint` : undefined}>
          {hint}
        </p>
      )}
      {error && (
        <p className="field__error" id={id ? `${id}-error` : undefined} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
