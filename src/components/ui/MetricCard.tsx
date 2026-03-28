import type { CSSProperties } from "react";
import styles from "@/app/page.module.css";

type MetricCardProps = {
  metric: {
    value: string;
    label: string;
    description: string;
  };
  index: number;
};

/**
 * A performance metric card visualizing key outcomes.
 * Enhanced with staggered animations and consistent styling.
 */
export function MetricCard({ metric, index }: MetricCardProps) {
  return (
    <article
      className={`${styles.metricCard} ${styles.reveal}`}
      style={{ "--delay": `${index * 90 + 200}ms` } as CSSProperties}
    >
      <span className={styles.metricValue}>{metric.value}</span>
      <span className={styles.metricLabel}>{metric.label}</span>
      <p className={styles.metricDescription}>{metric.description}</p>
    </article>
  );
}
