import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { AnnouncementCard } from "@/components/announcement-card";
import { FloatingAd } from "@/components/floating-ad";
import { HeadlineCarousel } from "@/components/headline-carousel";
import { NewsCard } from "@/components/news-card";
import { Ticker } from "@/components/ticker";
import { StoryRail } from "@/components/story-rail";
import { StartupLoader } from "@/components/startup-loader";
import { newspaper } from "@/data/news";
import { sampleAdvertisements } from "@/data/sample-advertisements";
import { getAnnouncements, getStories } from "@/lib/news";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <Suspense fallback={<main aria-busy="true"><StartupLoader pending /></main>}>
      <FrontPage />
    </Suspense>
  );
}

async function FrontPage() {
  const [stories, announcements] = await Promise.all([getStories(), getAnnouncements()]);
  const opening = [
    "vacas-tierra-de-lagunas-y-paisajes-por-descubrir",
    "represa-vacas-kuchu-chiwalaki",
    "santa-barbara-festividad-que-reune-fe-y-costumbres",
    "papa-ganaderia-y-trabajo-del-campo-sostienen-la-economia",
  ];
  const highlights = [...stories.filter((story) => story.featured), ...stories.filter((story) => !story.featured)].slice(0, 4);
  const sidebar = opening.slice(1).flatMap((slug) => {
    const story = stories.find((item) => item.slug === slug);
    return story ? [story] : [];
  });
  const readings = stories.filter((story) => ["Cultura", "Ambiente", "Historia", "Turismo"].includes(story.category));
  const frontAds = announcements.filter((ad) => ad.placement === "home" || ad.placement === "both");
  const latest = stories.filter((story) => !sidebar.includes(story) && story.category !== "Portada").slice(0, 9);

  return (
    <main className="vacas-front">
      <Ticker items={highlights.map(({ slug, title }) => ({ slug, title }))} />
      <div className="page-shell">
        <div className="front-heading">
          <h1>Portada</h1>
          <p>{newspaper.edition}</p>
        </div>
        <div className="front-grid">
          <HeadlineCarousel slides={highlights} />
          <aside className="front-sidebar">
            <h2>En esta edición</h2>
            <ul className="front-briefs">
              {sidebar.map((story) => <li key={story.slug}>
                <Link href={`/noticias/${story.slug}`}>
                  <div className="brief-photo"><Image src={story.image} alt="" fill sizes="88px" /></div>
                  <div><p className="eyebrow">{story.category}</p><h3>{story.title}</h3></div>
                </Link>
              </li>)}
            </ul>
            <Link className="print-panel print-edition-link" href="/edicion">
              <Image src="/images/vacas/page-01.jpg" alt="" width={95} height={123} sizes="95px" />
              <div>
                <span className="eyebrow"><BookOpen size={15} aria-hidden="true" /> Edición impresa</span>
                <strong>La Voz de Vacas</strong>
                <span className="read-link">Ver las 16 páginas <ArrowUpRight size={15} /></span>
              </div>
            </Link>
          </aside>
        </div>

        <AnnouncementCard announcement={sampleAdvertisements.tourism} sample banner action="Ver la guía de turismo" />
        {readings.length > 1 && <StoryRail title="Cultura, paisaje y memoria">
          {readings.map((story) => <NewsCard story={story} key={story.id} />)}
        </StoryRail>}
        <section className="front-content" id="historias">
          <div className="section-heading"><h2>Historias de Vacas</h2><Link href="/buscar">Ver todas <ArrowUpRight size={16} /></Link></div>
          <div className="paper-grid with-ads">
            <div className="news-grid">{latest.map((story) => <NewsCard story={story} key={story.id} />)}
              {!latest.length && <p className="empty-state">Pronto encontrarás nuevas historias de Vacas.</p>}
            </div>
            <div className="announcement-stack">
              {frontAds.map((ad) => <AnnouncementCard key={ad.id} announcement={ad} />)}
              <AnnouncementCard announcement={sampleAdvertisements.food} sample action="Descubrir el plato" />
            </div>
          </div>
        </section>
      </div>
      {frontAds[0] && <FloatingAd ad={frontAds[0]} />}
    </main>
  );
}
