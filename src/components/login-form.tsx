import { authenticate } from "@/app/cuenta/actions";
import { ActionForm } from "@/components/action-form";

export function LoginForm({ mode }: { mode: "login" | "register" | "editor" }) {
  const registration = mode === "register";
  return (
    <ActionForm action={authenticate.bind(null, mode)} label={registration ? "Crear cuenta" : "Iniciar sesión"}
      pendingLabel={registration ? "Creando cuenta…" : "Iniciando sesión…"}>
      {registration && <label>Nombre<input name="name" autoComplete="name" required maxLength={80} /></label>}
      <label>Correo electrónico<input name="email" type="email" autoComplete="email" required /></label>
      <label>Contraseña<input name="password" type="password" autoComplete={registration ? "new-password" : "current-password"}
        minLength={registration ? 8 : undefined} required /></label>
    </ActionForm>
  );
}
