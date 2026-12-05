import type { SupabaseClient } from "@supabase/supabase-js";
import { mediaBucket } from "@/lib/media";

export const categories = ["Portada", "Comunidad", "Demografía", "Historia", "Economía", "Cultura", "Ambiente", "Educación", "Municipal", "Turismo", "Editorial"];
export const statuses = { draft: "Borrador", published: "Publicada", archived: "Archivada" };
export const placements = { home: "Portada", article: "Noticias", both: "Portada y noticias" };
export const tableFor = { noticias: "articles", anuncios: "announcements" } as const;
export type EditorialKind = keyof typeof tableFor;
export type RecordStatus = keyof typeof statuses;

export type EditorialRecord = {
  id: string;
  title: string;
  slug?: string;
  status: RecordStatus;
  category?: string;
  excerpt?: string;
  body?: string;
  kicker?: string | null;
  page_number?: number | null;
  featured?: boolean;
  message?: string;
  href?: string | null;
  placement?: keyof typeof placements;
  image_url?: string | null;
  image_alt?: string | null;
};

const extensions = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" } as const;

export async function uploadPhoto(client: SupabaseClient, userId: string, file: File) {
  const extension = Object.hasOwn(extensions, file.type) ? extensions[file.type as keyof typeof extensions] : null;
  const bytes = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  const signature = String.fromCharCode(...bytes);
  const valid = extension === "jpg" ? bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255
    : extension === "png" ? [137, 80, 78, 71, 13, 10, 26, 10].every((byte, i) => bytes[i] === byte)
    : extension === "webp" && signature.startsWith("RIFF") && signature.slice(8) === "WEBP";
  if (!valid || file.size > 3 * 1024 * 1024) return { error: "Usa un archivo JPG, PNG o WebP de hasta 3 MB." };

  const path = `${userId}/${crypto.randomUUID()}.${extension}`;
  const storage = client.storage.from(mediaBucket);
  const { error } = await storage.upload(path, file, { contentType: file.type });
  if (error) return { error: "No se pudo subir la foto. Comprueba la configuración del depósito vacas-media." };
  return { path, url: storage.getPublicUrl(path).data.publicUrl };
}
