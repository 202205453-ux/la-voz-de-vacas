"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Megaphone, X } from "lucide-react";
import type { Announcement } from "@/lib/news";

export function FloatingAd({ ad }: { ad: Announcement }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const key = `vacas:ad:${ad.id}`;
    try { if (window.sessionStorage.getItem(key)) return; } catch { return; }
    const timer = window.setTimeout(() => {
      try { window.sessionStorage.setItem(key, "1"); } catch { return; }
      setVisible(true);
    }, 2400);
    return () => window.clearTimeout(timer);
  }, [ad.id]);
  useEffect(() => {
    if (!visible) return;
    function close(event: KeyboardEvent) { if (event.key === "Escape") setVisible(false); }
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [visible]);
  if (!visible) return null;
  return <aside className="floating-ad" aria-label="Publicidad" aria-live="polite">
    <button className="floating-close" type="button" onClick={() => setVisible(false)} aria-label="Cerrar publicidad"><X size={19} /></button>
    <span className="ad-label"><Megaphone size={14} /> Publicidad</span>
    <h2>{ad.title}</h2><p>{ad.message}</p>
    {ad.href && <Link className="read-link" href={ad.href} onClick={() => setVisible(false)}>Conocer más →</Link>}
  </aside>;
}
