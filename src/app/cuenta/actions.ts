"use server";

import { redirect, RedirectType } from "next/navigation";
import { revalidatePath } from "next/cache";
import type { FormState } from "@/lib/form-state";
import { getRegistrationSettings, getSession, sessionClient } from "@/lib/session";

export async function authenticate(mode: "login" | "register" | "editor", _state: FormState, form: FormData): Promise<FormState> {
  const client = await sessionClient();
  if (!client) return { error: "La conexión con Supabase no está configurada." };
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const password = String(form.get("password") ?? "");
  if (!email || !password) return { error: "Completa el correo y la contraseña." };

  if (mode === "register") {
    const name = String(form.get("name") ?? "").trim();
    if (!name || name.length > 80 || password.length < 8) return { error: "Escribe tu nombre y elige una contraseña de al menos 8 caracteres." };
    const settings = await getRegistrationSettings();
    if (!settings) return { error: "No pudimos comprobar el registro de lectores. Intenta de nuevo en unos minutos." };
    if (!settings.enabled || !settings.automatic) {
      return { error: "La creación de cuentas está temporalmente inactiva. Si ya tienes una cuenta, puedes iniciar sesión." };
    }

    const { data, error } = await client.auth.signUp({
      email, password,
      options: { data: { display_name: name } },
    });
    if (error?.code === "user_already_exists" || error?.code === "email_exists") {
      return { error: "Ya tienes una cuenta con ese correo. Ve a «Iniciar sesión»." };
    }
    if (error?.code === "weak_password") return { error: "Elige una contraseña más segura." };
    if (error?.status === 429) return { error: "Hubo demasiados intentos. Espera unos minutos y vuelve a probar." };
    if (error) return { error: "No pudimos registrar la cuenta. Revisa el correo y vuelve a intentarlo." };
    if (!data.session) return { error: "No pudimos iniciar tu sesión. Intenta entrar desde «Iniciar sesión»." };

    revalidatePath("/", "layout");
    redirect("/cuenta?cuenta=creada", RedirectType.replace);
  } else {
    const { error } = await client.auth.signInWithPassword({ email, password });
    if (error?.code === "email_not_confirmed") return { error: "Esta cuenta todavía está pendiente de activación. El equipo del periódico puede activarla desde Supabase." };
    if (error?.code === "invalid_credentials") return { error: "El correo o la contraseña son incorrectos." };
    if (error) return { error: "No se pudo iniciar sesión. Intenta de nuevo en unos minutos." };
  }
  revalidatePath("/", "layout");
  redirect(mode === "editor" ? "/admin" : "/cuenta");
}

export async function updateName(_state: FormState, form: FormData): Promise<FormState> {
  const { client, user } = await getSession();
  if (!client || !user) return { error: "Vuelve a iniciar sesión para guardar tu nombre." };
  const name = String(form.get("name") ?? "").trim();
  if (!name || name.length > 80) return { error: "Escribe un nombre de hasta 80 caracteres." };
  const { error } = await client.auth.updateUser({ data: { display_name: name } });
  if (error) return { error: "No se pudo actualizar el nombre." };
  revalidatePath("/", "layout");
  return { message: "Nombre actualizado." };
}

export async function signOut() {
  const client = await sessionClient();
  await client?.auth.signOut({ scope: "local" });
  revalidatePath("/", "layout");
  redirect("/cuenta");
}
