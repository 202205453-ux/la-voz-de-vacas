import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { getStories } from "@/lib/news";
import { newspaper } from "@/data/news";

export const metadata = { title: "Edición impresa" };
export const dynamic = "force-dynamic";

export default async function EditionPage() {
  const stories = (await getStories()).filter((story) => story.page).sort((a, b) => a.page - b.page);
  return (
    <main className="edition-page page-shell">
      <div className="edition-intro">
        <div><p className="eyebrow">Vacas · 5 de diciembre de 2026</p><h1>Edición <em>impresa</em></h1></div>
        <div className="edition-meta"><p>{newspaper.course}</p><a className="button-primary" href="/edicion-vacas.pdf" download><Download size={16} /> Descargar PDF</a></div>
      </div>
      <div className="edition-cover">
        <a className="edition-cover-image" href="/edicion-vacas.pdf#page=1" target="_blank" rel="noreferrer">
          <Image src="/images/vacas/page-01.jpg" alt="Portada original de La Voz de Vacas" width={816} height={1056} sizes="(max-width: 800px) 95vw, 430px" />
        </a>
        <div className="edition-contents">
          <h2>Índice de noticias</h2>
          {stories.map((story) => <Link className="edition-line" href={`/noticias/${story.slug}`} key={story.id}>
            <span>Pág. {story.page}</span><strong>{story.title}</strong><ArrowUpRight size={16} />
          </Link>)}
        </div>
      </div>
      <section className="facsimile" aria-labelledby="facsimile-title">
        <div className="section-heading"><h2 id="facsimile-title">Las 16 páginas</h2></div>
        <div className="facsimile-grid">{Array.from({ length: 16 }, (_, i) => i + 1).map((page) => (
          <a href={`/edicion-vacas.pdf#page=${page}`} target="_blank" rel="noreferrer" key={page}>
            <Image src={`/images/vacas/page-${String(page).padStart(2, "0")}.jpg`}
              alt={`Página ${page} de La Voz de Vacas`} width={816} height={1056} sizes="(max-width: 600px) 42vw, 245px" />
            <span>Abrir página {page} <ArrowUpRight size={14} /></span>
          </a>
        ))}</div>
      </section>
    </main>
  );
}
