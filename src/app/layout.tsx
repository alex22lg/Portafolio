import type { Metadata } from "next";
import "./globals.css";
import { site, artist } from "@/content";
import Navbar from "@/components/ui/Navbar";

export const metadata: Metadata = {
  title: { default: site.title, template: `%s — ${site.title}` },
  description: site.description,
  openGraph: {
    title: site.title,
    description: site.description,
    locale: site.locale,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang={site.locale}>
      <body>
        <Navbar />
        <main>{children}</main>
        <footer style={{
          borderTop: "1.5px solid var(--ink)",
          padding: "2rem var(--gap)",
          marginTop: "6rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1rem",
          position: "relative",
          zIndex: 1,
        }}>
          <span style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", color: "var(--ink-muted)" }}>
            © {new Date().getFullYear()} {artist.name}
          </span>
          <span style={{ fontFamily: "var(--font-body)", fontSize: "0.85rem", color: "var(--ink-muted)" }}>
            {artist.location}
          </span>
        </footer>
      </body>
    </html>
  );
}
