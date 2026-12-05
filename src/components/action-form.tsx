"use client";

import { startTransition, useActionState, type FormEvent, type ReactNode } from "react";
import { initialFormState, type FormState } from "@/lib/form-state";

export function ActionForm({ action, children, label, pendingLabel = "Procesando…", className = "publication-form" }: {
  action: (state: FormState, form: FormData) => Promise<FormState>;
  children: ReactNode;
  label: string;
  pendingLabel?: string;
  className?: string;
}) {
  const [state, dispatch, pending] = useActionState(action, initialFormState);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const data = new FormData(event.currentTarget);
    startTransition(() => dispatch(data));
  }
  return (
    <form action={dispatch} onSubmit={submit} className={className} aria-busy={pending}>
      {children}
      {state.error && <p className="form-message" role="alert">{state.error}</p>}
      {state.message && <p className="form-message success" role="status">{state.message}</p>}
      <button className="button-primary" type="submit" disabled={pending}>{pending ? pendingLabel : label}</button>
    </form>
  );
}
