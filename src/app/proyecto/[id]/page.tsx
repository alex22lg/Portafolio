import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { projects } from "@/content";
import ProjectRenderer from "@/components/project/ProjectRenderer";
import WorldProjectClient from "./WorldProjectClient";
import styles from "./ProjectPage.module.css";

const CATEGORY_HREFS: Record<string, string> = {
  audiovisuales: "/audiovisuales",
  "arte-diseno": "/arte-diseno",
  exposiciones: "/exposiciones",
  otros: "/",
};

const CATEGORY_LABELS: Record<string, string> = {
  audiovisuales: "Audiovisuales",
  "arte-diseno": "Arte y diseño",
  exposiciones: "Exposiciones",
  otros: "Inicio",
};

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  const project = projects.find((p) => p.id === params.id);
  if (!project) return { title: "Proyecto no encontrado" };
  return {
    title: project.title,
    description: project.description,
    openGraph: project.cover
      ? { images: [{ url: project.cover }] }
      : undefined,
  };
}

export default function ProjectPage({ params }: { params: { id: string } }) {
  const project = projects.find((p) => p.id === params.id);
  if (!project) notFound();

  const isWorld = project.type === "world";
  const backHref  = isWorld ? "/" : (CATEGORY_HREFS[project.category] ?? "/");
  const backLabel = isWorld ? "Inicio" : (CATEGORY_LABELS[project.category] ?? "Inicio");

  const siblings    = projects.filter((p) => p.category === project.category);
  const currentIdx  = siblings.findIndex((p) => p.id === project.id);
  const prev = siblings[currentIdx - 1];
  const next = siblings[currentIdx + 1];

  if (isWorld) {
    return <WorldProjectClient project={project} />;
  }

  return (
    <div className={styles.page}>
      <nav className={styles.breadcrumb} aria-label="Navegación de regreso">
        <Link href={backHref} className={styles.back}>
          ← {backLabel}
        </Link>
      </nav>

      <article className={styles.article}>
        <header className={styles.header}>
          <div className={styles.headerMeta}>
            <span className={styles.category}>{backLabel}</span>
            <span className={styles.year}>{project.year}</span>
          </div>
          <h1 className={styles.title}>{project.title}</h1>
          <p className={styles.description}>{project.description}</p>

          {project.tags.length > 0 && (
            <div className={styles.tags} aria-label="Etiquetas">
              {project.tags.map((tag) => (
                <span key={tag} className={styles.tag}>{tag}</span>
              ))}
            </div>
          )}
        </header>

        <div className={styles.content}>
          <ProjectRenderer project={project} />
        </div>

        {(prev || next) && (
          <nav className={styles.siblings} aria-label="Proyectos relacionados">
            <div className={styles.siblingsInner}>
              {prev ? (
                <Link href={`/proyecto/${prev.id}`} className={styles.siblingLink}>
                  <span className={styles.siblingDir}>← anterior</span>
                  <span className={styles.siblingTitle}>{prev.title}</span>
                </Link>
              ) : <span />}
              {next ? (
                <Link href={`/proyecto/${next.id}`} className={`${styles.siblingLink} ${styles.siblingRight}`}>
                  <span className={styles.siblingDir}>siguiente →</span>
                  <span className={styles.siblingTitle}>{next.title}</span>
                </Link>
              ) : <span />}
            </div>
          </nav>
        )}
      </article>
    </div>
  );
}
