import Link from "next/link";
import { editorialTeam, newspaper } from "@/data/news";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-shell footer-grid">
        <div>
          <div className="footer-mark"><span>✦</span><strong>LA VOZ<br /><em>de Vacas</em></strong></div>
          <p>{newspaper.description}</p>
        </div>
        <div><span className="footer-label">Equipo editorial</span><ul>{editorialTeam.map((member) => <li key={member}>{member}</li>)}</ul></div>
        <div><span className="footer-label">Créditos</span><p>{newspaper.course}<br />Docente: {newspaper.professor}<br />Gestión 2 · 2026</p></div>
      </div>
      <div className="page-shell footer-bottom"><span>© 2026 La Voz de Vacas</span><Link href="/edicion">Edición completa</Link><Link href="/admin">Panel editorial</Link></div>
    </footer>
  );
}
