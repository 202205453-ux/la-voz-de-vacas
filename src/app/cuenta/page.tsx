import Link from "next/link";
import { Bookmark, CheckCircle2, UserRound } from "lucide-react";
import { LoginForm } from "@/components/login-form";
import { ActionForm } from "@/components/action-form";
import { signOut, updateName } from "@/app/cuenta/actions";
import { editorialAccess, getDisplayName } from "@/lib/session";

export default async function Account({ searchParams }: { searchParams: Promise<{ modo?: string; confirmacion?: string; cuenta?: string }> }) {
  const { user, editor } = await editorialAccess();
  const query = await searchParams;
  const register = query.modo === "registro";
  const displayName = getDisplayName(user?.user_metadata);
  return <main className="page-shell service-page"><div className="form-panel">
    <UserRound className="service-icon" aria-hidden="true" />
    <p className="eyebrow">Lectores</p>
    <h1>{user ? "Mi cuenta" : register ? "Crear cuenta" : "Iniciar sesión"}</h1>
    {user ? <>
      {query.cuenta === "creada" && <p className="form-message success account-created" role="status">
        <CheckCircle2 size={19} aria-hidden="true" /> <span><strong>Cuenta creada.</strong> Ya iniciaste sesión.</span>
      </p>}
      <p>{displayName ? `Hola, ${displayName}.` : "Agrega tu nombre para personalizar tu cuenta."} <small>{user.email}</small></p>
      <ActionForm action={updateName} label="Guardar nombre"><label>Nombre<input name="name" autoComplete="name" required maxLength={80} defaultValue={displayName} /></label></ActionForm>
      <div className="account-links">
        <Link className="button-secondary" href="/guardadas"><Bookmark size={16} /> Mis guardadas</Link>
        {editor && <Link className="button-primary" href="/admin">Panel editorial</Link>}
        <form action={signOut}><button className="button-secondary">Cerrar sesión</button></form>
      </div>
    </> : <>
      <p>Guarda noticias en tu cuenta para leerlas desde cualquier dispositivo.</p>
      {query.confirmacion === "error" && <p className="form-message" role="alert">El enlace de confirmación no es válido o venció. Intenta iniciar sesión con tu cuenta.</p>}
      <nav className="account-links" aria-label="Opciones de acceso">
        <Link className="button-secondary" aria-current={!register ? "page" : undefined} href="/cuenta">Iniciar sesión</Link>
        <Link className="button-secondary" aria-current={register ? "page" : undefined} href="/cuenta?modo=registro">Crear cuenta</Link>
      </nav>
      <LoginForm key={String(register)} mode={register ? "register" : "login"} />
      <Link className="read-link editor-access" href="/admin">Acceso para la redacción →</Link>
    </>}
  </div></main>;
}
