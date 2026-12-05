import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { NewsStory } from "@/data/news";

export function NewsCard({ story }: { story: NewsStory }) {
  return (
    <article className="news-card">
      <Link href={`/noticias/${story.slug}`} className="news-image-wrap" tabIndex={-1} aria-hidden="true">
        <Image src={story.image} alt="" fill sizes="(max-width: 650px) 100vw, (max-width: 990px) 50vw, 390px" className="news-image" />
      </Link>
      <div className="news-card-body">
        <div className="eyebrow-row"><span>{story.category}</span><span className="read-time">{story.readTime} de lectura</span></div>
        <h3><Link href={`/noticias/${story.slug}`}>{story.title}</Link></h3>
        <p>{story.excerpt}</p>
        <Link href={`/noticias/${story.slug}`} className="read-link" aria-label={`Leer ${story.title}`}>Leer nota <ArrowUpRight size={15} /></Link>
      </div>
    </article>
  );
}
