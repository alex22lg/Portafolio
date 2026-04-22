import type { Metadata } from "next";
import CategoryPage from "@/components/sections/CategoryPage";

export const metadata: Metadata = {
  title: "Arte y diseño",
  description: "Obra plástica, ilustración e intervenciones visuales.",
};

export default function ArteDisenoPage() {
  return (
    <CategoryPage
      category="arte-diseno"
      sectionKey="arteDiseño"
      decorChar="✦"
      decorColor="var(--crayon-blue)"
    />
  );
}
