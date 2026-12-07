import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, BookOpen } from "lucide-react";
import { notFound } from "next/navigation";
import { AnnouncementCard } from "@/components/announcement-card";
import { BookmarkButton } from "@/components/bookmarks";
import { NewsCard } from "@/components/news-card";
import { ShareArticle } from "@/components/share-article";
import { belongsToPrintEdition, getAnnouncements, getStories, getStory } from "@/lib/news";
import { photo, photoDescriptions, photoDetails, relatedPhotos, type PhotoDetails } from "@/data/edition-extras";
import { sampleAdvertisements } from "@/data/sample-advertisements";
import { getSession } from "@/lib/session";

type Props = { params: Promise<{ slug: string }> };

function PhotoCaption({ caption, credit, source }: PhotoDetails) {
  return (
    <figcaption className="photo-caption">
      <span className="photo-caption-text">{caption}</span>
      {(credit || source) && <span className="photo-attribution">
        {credit && <span><strong>Foto</strong> {credit}</span>}
        {source && <span><strong>Fuente</strong> {source}</span>}
      </span>}
    </figcaption>
  );
}

export async function generateMetadata({ params }: Props) {
  const story = await getStory((await params).slug);
  return story ? { title: story.title, description: story.excerpt } : {};
}

export default async function StoryPage({ params }: Props) {
  const { slug } = await params;
  const [stories, announcements, { client, user }] = await Promise.all([getStories(), getAnnouncements(), getSession()]);
  const story = stories.find((item) => item.slug === slug);
  if (!story) notFound();
  const fromPrint = belongsToPrintEdition(story);
  const bookmark = client && user && !story.archiveOnly ? await client.from("reader_bookmarks").select("article_slug")
    .eq("user_id", user.id).eq("article_slug", slug).maybeSingle() : null;
  const ad = announcements.find((item) => item.placement === "article" || item.placement === "both");
  const sampleAd = sampleAdvertisements.produce.href === `/noticias/${slug}`
    ? sampleAdvertisements.food : sampleAdvertisements.produce;
  const mainPhoto = photoDetails[story.image];
  const gallery = fromPrint ? (relatedPhotos[story.slug] ?? []).filter((name) => photo(name) !== story.image) : [];
  const related = [...stories.filter((item) => item.category === story.category && item.slug !== slug),
    ...stories.filter((item) => item.category !== story.category)].slice(0, 3);
  const variant = ["Historia", "Portada", "Editorial"].includes(story.category) ? "feature"
    : ["Cultura", "Turismo"].includes(story.category) ? "guide" : "report";

  return (
    <main className="page-shell article-page">
      <article className={`article-layout article-${variant}`}>
        <div className="article-topline">
          <Link href="/" className="read-link"><ArrowLeft size={15} /> Portada</Link>
          <Link href={{ pathname: "/buscar", query: { seccion: story.category } }} className="read-link">{story.category} <ArrowUpRight size={15} /></Link>
        </div>
        <div className="article-front">
          <header className="article-header">
            <p className="eyebrow">{story.kicker ?? story.category}</p>
            <h1>{story.title}</h1>
            <p className="dek">{story.excerpt}</p>
            <p className="article-byline">Redacción La Voz de Vacas <span>· {story.readTime} de lectura</span>
              {fromPrint && <time dateTime="2026-12-05"> · 5 de diciembre de 2026</time>}
            </p>
          </header>
          <figure className="article-hero">
            <div className={mainPhoto?.portrait ? "article-photo article-photo-portrait" : "article-photo"}>
              <Image src={story.image} alt={story.imageAlt ?? ""} fill preload sizes={mainPhoto?.portrait
                ? "(max-width: 680px) 85vw, 420px"
                : "(max-width: 800px) 100vw, 1080px"} />
            </div>
            {mainPhoto && <PhotoCaption {...mainPhoto} />}
          </figure>
        </div>
        <div className="article-body">
          <aside className="article-aside">
            {(!story.archiveOnly || !user) && <BookmarkButton key={slug} slug={slug} signedIn={Boolean(user)} initial={Boolean(bookmark?.data)} />}
            <ShareArticle title={story.title} />
            {story.page > 0 && <a className="read-link original-page" href={`/edicion-vacas.pdf#page=${story.page}`} target="_blank" rel="noreferrer">
              <BookOpen size={16} /> Página {story.page} del impreso <ArrowUpRight size={14} />
            </a>}
            {ad && <AnnouncementCard announcement={ad} />}
          </aside>
          <div className="article-copy">
            {story.body.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            {gallery.length > 0 && <section className="article-gallery" aria-labelledby="article-gallery-heading">
              <h2 id="article-gallery-heading">Imágenes de la edición</h2>
              <div className="article-gallery-grid">
                {gallery.map((name) => {
                  const src = photo(name);
                  const details = photoDetails[src];

                  return <figure key={name}>
                    <a href={src} className="gallery-image-link" target="_blank" rel="noreferrer">
                      <Image src={src} alt={photoDescriptions[name] ?? ""} fill
                        sizes="(max-width: 540px) 95vw, (max-width: 800px) 50vw, 325px" />
                      <ArrowUpRight size={16} aria-hidden="true" />
                      <span className="sr-only">Ampliar foto en otra pestaña</span>
                    </a>
                    {details && <PhotoCaption {...details} />}
                  </figure>;
                })}
              </div>
            </section>}
          </div>
        </div>
        <AnnouncementCard announcement={sampleAd} sample banner action="Conocer la historia" />
      </article>
      {related.length > 0 && <section className="article-related">
        <div className="section-heading"><h2>Sigue leyendo</h2></div>
        <div className="news-grid">{related.map((item) => <NewsCard story={item} key={item.id} />)}</div>
      </section>}
    </main>
  );
}
