import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { EditorialForm } from "@/components/editorial-form";
import { editorialAccess } from "@/lib/session";
import { tableFor, type EditorialRecord } from "@/lib/editorial";

export default async function EditPage({ params }: { params: Promise<{ kind: string; id: string }> }) {
  const { kind, id } = await params;
  if (kind !== "noticias" && kind !== "anuncios") notFound();
  const { client, editor } = await editorialAccess();
  if (!client || !editor) redirect("/admin");

  let record: EditorialRecord | undefined;
  if (id !== "nueva") {
    if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
    const { data } = await client.from(tableFor[kind]).select("*").eq("id", id).maybeSingle();
    if (!data) notFound();
    record = data as EditorialRecord;
  }
  return <main className="page-shell service-page"><div className="form-panel editor-panel">
    <Link className="read-link" href={kind === "anuncios" ? "/admin?tab=anuncios" : "/admin"}>← Volver al panel</Link>
    <h1>{record ? "Editar publicación" : kind === "noticias" ? "Nueva noticia" : "Nuevo anuncio"}</h1>
    <EditorialForm kind={kind} record={record} />
  </div></main>;
}
