import styles from "@/app/page.module.css";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
};

/**
 * A standardized section heading component for high-level page sections.
 * Optimized for hierarchy and readability.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className={styles.sectionHeading}>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h2 className={styles.sectionTitle}>{title}</h2>
      <p className={styles.sectionDescription}>{description}</p>
    </div>
  );
}
