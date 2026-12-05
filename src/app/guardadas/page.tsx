import Link from "next/link";
import { GuestBookmarks } from "@/components/bookmarks";
import { NewsCard } from "@/components/news-card";
import { getStories } from "@/lib/news";
import { getSession } from "@/lib/session";

export default async function SavedPage() {
  const [{ client, user }, stories] = await Promise.all([getSession(), getStories()]);
  const result = client && user ? await client.from("reader_bookmarks").select("article_slug").eq("user_id", user.id) : null;
  const saved = new Set(result?.data?.map((row) => row.article_slug));
  const shown = stories.filter((story) => saved.has(story.slug));

  return <main className="page-shell service-page">
    <p className="eyebrow">Mi lectura</p><h1>Noticias guardadas</h1>
    {!user ? <GuestBookmarks stories={stories} /> : <>
      {result?.error && <p role="alert" className="form-message">Las noticias guardadas de tu cuenta no están disponibles en este momento.</p>}
      {!result?.error && !shown.length && <p className="empty-state">Todavía no tienes noticias guardadas en tu cuenta.</p>}
      {shown.length > 0 && <div className="news-grid">{shown.map((story) => <NewsCard key={story.id} story={story} />)}</div>}
    </>}
    <Link href="/" className="button-secondary">Volver a la portada</Link>
  </main>;
}
