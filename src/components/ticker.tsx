"use client";

import Link from "next/link";
import { useState } from "react";
import { Pause, Play } from "lucide-react";

type Headline = { slug: string; title: string };

export function Ticker({ items }: { items: Headline[] }) {
  const [paused, setPaused] = useState(false);
  if (!items.length) return null;
  return <div className="ticker" aria-label="Titulares de la edición">
    <span className="ticker-label">Titulares</span>
    <div className="ticker-window">
      <div className="ticker-track" data-paused={paused}>
        <div>{items.map((item) => <Link key={item.slug} href={`/noticias/${item.slug}`}>{item.title}</Link>)}</div>
        <div aria-hidden="true">{items.map((item) => <Link tabIndex={-1} key={item.slug} href={`/noticias/${item.slug}`}>{item.title}</Link>)}</div>
      </div>
    </div>
    <button type="button" className="ticker-toggle" onClick={() => setPaused(!paused)} aria-label={paused ? "Reanudar titulares" : "Pausar titulares"}>
      {paused ? <Play size={15} /> : <Pause size={15} />}
    </button>
  </div>;
}
