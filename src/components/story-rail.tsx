"use client";

import { useId, useRef, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

export function StoryRail({ title, children }: { title: string; children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const id = useId();

  function move(direction: number) {
    const element = track.current;
    if (!element) return;
    const card = element.firstElementChild;
    const gap = Number.parseFloat(getComputedStyle(element).columnGap) || 0;
    const width = (card?.getBoundingClientRect().width ?? element.clientWidth) + gap;
    element.scrollBy({ left: direction * width });
  }

  return (
    <section className="story-rail" aria-labelledby={`${id}-title`}>
      <div className="section-heading">
        <h2 id={`${id}-title`}>{title}</h2>
        <div className="rail-controls">
          <button type="button" onClick={() => move(-1)} aria-controls={id} aria-label="Lecturas anteriores"><ArrowLeft size={19} /></button>
          <button type="button" onClick={() => move(1)} aria-controls={id} aria-label="Siguientes lecturas"><ArrowRight size={19} /></button>
        </div>
      </div>
      <div className="story-rail-track" id={id} ref={track}>{children}</div>
    </section>
  );
}
