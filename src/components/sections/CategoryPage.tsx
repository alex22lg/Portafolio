import type { Metadata } from "next";
import { projects } from "@/content";
import { sections } from "@/content";
import type { ProjectCategory } from "@/types";
import ProjectGrid from "@/components/project/ProjectGrid";
import styles from "./CategoryPage.module.css";

interface CategoryPageProps {
  category: ProjectCategory;
  sectionKey: keyof typeof sections;
  decorChar: string;
  decorColor: string;
}

export default function CategoryPage({
  category,
  sectionKey,
  decorChar,
  decorColor,
}: CategoryPageProps) {
  const filtered = projects.filter((p) => p.category === category);
  const section = sections[sectionKey];

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <span
            className={styles.decorChar}
            aria-hidden="true"
            style={{ color: decorColor }}
          >
            {decorChar}
          </span>
          <div className={styles.headerText}>
            <p className={styles.label}>portafolio</p>
            <h1>
              <span className="crayon-underline">{section.title}</span>
            </h1>
            <p className={styles.description}>{section.description}</p>
          </div>
        </div>

        <svg className={styles.squiggle} viewBox="0 0 800 16" preserveAspectRatio="none" aria-hidden="true">
          <path
            d="M0,8 Q50,2 100,8 Q150,14 200,8 Q250,2 300,8 Q350,14 400,8 Q450,2 500,8 Q550,14 600,8 Q650,2 700,8 Q750,14 800,8"
            fill="none"
            stroke={decorColor}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </header>

      <div className={styles.gridWrapper}>
        <div className={styles.container}>
          <ProjectGrid projects={filtered} />
        </div>
      </div>
    </div>
  );
}
