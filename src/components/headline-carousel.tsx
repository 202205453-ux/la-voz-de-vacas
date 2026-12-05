"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import type { NewsStory } from "@/data/news";

type Slide = Pick<NewsStory, "slug" | "title" | "category" | "excerpt" | "image" | "imageAlt" | "readTime">;

export function HeadlineCarousel({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const carousel = useRef<HTMLElement>(null);
  const total = slides.length;
  useEffect(() => {
    if (paused || hovered || focused || total < 2) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = window.setInterval(() => {
      const frame = carousel.current?.getBoundingClientRect();
      if (frame && frame.top < window.innerHeight * .8 && frame.bottom > window.innerHeight * .25 &&
          !motion.matches && !document.hidden) {
        setIndex((previous) => (previous + 1) % total);
      }
    }, 8500);
    return () => window.clearInterval(timer);
  }, [paused, hovered, focused, total]);

  const slide = slides[index % total];
  if (!slide) return null;
  function move(by: number) {
    setPaused(true);
    setIndex((previous) => (previous + by + total) % total);
  }

  return <section ref={carousel} className="lead-carousel" aria-label="Noticias destacadas" aria-roledescription="carrusel"
    onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
    onFocus={() => setFocused(true)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false); }}
    onKeyDown={(event) => {
      if (total < 2 || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
      event.preventDefault();
      move(event.key === "ArrowLeft" ? -1 : 1);
    }}>
    <span className="sr-only" aria-live={paused ? "polite" : "off"}>{slide.title}</span>
    <article className="lead-slide" key={slide.slug}>
      <div className="lead-image">
        <Image src={slide.image} alt={slide.imageAlt ?? ""} fill preload={index === 0}
          loading={index === 0 ? undefined : "eager"} sizes="(max-width: 900px) 100vw, 850px" />
        {slide.category !== "Portada" && <span className="lead-tag">{slide.category}</span>}
      </div>
      <div className="lead-copy">
        <h2><Link href={`/noticias/${slide.slug}`}>{slide.title}</Link></h2>
        <p>{slide.excerpt}</p>
        <div className="lead-meta">
          <Link className="lead-link" href={`/noticias/${slide.slug}`}>Leer la noticia <ArrowUpRight size={17} /></Link>
          <span>{slide.readTime} de lectura</span>
        </div>
      </div>
    </article>
    {total > 1 && <div className="carousel-tools">
      <div className="carousel-dots">{slides.map((item, i) => <button key={item.slug} type="button" onClick={() => { setIndex(i); setPaused(true); }}
        aria-label={`Mostrar: ${item.title}`} aria-current={index % total === i ? "true" : undefined} />)}</div>
      <div className="carousel-buttons">
        <button type="button" onClick={() => move(-1)} aria-label="Titular anterior"><ArrowLeft size={18} /></button>
        <button type="button" className="carousel-pause" onClick={() => setPaused(!paused)} aria-label={paused ? "Reanudar carrusel" : "Pausar carrusel"}>{paused ? <Play size={16} /> : <Pause size={16} />}</button>
        <button type="button" onClick={() => move(1)} aria-label="Siguiente titular"><ArrowRight size={18} /></button>
      </div>
    </div>}
  </section>;
}
