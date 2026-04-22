import type { Metadata } from "next";
import CategoryPage from "@/components/sections/CategoryPage";

export const metadata: Metadata = {
  title: "Audiovisuales",
  description: "Cine de ficción, found footage y proyectos documentales.",
};

export default function AudiovisualesPage() {
  return (
    <CategoryPage
      category="audiovisuales"
      sectionKey="audiovisuales"
      decorChar="▶"
      decorColor="var(--crayon-red)"
    />
  );
}
