import Link from "next/link";
import Image from "next/image";
import { projects } from "@/content";
import type { Project } from "@/types";
import styles from "./FeaturedSection.module.css";

const TYPE_LABELS: Record<string, string> = {
  video:    "video",
  gallery:  "galería",
  document: "documento",
  mixed:    "exposición",
  image:    "imagen",
  world:    "universo",
};

const CATEGORY_LABELS: Record<string, string> = {
  audiovisuales: "Audiovisuales",
  "arte-diseno": "Arte y diseño",
  exposiciones:  "Exposiciones",
  otros:         "Otros",
};

const ACCENT_COLORS = [
  "var(--crayon-yellow)",
  "var(--crayon-red)",
  "var(--crayon-blue)",
  "var(--crayon-pink)",
];

export default function FeaturedSection() {
  const featured = projects.filter((p) => p.featured).slice(0, 4);
  if (featured.length === 0) return null;

  return (
    <section className={styles.section} aria-labelledby="featured-heading">
      <div className={styles.inner}>
        <div className={styles.header}>
          <span className={styles.label}>proyectos destacados</span>
          <h2 id="featured-heading">
            Obra <span className="crayon-underline">reciente</span>
          </h2>
        </div>

        <div className={styles.grid}>
          {featured.map((project, i) =>
            project.type === "world" ? (
              <WorldCard
                key={project.id}
                project={project}
                large={i === 0}
              />
            ) : (
              <ProjectCard
                key={project.id}
                project={project}
                accent={ACCENT_COLORS[i % ACCENT_COLORS.length]}
                large={i === 0}
              />
            )
          )}
        </div>

        <div className={styles.links}>
          {["audiovisuales", "arte-diseno", "exposiciones"].map((cat) => (
            <Link key={cat} href={`/${cat}`} className={styles.catLink}>
              {CATEGORY_LABELS[cat]} →
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function WorldCard({ project, large }: { project: Project; large: boolean }) {
  const colors = project.world?.colors ?? ["#000", "#FF0000", "#0000FF"];
  const [bg, accent] = colors;
  const tiktok = project.world?.social?.find((s) => s.embed === "tiktok");

  return (
    <Link
      href={`/proyecto/${project.id}`}
      className={`${styles.worldCard} ${large ? styles.cardLarge : ""}`}
      aria-label={`Ver universo: ${project.title}`}
      style={{ "--accent": accent, "--bg": bg } as React.CSSProperties}
    >
      <div className={styles.worldScanlines} aria-hidden />

      <div className={styles.worldCover}>
        {project.cover && (
          <Image
            src={project.cover}
            alt={project.title}
            fill
            sizes="(max-width:640px) 100vw, 50vw"
            style={{ objectFit: "cover", filter: "grayscale(100%) contrast(1.1)", opacity: 0.25 }}
          />
        )}
        <div className={styles.worldCircle} aria-hidden />

        <span className={styles.worldBadge}>universo</span>
      </div>

      <div className={styles.worldBody}>
        <div className={styles.worldMeta}>
          <span className={styles.worldYear}>{project.year}</span>
          {tiktok?.followers && (
            <span className={styles.worldStat}>
              ♪ {tiktok.followers}
            </span>
          )}
        </div>
        <h3 className={styles.worldTitle}>{project.title}</h3>
        {project.world?.tagline && (
          <p className={styles.worldTagline}>&ldquo;{project.world.tagline}&rdquo;</p>
        )}
        <p className={styles.worldDesc}>{project.description}</p>
        {project.tags.length > 0 && (
          <div className={styles.worldTags}>
            {project.tags.map((t) => (
              <span key={t} className={styles.worldTag}>{t}</span>
            ))}
          </div>
        )}
      </div>

      <span className={styles.worldCorner} aria-hidden>B</span>
    </Link>
  );
}

function ProjectCard({
  project,
  accent,
  large,
}: {
  project: Project;
  accent: string;
  large: boolean;
}) {
  return (
    <Link
      href={`/proyecto/${project.id}`}
      className={`${styles.card} ${large ? styles.cardLarge : ""}`}
      aria-label={`Ver proyecto: ${project.title}`}
    >
      <div className={styles.cover}>
        {project.cover ? (
          <Image
            src={project.cover}
            alt={project.title}
            fill
            sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw"
            style={{ objectFit: "cover" }}
          />
        ) : (
          <div className={styles.coverPlaceholder} aria-hidden="true">
            <span style={{ fontSize: "3rem" }}>
              {project.type === "video" ? "▶" : project.type === "gallery" ? "⬡" : "★"}
            </span>
          </div>
        )}
        <span
          className={styles.typeBadge}
          style={{ background: accent }}
          aria-label={`Tipo: ${TYPE_LABELS[project.type]}`}
        >
          {TYPE_LABELS[project.type]}
        </span>
      </div>

      <div className={styles.cardBody}>
        <div className={styles.cardMeta}>
          <span className={styles.category}>{CATEGORY_LABELS[project.category]}</span>
          <span className={styles.year}>{project.year}</span>
        </div>
        <h3 className={styles.cardTitle}>{project.title}</h3>
        <p className={styles.cardDesc}>{project.description}</p>
        {project.tags.length > 0 && (
          <div className={styles.tags} aria-label="Etiquetas">
            {project.tags.map((tag) => (
              <span key={tag} className={styles.tag}>{tag}</span>
            ))}
          </div>
        )}
      </div>

      <span className={styles.cornerStar} style={{ color: accent }} aria-hidden="true">
        ★
      </span>
    </Link>
  );
}
