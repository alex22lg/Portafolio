import type { Metadata } from "next";
import CategoryPage from "@/components/sections/CategoryPage";

export const metadata: Metadata = {
  title: "Exposiciones y galerías",
  description: "Participaciones, muestras colectivas e individuales.",
};

export default function ExposicionesPage() {
  return (
    <CategoryPage
      category="exposiciones"
      sectionKey="exposiciones"
      decorChar="◈"
      decorColor="var(--crayon-pink)"
    />
  );
}
