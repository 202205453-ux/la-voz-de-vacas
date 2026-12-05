import Image from "next/image";
import Link from "next/link";
import { Megaphone, ArrowUpRight } from "lucide-react";
import type { Announcement } from "@/lib/news";

type Props = {
  announcement: Announcement;
  sample?: boolean;
  banner?: boolean;
  action?: string;
};

export function AnnouncementCard({ announcement, sample = false, banner = false, action = "Conocer más" }: Props) {
  const label = sample ? "Publicidad de muestra" : "Publicidad";
  const Heading = banner ? "h2" : "h3";

  return (
    <aside className={banner ? "announcement-card announcement-banner" : "announcement-card"} aria-label={label}>
      {announcement.image && <div className="announcement-image">
        <Image src={announcement.image} alt={announcement.imageAlt ?? ""} fill
          sizes={banner ? "(max-width: 640px) 100vw, 400px" : "(max-width: 700px) 100vw, 320px"} />
      </div>}
      <div className="announcement-copy">
        <span className="ad-label"><Megaphone size={14} aria-hidden="true" /> {label}</span>
        <Heading>{announcement.title}</Heading>
        <p>{announcement.message}</p>
        {announcement.href && <Link href={announcement.href}>{action} <ArrowUpRight size={14} aria-hidden="true" /></Link>}
      </div>
    </aside>
  );
}
