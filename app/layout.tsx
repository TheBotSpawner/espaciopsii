import type { Metadata } from "next";
import { Playfair_Display, Raleway } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

const serif = Playfair_Display({ subsets: ["latin"], variable: "--font-serif" });
const sans = Raleway({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  // En Vercel usa el dominio de producción asignado; si no, el dominio propio.
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : site.url
  ),
  title: site.titulo,
  description: site.descripcion,
  openGraph: {
    title: site.titulo,
    description: site.descripcion,
    images: "/gabriela.jpg",
    locale: "es_AR",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" className={`${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
