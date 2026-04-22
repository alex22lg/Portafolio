import Link from "next/link";
import Image from "next/image";
import type { Project, ProjectCategory } from "@/types";
import styles from "./ProjectGrid.module.css";

const TYPE_LABELS: Record<string, string> = {
  video:    "video",
  gallery:  "galería",
  document: "documento",
  mixed:    "exposición",
  image:    "imagen",
  world:    "universo",
};

const ACCENT_COLORS = [
  "var(--crayon-yellow)",
  "var(--crayon-pink)",
  "var(--crayon-blue)",
  "var(--crayon-orange)",
  "var(--crayon-green)",
  "var(--crayon-red)",
];

interface ProjectGridProps {
  projects: Project[];
  category?: ProjectCategory;
}

export default function ProjectGrid({ projects }: ProjectGridProps) {
  if (projects.length === 0) {
    return (
      <div className={styles.empty}>
        <span aria-hidden="true">✦</span>
        <p>No hay proyectos en esta sección todavía.</p>
        <p className={styles.emptyHint}>Agrega proyectos en <code>src/content.ts</code></p>
      </div>
    );
  }

  return (
    <div className={styles.grid}>
      {projects.map((project, i) =>
        project.type === "world" ? (
          <WorldGridCard key={project.id} project={project} />
        ) : (
          <Link
            key={project.id}
            href={`/proyecto/${project.id}`}
            className={styles.card}
            aria-label={`Ver proyecto: ${project.title}`}
          >
            <div className={styles.cover}>
              {project.cover ? (
                <Image
                  src={project.cover}
                  alt={project.title}
                  fill
                  sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
                  style={{ objectFit: "cover" }}
                  loading="lazy"
                />
              ) : (
                <div className={styles.placeholder} aria-hidden="true">
                  <span>
                    {project.type === "video" ? "▶" : project.type === "gallery" ? "⬡" : "★"}
                  </span>
                </div>
              )}
              <span
                className={styles.badge}
                style={{ background: ACCENT_COLORS[i % ACCENT_COLORS.length] }}
              >
                {TYPE_LABELS[project.type]}
              </span>
            </div>

            <div className={styles.body}>
              <div className={styles.meta}>
                <span className={styles.year}>{project.year}</span>
                {project.featured && (
                  <span className={styles.featuredBadge}>destacado</span>
                )}
              </div>
              <h3 className={styles.title}>{project.title}</h3>
              <p className={styles.desc}>{project.description}</p>
              {project.tags.length > 0 && (
                <div className={styles.tags}>
                  {project.tags.map((t) => (
                    <span key={t} className={styles.tag}>{t}</span>
                  ))}
                </div>
              )}
            </div>
          </Link>
        )
      )}
    </div>
  );
}

function WorldGridCard({ project }: { project: Project }) {
  const colors = project.world?.colors ?? ["#000", "#FF0000", "#0000FF"];
  const [bg, accent] = colors;
  const tiktok = project.world?.social?.find((s) => s.embed === "tiktok");

  return (
    <Link
      href={`/proyecto/${project.id}`}
      className={`${styles.card} ${styles.worldCard}`}
      aria-label={`Ver universo: ${project.title}`}
      style={{ "--wbg": bg, "--wacc": accent } as React.CSSProperties}
    >
      <div className={styles.wScanlines} aria-hidden />

      <div className={`${styles.cover} ${styles.wCover}`}>
        {project.cover && (
          <Image
            src={project.cover}
            alt={project.title}
            fill
            sizes="(max-width:640px) 100vw, 33vw"
            style={{ objectFit: "cover", filter: "grayscale(1) contrast(1.1)", opacity: 0.2 }}
            loading="lazy"
          />
        )}
        <div className={styles.wCircle} aria-hidden />
        <span className={styles.wBadge}>universo</span>
      </div>

      <div className={`${styles.body} ${styles.wBody}`}>
        <div className={styles.meta}>
          <span className={styles.wYear}>{project.year}</span>
          {tiktok?.followers && (
            <span className={styles.wStat}>♪ {tiktok.followers}</span>
          )}
        </div>
        <h3 className={styles.wTitle}>{project.title}</h3>
        {project.world?.tagline && (
          <p className={styles.wTagline}>&ldquo;{project.world.tagline}&rdquo;</p>
        )}
        <p className={styles.desc} style={{ color: "rgba(255,255,255,0.5)" }}>
          {project.description}
        </p>
        {project.tags.length > 0 && (
          <div className={styles.tags}>
            {project.tags.map((t) => (
              <span key={t} className={styles.wTag}>{t}</span>
            ))}
          </div>
        )}
      </div>

      <span className={styles.wCorner} aria-hidden>B</span>
    </Link>
  );
}
