"use server";

import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/session";

export async function setBookmark(slug: string, save: boolean) {
  const { client, user } = await getSession();
  if (!client || !user) return { error: "Vuelve a iniciar sesión para guardar esta noticia." };
  if (!/^[a-z0-9-]{1,180}$/.test(slug) || typeof save !== "boolean") return { error: "Noticia inválida." };
  const { error } = save
    ? await client.from("reader_bookmarks").insert({ article_slug: slug })
    : await client.from("reader_bookmarks").delete().eq("user_id", user.id).eq("article_slug", slug);
  if (error && !(save && error.code === "23505")) return { error: "No se pudo actualizar el guardado. Revisa la conexión e inténtalo de nuevo." };
  revalidatePath("/guardadas");
  return { error: null };
}
