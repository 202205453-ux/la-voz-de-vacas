"use client";

import { useState, useSyncExternalStore, useTransition } from "react";
import { Bookmark } from "lucide-react";
import Link from "next/link";
import { setBookmark } from "@/app/guardadas/actions";
import type { NewsStory } from "@/data/news";
import { NewsCard } from "@/components/news-card";

const storageKey = "la-voz-de-vacas:guardadas";
const storageEvent = "vacas:bookmark-change";
function observe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(storageEvent, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(storageEvent, callback);
  };
}
function read() {
  try { return window.localStorage.getItem(storageKey) ?? "[]"; } catch { return "[]"; }
}
function storedSlugs(value: string): string[] {
  try {
    const parsed: unknown = JSON.parse(value);
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === "string") : [];
  } catch { return []; }
}
function useGuestBookmarks() {
  return storedSlugs(useSyncExternalStore(observe, read, () => "[]"));
}

export function BookmarkButton({ slug, signedIn, initial }: { slug: string; signedIn: boolean; initial: boolean }) {
  const guest = useGuestBookmarks();
  const [remote, setRemote] = useState(initial);
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");
  const saved = signedIn ? remote : guest.includes(slug);

  function change() {
    setError("");
    if (!signedIn) {
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(saved ? guest.filter((item) => item !== slug) : [...guest, slug]));
        window.dispatchEvent(new Event(storageEvent));
      } catch { setError("No se pudo guardar en este navegador."); }
      return;
    }
    startTransition(async () => {
      try {
        const result = await setBookmark(slug, !saved);
        if (result.error) setError(result.error);
        else setRemote(!saved);
      } catch { setError("No se pudo actualizar la lista. Intenta de nuevo."); }
    });
  }

  return <div className="bookmark-control"><button type="button" className="button-secondary" onClick={change} aria-pressed={saved} disabled={pending}>
    <Bookmark size={17} fill={saved ? "currentColor" : "none"} /> {saved ? "Quitar de guardadas" : "Guardar noticia"}
  </button>{error && <p className="form-message" role="alert">{error}</p>}</div>;
}

export function GuestBookmarks({ stories }: { stories: NewsStory[] }) {
  const slugs = useGuestBookmarks();
  const shown = stories.filter((story) => slugs.includes(story.slug));
  return <>
    <p>Tus noticias guardadas en este dispositivo. <Link className="text-link" href="/cuenta">Inicia sesión</Link> para guardar en tu cuenta.</p>
    {shown.length ? <div className="news-grid">{shown.map((story) => <NewsCard key={story.id} story={story} />)}</div>
      : <p className="empty-state">Todavía no tienes noticias guardadas. Usa «Guardar noticia» al abrir una nota.</p>}
  </>;
}
