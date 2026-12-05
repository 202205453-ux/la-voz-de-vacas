import Link from "next/link";
import { ArrowUpRight, Megaphone, Newspaper, Plus } from "lucide-react";
import { LoginForm } from "@/components/login-form";
import { signOut } from "@/app/cuenta/actions";
import { editorialAccess } from "@/lib/session";
import { statuses, tableFor, type EditorialRecord } from "@/lib/editorial";

export default async function Admin({ searchParams }: { searchParams: Promise<{ tab?: string; guardado?: string }> }) {
  const { client, user, editor, unavailable } = await editorialAccess();
  const query = await searchParams;
  const kind = query.tab === "anuncios" ? "anuncios" : "noticias";
  if (!user || !client) return <main className="page-shell service-page"><div className="form-panel">
    <p className="eyebrow">Redacción</p><h1>Panel editorial</h1><LoginForm mode="editor" />
  </div></main>;

  if (!editor) return <main className="page-shell service-page"><div className="form-panel">
    <h1>Panel editorial</h1>
    <p>{unavailable ? "Falta habilitar la configuración editorial en Supabase." : "Esta cuenta tiene acceso de lector. Solicita el acceso editorial al responsable del periódico."}</p>
    <Link className="read-link" href="/cuenta">Ir a mi cuenta <ArrowUpRight size={15} /></Link>
    <form action={signOut}><button className="button-secondary">Cerrar sesión</button></form>
  </div></main>;

  const { data, error } = await client.from(tableFor[kind]).select("*").order("updated_at", { ascending: false });
  const rows = (data ?? []) as EditorialRecord[];
  return (
    <main className="page-shell service-page">
      <p className="eyebrow">Redacción</p><h1>Panel editorial</h1>
      <div className="editor-toolbar">
        <nav aria-label="Panel editorial">
          <Link href="/admin" aria-current={kind === "noticias" ? "page" : undefined}><Newspaper size={17} /> Noticias</Link>
          <Link href="/admin?tab=anuncios" aria-current={kind === "anuncios" ? "page" : undefined}><Megaphone size={17} /> Anuncios</Link>
        </nav>
        <Link className="button-primary" href={`/admin/${kind}/nueva`}><Plus size={17} /> {kind === "noticias" ? "Nueva noticia" : "Nuevo anuncio"}</Link>
      </div>
      {query.guardado === "1" && <p className="form-message success" role="status">Cambios guardados.</p>}
      {error && <p className="form-message" role="alert">No pudimos cargar las publicaciones. Revisa la conexión con Supabase.</p>}
      {!error && !rows.length && <p className="empty-state">Todavía no hay publicaciones en esta sección.</p>}
      <ul className="editor-list">{rows.map((record) => <li key={record.id}>
        <div><strong>{record.title}</strong><small>{statuses[record.status]}{record.category && ` · ${record.category}`}</small></div>
        <Link className="button-secondary" href={`/admin/${kind}/${record.id}`}>Editar<span className="sr-only"> {record.title}</span></Link>
      </li>)}</ul>
    </main>
  );
}
