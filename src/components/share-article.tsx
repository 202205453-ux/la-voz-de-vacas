"use client";

import { useState } from "react";
import { Share2 } from "lucide-react";

export function ShareArticle({ title }: { title: string }) {
  const [message, setMessage] = useState("");
  async function share() {
    try {
      if (navigator.share) {
        await navigator.share({ title, url: window.location.href });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        setMessage("Enlace copiado.");
      }
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) setMessage("Puedes copiar el enlace desde la barra de direcciones.");
    }
  }
  return <div><button type="button" className="button-secondary" onClick={share}><Share2 size={16} /> Compartir</button>
    {message && <small role="status" className="share-status">{message}</small>}
  </div>;
}
