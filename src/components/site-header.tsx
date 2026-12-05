import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowUpRight, Bookmark, MapPin, Search, UserRound } from "lucide-react";
import { newspaper } from "@/data/news";
import { getDisplayName, getSession } from "@/lib/session";

const links = [
  "Municipal", "Comunidad", "Demografía", "Economía", "Historia",
  "Cultura", "Educación", "Ambiente", "Turismo",
];

function AccountLink({ label, name }: { label: string; name?: string }) {
  return (
    <Link href="/cuenta" className="header-account" aria-label={name ? `Mi cuenta: ${name}` : label} title={name}>
      <UserRound size={17} aria-hidden="true" />
      <span className="header-account-label">{label}</span>
    </Link>
  );
}

async function ReaderAccountLink() {
  const { user } = await getSession();
  const name = getDisplayName(user?.user_metadata);
  return <AccountLink label={name || (user ? "Mi cuenta" : "Iniciar sesión")} name={name || undefined} />;
}

export function SiteHeader() {
  return (
    <header className="masthead">
      <a href="#contenido" className="skip-link">Saltar al contenido</a>
      <div className="utility page-shell">
        <span className="utility-place"><MapPin size={14} aria-hidden="true" /> {newspaper.place}</span>
        <div className="header-actions">
          <Link href="/buscar"><Search size={17} /><span>Buscar</span></Link>
          <Link href="/guardadas"><Bookmark size={17} /><span>Guardadas</span></Link>
          <Suspense fallback={<AccountLink label="Mi cuenta" />}>
            <ReaderAccountLink />
          </Suspense>
        </div>
      </div>
      <div className="brand-row page-shell">
        <Image src="/images/vacas/umss.png" alt="Universidad Mayor de San Simón" width={57} height={83} className="institution-logo" />
        <Link href="/" className="wordmark" aria-label="La Voz de Vacas, portada">
          <span>La Voz de <em>Vacas</em></span>
        </Link>
        <Image src="/images/vacas/comunicacion.png" alt="Carrera de Comunicación Social" width={95} height={59} className="institution-logo" />
      </div>
      <nav className="section-nav" aria-label="Secciones del periódico">
        <div className="page-shell section-nav-inner">
          <Link href="/">Portada</Link>
          {links.map((category) => <Link href={{ pathname: "/buscar", query: { seccion: category } }} key={category}>{category}</Link>)}
          <Link href="/edicion" className="nav-edition">Edición impresa <ArrowUpRight size={15} /></Link>
        </div>
      </nav>
    </header>
  );
}
