import type { Metadata } from "next";
import "./globals.css";
import { StartupLoader } from "@/components/startup-loader";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: { default: "La Voz de Vacas", template: "%s · La Voz de Vacas" },
  description: "Periódico digital sobre las historias, los retos y el patrimonio vivo de Vacas.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>
        <StartupLoader />
        <SiteHeader />
        <div id="contenido">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
