import Image from "next/image";
import { saveEditorial } from "@/app/admin/actions";
import { ActionForm } from "@/components/action-form";
import { categories, placements, statuses, type EditorialKind, type EditorialRecord } from "@/lib/editorial";
import { safeImage } from "@/lib/media";

export function EditorialForm({ kind, record }: { kind: EditorialKind; record?: EditorialRecord }) {
  const news = kind === "noticias";
  const image = safeImage(record?.image_url);
  return (
    <ActionForm action={saveEditorial.bind(null, kind, record?.id ?? null)} label="Guardar cambios">
      <label>Título<input name="title" maxLength={180} required defaultValue={record?.title} /></label>
      {news ? <>
        <div className="form-columns">
          <label>Sección<select name="category" defaultValue={record?.category ?? "Comunidad"}>{categories.map((c) => <option key={c}>{c}</option>)}</select></label>
          <label>Página impresa (opcional)<input name="page_number" type="number" min={1} max={16} defaultValue={record?.page_number ?? undefined} /></label>
        </div>
        <label>Cintillo (opcional)<input name="kicker" maxLength={80} defaultValue={record?.kicker ?? ""} /></label>
        <label>Entradilla<textarea name="excerpt" rows={3} maxLength={500} defaultValue={record?.excerpt} required /></label>
        <label>Texto de la noticia<textarea name="body" rows={12} maxLength={30000} defaultValue={record?.body} required /><small>Deja una línea en blanco entre párrafos.</small></label>
        <label className="check-label"><input type="checkbox" name="featured" defaultChecked={record?.featured} /> Destacar en portada</label>
      </> : <>
        <label>Mensaje<textarea name="message" rows={4} maxLength={600} defaultValue={record?.message} required /></label>
        <label>Ubicación<select name="placement" defaultValue={record?.placement ?? "home"}>{Object.entries(placements).map(([value, name]) => <option key={value} value={value}>{name}</option>)}</select></label>
        <label>Enlace (opcional)<input name="href" maxLength={800} placeholder="https://…" defaultValue={record?.href ?? ""} /></label>
      </>}
      {image && <div className="editor-image">
        <Image src={image} alt={record?.image_alt ?? ""} width={180} height={110} />
        <label className="check-label"><input type="checkbox" name="remove_image" /> Quitar la imagen actual</label>
      </div>}
      <label>{image ? "Cambiar imagen" : "Imagen (opcional)"}<input type="file" name="image" accept="image/jpeg,image/png,image/webp" /><small>JPG, PNG o WebP, hasta 3 MB. Las imágenes del panel se alojan en un depósito público.</small></label>
      <label>Descripción de la imagen<input name="image_alt" maxLength={180} defaultValue={record?.image_alt ?? ""} /></label>
      <label>Estado<select name="status" defaultValue={record?.status ?? "draft"}>{Object.entries(statuses).map(([value, name]) => <option key={value} value={value}>{name}</option>)}</select></label>
    </ActionForm>
  );
}
