import { Search } from "lucide-react";
import { NewsCard } from "@/components/news-card";
import { getStories } from "@/lib/news";
import { categories } from "@/lib/editorial";
import { fold } from "@/lib/media";

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string; seccion?: string }> }) {
  const [params, stories] = await Promise.all([searchParams, getStories()]);
  const q = typeof params.q === "string" ? params.q.trim().slice(0, 120) : "";
  const section = typeof params.seccion === "string" ? params.seccion : "";
  const words = fold(q).split(/\s+/).filter(Boolean);
  const results = stories.filter((story) => {
    if (section && story.category !== section) return false;
    const text = fold([story.title, story.excerpt, story.category, ...story.body].join(" "));
    return words.every((word) => text.includes(word));
  });
  return <main className="page-shell service-page">
    <p className="eyebrow">Archivo del periódico</p><h1>{section || "Buscar noticias"}</h1>
    <form className="search-form" action="/buscar">
      <label>Palabras clave<input name="q" type="search" maxLength={120} defaultValue={q} placeholder="Ejemplo: Santa Bárbara" /></label>
      <label>Sección<select name="seccion" defaultValue={section}><option value="">Todas las secciones</option>{categories.map((category) => <option key={category}>{category}</option>)}</select></label>
      <button className="button-primary"><Search size={17} /> Buscar</button>
    </form>
    <p className="results-count">{results.length} {results.length === 1 ? "noticia" : "noticias"}{q ? ` para «${q}»` : ""}</p>
    {results.length ? <div className="news-grid">{results.map((story) => <NewsCard key={story.id} story={story} />)}</div>
      : <p className="empty-state">No encontramos noticias con esos filtros.</p>}
  </main>;
}
