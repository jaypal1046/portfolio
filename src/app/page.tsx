import type { CSSProperties } from "react";
import styles from "./page.module.css";
import {
  availability,
  buildPrinciples,
  education,
  experience,
  hero,
  metrics,
  navigation,
  projects,
  skillGroups,
} from "@/data/portfolio";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
};

function SectionHeading({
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

export default function Home() {
  return (
    <div className={styles.page}>
      <div className={styles.shell}>
        <header className={`${styles.navbar} ${styles.reveal}`}>
          <a href="#top" className={styles.brand}>
            <span className={styles.brandMark}>JP</span>
            <span className={styles.brandText}>
              <span className={styles.brandName}>{hero.name}</span>
              <span className={styles.brandRole}>{hero.role}</span>
            </span>
          </a>

          <nav className={styles.navLinks} aria-label="Primary">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} className={styles.navLink}>
                {item.label}
              </a>
            ))}
          </nav>
        </header>

        <main id="top" className={styles.main}>
          <section className={styles.hero}>
            <div
              className={`${styles.heroCopy} ${styles.reveal}`}
              style={{ "--delay": "120ms" } as CSSProperties}
            >
              <p className={styles.eyebrow}>{hero.kicker}</p>
              <h1 className={styles.title}>{hero.headline}</h1>
              <p className={styles.lead}>{hero.summary}</p>

              <div className={styles.actionRow}>
                {hero.primaryLinks.map((link) => {
                  const isExternal = link.href.startsWith("http");

                  return (
                    <a
                      key={link.href}
                      className={`${styles.actionLink} ${
                        link.emphasis === "primary"
                          ? styles.primaryAction
                          : styles.secondaryAction
                      }`}
                      href={link.href}
                      {...(link.download ? { download: true } : {})}
                      {...(isExternal
                        ? { target: "_blank", rel: "noreferrer" }
                        : {})}
                    >
                      <span className={styles.actionLabel}>{link.label}</span>
                      <span className={styles.actionMeta}>{link.detail}</span>
                    </a>
                  );
                })}
              </div>

              <ul className={styles.heroNotes}>
                {hero.quickNotes.map((note) => (
                  <li key={note} className={styles.heroNote}>
                    {note}
                  </li>
                ))}
              </ul>
            </div>

            <aside
              className={`${styles.heroPanel} ${styles.reveal}`}
              style={{ "--delay": "220ms" } as CSSProperties}
            >
              <div>
                <span className={styles.panelEyebrow}>Core stack</span>
                <p className={styles.panelTitle}>
                  Built for mobile teams that care about scale, clarity, and
                  release confidence.
                </p>
              </div>

              <div className={styles.stackCloud}>
                {hero.coreStack.map((item) => (
                  <span key={item} className={styles.stackPill}>
                    {item}
                  </span>
                ))}
              </div>

              <div className={styles.miniMetricRail}>
                {metrics.slice(0, 3).map((metric) => (
                  <div key={metric.label} className={styles.miniMetric}>
                    <span className={styles.miniMetricValue}>{metric.value}</span>
                    <span className={styles.miniMetricLabel}>{metric.label}</span>
                  </div>
                ))}
              </div>

              <div>
                <span className={styles.panelEyebrow}>Now building</span>
                <ul className={styles.explorationList}>
                  {hero.currentExplorations.map((item) => (
                    <li key={item.name} className={styles.explorationItem}>
                      <span className={styles.explorationName}>{item.name}</span>
                      <p className={styles.explorationDescription}>
                        {item.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </section>

          <section id="impact" className={styles.section}>
            <SectionHeading
              eyebrow="Impact"
              title="Signals that matter when shipping mobile products"
              description="This portfolio is designed to show the business and engineering outcomes behind the code: scale, reliability, architecture discipline, and the kinds of products I have helped teams deliver."
            />

            <div className={styles.metricGrid}>
              {metrics.map((metric, index) => (
                <article
                  key={metric.label}
                  className={`${styles.metricCard} ${styles.reveal}`}
                  style={{ "--delay": `${index * 90}ms` } as CSSProperties}
                >
                  <span className={styles.metricValue}>{metric.value}</span>
                  <span className={styles.metricLabel}>{metric.label}</span>
                  <p className={styles.metricDescription}>
                    {metric.description}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section id="experience" className={styles.section}>
            <SectionHeading
              eyebrow="Experience"
              title="Product delivery across fintech, health-tech, and internal platforms"
              description="My work has ranged from health-management journeys and telehealth platforms to relationship-manager tooling and internal social products, with Flutter as the core delivery engine throughout."
            />

            <div className={styles.timeline}>
              {experience.map((job, index) => (
                <article
                  key={job.company}
                  className={`${styles.timelineCard} ${styles.reveal}`}
                  style={{ "--delay": `${index * 120}ms` } as CSSProperties}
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
                    {job.stack.map((item) => (
                      <span key={item} className={styles.tag}>
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section id="projects" className={styles.section}>
            <SectionHeading
              eyebrow="Selected Work"
              title="A portfolio built around real products, not filler cards"
              description="These projects reflect the work I have done for enterprise teams, healthcare products, side tooling, and experiments that push the Flutter and Dart ecosystem into new territory."
            />

            <div className={styles.projectGrid}>
              {projects.map((project, index) => (
                <article
                  key={project.name}
                  className={`${styles.projectCard} ${styles.reveal}`}
                  style={{ "--delay": `${index * 80}ms` } as CSSProperties}
                >
                  <div className={styles.projectMeta}>
                    <div>
                      <h3 className={styles.projectName}>{project.name}</h3>
                      <span className={styles.projectCategory}>
                        {project.category}
                      </span>
                    </div>

                    <span className={styles.projectPeriod}>{project.period}</span>
                  </div>

                  <p className={styles.projectSummary}>{project.summary}</p>
                  <p className={styles.projectImpact}>{project.impact}</p>

                  <div className={styles.tagRow}>
                    {project.stack.map((item) => (
                      <span key={item} className={styles.tag}>
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            <div className={styles.footprint}>
              <span className={styles.footprintLabel}>Product footprint</span>
              <div className={styles.footprintTags}>
                {availability.productFootprint.map((item) => (
                  <span key={item} className={styles.footprintTag}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </section>

          <section id="skills" className={styles.section}>
            <SectionHeading
              eyebrow="Craft"
              title="How I approach architecture, delivery, and product quality"
              description="The most useful Flutter engineers do more than ship screens. They help teams make maintainable technical choices, protect release quality, and keep product outcomes visible while moving fast."
            />

            <div className={styles.skillLayout}>
              <div className={styles.skillGroups}>
                {skillGroups.map((group, index) => (
                  <article
                    key={group.title}
                    className={`${styles.skillGroup} ${styles.reveal}`}
                    style={{ "--delay": `${index * 90}ms` } as CSSProperties}
                  >
                    <div>
                      <h3 className={styles.skillTitle}>{group.title}</h3>
                      <p className={styles.skillDescription}>
                        {group.description}
                      </p>
                    </div>

                    <div className={styles.skillList}>
                      {group.items.map((item) => (
                        <span key={item} className={styles.skillItem}>
                          {item}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>

              <div
                className={`${styles.practiceSurface} ${styles.reveal}`}
                style={{ "--delay": "180ms" } as CSSProperties}
              >
                <div>
                  <span className={styles.panelEyebrow}>How I work</span>
                  <div className={styles.principleList}>
                    {buildPrinciples.map((item) => (
                      <article key={item.title} className={styles.principleCard}>
                        <h3 className={styles.principleTitle}>{item.title}</h3>
                        <p className={styles.principleText}>
                          {item.description}
                        </p>
                      </article>
                    ))}
                  </div>
                </div>

                <div>
                  <span className={styles.panelEyebrow}>Availability</span>
                  <ul className={styles.availabilityList}>
                    <li className={styles.availabilityItem}>
                      <span className={styles.availabilityLabel}>Status</span>
                      <span className={styles.availabilityValue}>
                        {availability.status}
                      </span>
                    </li>
                    <li className={styles.availabilityItem}>
                      <span className={styles.availabilityLabel}>
                        Looking for
                      </span>
                      <span className={styles.availabilityValue}>
                        {availability.lookingFor}
                      </span>
                    </li>
                    <li className={styles.availabilityItem}>
                      <span className={styles.availabilityLabel}>Employment</span>
                      <span className={styles.availabilityValue}>
                        {availability.employment}
                      </span>
                    </li>
                    <li className={styles.availabilityItem}>
                      <span className={styles.availabilityLabel}>Work modes</span>
                      <span className={styles.availabilityValue}>
                        {availability.workModes}
                      </span>
                    </li>
                    <li className={styles.availabilityItem}>
                      <span className={styles.availabilityLabel}>Open to</span>
                      <span className={styles.availabilityValue}>
                        {availability.openTo}
                      </span>
                    </li>
                  </ul>

                  <div className={styles.education}>
                    <h3 className={styles.educationTitle}>{education.degree}</h3>
                    <p className={styles.educationSchool}>{education.school}</p>
                    <span className={styles.educationPeriod}>
                      {education.period}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="contact" className={styles.section}>
            <div className={`${styles.contactCard} ${styles.reveal}`}>
              <div>
                <p className={styles.eyebrow}>Contact</p>
                <h2 className={styles.contactTitle}>
                  Open to the next Flutter challenge.
                </h2>
                <p className={styles.contactText}>
                  I am looking for teams where clean architecture, fast delivery,
                  and dependable production quality all matter. If your product
                  needs a Flutter engineer who can own the craft as well as the
                  implementation, let&apos;s connect.
                </p>
              </div>

              <div className={styles.contactSide}>
                <div className={styles.contactFacts}>
                  <div className={styles.contactFact}>
                    <span className={styles.contactFactLabel}>Current status</span>
                    <span className={styles.contactFactValue}>
                      {availability.status}
                    </span>
                  </div>
                  <div className={styles.contactFact}>
                    <span className={styles.contactFactLabel}>Preferred roles</span>
                    <span className={styles.contactFactValue}>
                      {availability.lookingFor}
                    </span>
                  </div>
                  <div className={styles.contactFact}>
                    <span className={styles.contactFactLabel}>Preferred setup</span>
                    <span className={styles.contactFactValue}>
                      {availability.openTo}
                    </span>
                  </div>
                </div>

                <div className={styles.contactActions}>
                  {hero.primaryLinks.map((link) => {
                    const isExternal = link.href.startsWith("http");

                    return (
                      <a
                        key={link.href}
                        className={`${styles.actionLink} ${
                          link.emphasis === "primary"
                            ? styles.primaryAction
                            : styles.secondaryAction
                        }`}
                        href={link.href}
                        {...(link.download ? { download: true } : {})}
                        {...(isExternal
                          ? { target: "_blank", rel: "noreferrer" }
                          : {})}
                      >
                        <span className={styles.actionLabel}>{link.label}</span>
                        <span className={styles.actionMeta}>{link.detail}</span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
