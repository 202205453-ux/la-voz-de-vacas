"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { categories, placements, statuses, tableFor, uploadPhoto, type EditorialKind } from "@/lib/editorial";
import type { FormState } from "@/lib/form-state";
import { fold, mediaBucket, safeLink } from "@/lib/media";
import { editorialAccess } from "@/lib/session";

export async function saveEditorial(kind: EditorialKind, id: string | null, _state: FormState, form: FormData): Promise<FormState> {
  const { client, user, editor } = await editorialAccess();
  if (!client || !user || !editor) return { error: "Necesitas una sesión con acceso editorial. Tus campos siguen en el formulario." };
  if (!Object.hasOwn(tableFor, kind)) return { error: "Tipo de publicación inválido." };

  const read = (field: string) => String(form.get(field) ?? "").trim();
  const title = read("title");
  const status = read("status");
  const imageAlt = read("image_alt");
  if (!title || title.length > 180 || !Object.hasOwn(statuses, status) || imageAlt.length > 180) {
    return { error: "Revisa el título, estado y descripción de la imagen." };
  }
  const table = tableFor[kind];
  const { data: previous, error: previousError } = id
    ? await client.from(table).select("status,image_url").eq("id", id).single()
    : { data: null, error: null };
  if (previousError) return { error: "La publicación ya no está disponible para editar." };
  const existing = previous as { status: string; image_url: string | null } | null;
  const fields: Record<string, unknown> = { title, status, image_alt: imageAlt || null, updated_at: new Date().toISOString() };

  if (kind === "noticias") {
    const category = read("category");
    const excerpt = read("excerpt");
    const body = read("body");
    const page = read("page_number");
    if (!categories.includes(category) || (page && (!/^\d{1,2}$/.test(page) || Number(page) < 1 || Number(page) > 16))
      || !excerpt || excerpt.length > 500 || !body || body.length > 30000 || read("kicker").length > 80) {
      return { error: "Completa la sección, la entradilla y el texto. La página impresa, si corresponde, debe estar entre 1 y 16." };
    }
    Object.assign(fields, { category, excerpt, body, page_number: page ? Number(page) : null,
      kicker: read("kicker") || null, featured: form.get("featured") === "on",
      read_time: `${Math.max(1, Math.ceil(body.split(/\s+/).length / 210))} min` });
    if (!id || (status === "published" && existing?.status !== "published")) fields.published_at = new Date().toISOString();
    if (!id) {
      const slug = fold(title).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      fields.slug = slug || crypto.randomUUID();
    }
  } else {
    const message = read("message");
    const rawHref = read("href");
    const href = safeLink(rawHref);
    const placement = read("placement");
    if (!message || message.length > 600 || rawHref.length > 800 || (rawHref && !href) || !Object.hasOwn(placements, placement)) {
      return { error: "Completa el mensaje y la ubicación. El enlace debe ser una ruta del periódico o una dirección http(s)."}; 
    }
    Object.assign(fields, { message, href, placement });
  }

  const file = form.get("image");
  const hasNewImage = file instanceof File && file.size > 0;
  if (hasNewImage && !imageAlt) return { error: "Escribe una breve descripción de la foto." };
  let uploadedPath: string | undefined;
  if (hasNewImage) {
    const upload = await uploadPhoto(client, user.id, file);
    if ("error" in upload) return { error: upload.error };
    uploadedPath = upload.path;
    fields.image_url = upload.url;
  } else if (form.get("remove_image") === "on") {
    fields.image_url = null;
    fields.image_alt = null;
  } else if (!existing?.image_url) {
    fields.image_alt = null;
  }

  const write = id ? client.from(table).update(fields).eq("id", id) : client.from(table).insert(fields);
  const { error } = await write.select("id").single();
  if (error) {
    if (uploadedPath) await client.storage.from(mediaBucket).remove([uploadedPath]);
    if (error.code === "23505") return { error: "Ya existe una noticia con ese título. Edita la existente o cambia el título." };
    return { error: "Supabase no confirmó el guardado. Revisa el acceso editorial y vuelve a intentarlo." };
  }

  revalidatePath("/", "layout");
  redirect(kind === "noticias" ? "/admin?guardado=1" : "/admin?tab=anuncios&guardado=1");
}
