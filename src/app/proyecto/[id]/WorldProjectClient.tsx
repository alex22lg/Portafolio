"use client";
import { useCallback, useState } from "react";
import type { Project } from "@/types";
import BojeLoadingScreen from "@/components/ui/BojeLoadingScreen";
import ProjectRenderer from "@/components/project/ProjectRenderer";
import Link from "next/link";
import styles from "./ProjectPage.module.css";

export default function WorldProjectClient({ project }: { project: Project }) {
  const [loading, setLoading] = useState(true);
  const handleLoadingComplete = useCallback(() => setLoading(false), []);

  return (
    <>
      {loading && (
        <BojeLoadingScreen
          duration={2400}
          onComplete={handleLoadingComplete}
        />
      )}
      <div
        className={styles.worldPage}
        style={{ opacity: loading ? 0 : 1, transition: "opacity 0.4s ease" }}
      >
        <nav className={styles.worldBreadcrumb} aria-label="Navegación de regreso">
          <Link href="/" className={styles.worldBack}>← Inicio</Link>
        </nav>
        <div className={styles.worldContent}>
          <ProjectRenderer project={project} />
        </div>
      </div>
    </>
  );
}
