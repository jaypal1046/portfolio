import type { CSSProperties } from "react";
import styles from "@/app/page.module.css";

type TimelineCardProps = {
  job: {
    company: string;
    role: string;
    tenure: string;
    type: string;
    summary: string;
    highlights: readonly string[];
    stack: readonly string[];
  };
  index: number;
};

/**
 * A chronological experience card for professional history.
 * Streamlined for readability and impact.
 */
export function TimelineCard({ job, index }: TimelineCardProps) {
  return (
    <article
      className={`${styles.timelineCard} ${styles.reveal}`}
      style={{ "--delay": `${index * 120 + 200}ms` } as CSSProperties}
    >
      <div className={styles.timelineHead}>
        <div>
          <p className={styles.timelineRole}>{job.role}</p>
          <h3 className={styles.timelineCompany}>{job.company}</h3>
        </div>

        <div className={styles.timelineMeta}>
          <span>{job.tenure}</span>
          <span>{job.type}</span>
        </div>
      </div>

      <p className={styles.timelineSummary}>{job.summary}</p>

      <ul className={styles.bulletList}>
        {job.highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <div className={styles.tagRow}>
        {job.stack.map((stackItem) => (
          <span key={stackItem} className={styles.tag}>
            {stackItem}
          </span>
        ))}
      </div>
    </article>
  );
}
