import type { CSSProperties } from "react";
import styles from "@/app/page.module.css";

type ProjectCardProps = {
  project: {
    name: string;
    category: string;
    period: string;
    image: string;
    summary: string;
    impact: string;
    stack: readonly string[];
  };
  index: number;
};

/**
 * A visually-anchored project card component.
 * Features a high-impact image, glassmorphism overlays, and staggered hover states.
 */
export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <article
      className={`${styles.projectCard} ${styles.reveal}`}
      style={{ "--delay": `${index * 80 + 200}ms` } as CSSProperties}
    >
      <div className={styles.projectVisualContainer}>
        <img
          src={project.image}
          alt={`${project.name} preview`}
          className={styles.projectImage}
          loading="lazy"
        />
        <div className={styles.projectImageOverlay} />
        <span className={styles.projectCategoryBadge}>{project.category}</span>
        <span className={styles.projectPeriodBadge}>{project.period}</span>
        <div className={styles.projectImageTags}>
          {project.stack.slice(0, 3).map((stackItem) => (
            <span key={stackItem} className={styles.miniTag}>
              {stackItem}
            </span>
          ))}
        </div>
      </div>

      <div className={styles.projectContent}>
        <h3 className={styles.projectName}>{project.name}</h3>
        <p className={styles.projectSummary}>{project.summary}</p>
        <p className={styles.projectImpact}>{project.impact}</p>
      </div>
    </article>
  );
}
