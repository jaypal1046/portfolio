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

// Highly modularized components for clean architecture (requested for Codex/ChatGPT review)
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { MetricCard } from "@/components/ui/MetricCard";
import { TimelineCard } from "@/components/ui/TimelineCard";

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
            {navigation.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                className={styles.navLink}
                style={{ "--delay": `${index * 60 + 400}ms` } as CSSProperties}
              >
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
              <p
                className={`${styles.eyebrow} ${styles.reveal}`}
                style={{ "--delay": "120ms" } as CSSProperties}
              >
                {hero.kicker}
              </p>
              <h1
                className={`${styles.title} ${styles.reveal}`}
                style={{ "--delay": "220ms" } as CSSProperties}
              >
                {hero.headline}
              </h1>
              <p
                className={`${styles.lead} ${styles.reveal}`}
                style={{ "--delay": "320ms" } as CSSProperties}
              >
                {hero.summary}
              </p>

              <div
                className={`${styles.actionRow} ${styles.reveal}`}
                style={{ "--delay": "420ms" } as CSSProperties}
              >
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

              <div className={styles.miniMetricRail}>
                {metrics.slice(0, 3).map((metric, index) => (
                  <div
                    key={metric.label}
                    className={`${styles.miniMetric} ${styles.reveal}`}
                    style={
                      { "--delay": `${index * 80 + 480}ms` } as CSSProperties
                    }
                  >
                    <span className={styles.miniMetricValue}>
                      {metric.value}
                    </span>
                    <span className={styles.miniMetricLabel}>
                      {metric.label}
                    </span>
                  </div>
                ))}
              </div>

              <ul className={styles.heroNotes}>
                {hero.quickNotes.map((note, index) => (
                  <li
                    key={note}
                    className={`${styles.heroNote} ${styles.reveal}`}
                    style={
                      { "--delay": `${index * 100 + 520}ms` } as CSSProperties
                    }
                  >
                    {note}
                  </li>
                ))}
              </ul>
            </div>

            <aside
              className={`${styles.heroPanel} ${styles.reveal}`}
              style={{ "--delay": "350ms" } as CSSProperties}
            >
              <div className={styles.heroVisual}>
                <img
                  src="/hero-abstract.png"
                  alt=""
                  loading="eager"
                  aria-hidden="true"
                />
                <div className={styles.heroVisualOverlay} />
                <div className={styles.heroSkillCloud}>
                  {[
                    "Flutter",
                    "Dart",
                    "Clean Architecture",
                    "BLoC",
                    "MVVM",
                    "Firebase",
                    "Firestore",
                    "REST APIs",
                    "Crashlytics",
                    "SQLite",
                  ].map((skill, index) => (
                    <span
                      key={skill}
                      className={`${styles.heroSkillPill} ${styles.reveal}`}
                      style={
                        { "--delay": `${index * 50 + 450}ms` } as CSSProperties
                      }
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className={styles.panelContent}>
                <div>
                  <span className={styles.panelEyebrow}>Core stack</span>
                  <p className={styles.panelTitle}>
                    Built for mobile teams that care about scale, clarity, and
                    release confidence.
                  </p>
                </div>

                <div className={styles.stackCloud}>
                  {hero.coreStack.map((item, index) => (
                    <span
                      key={item}
                      className={`${styles.stackPill} ${styles.reveal}`}
                      style={
                        { "--delay": `${index * 40 + 600}ms` } as CSSProperties
                      }
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div>
                  <span className={styles.panelEyebrow}>Now building</span>
                  <ul className={styles.explorationList}>
                    {hero.currentExplorations.map((item, index) => (
                      <li
                        key={item.name}
                        className={`${styles.explorationItem} ${styles.reveal}`}
                        style={
                          { "--delay": `${index * 120 + 900}ms` } as CSSProperties
                        }
                      >
                        <span className={styles.explorationName}>
                          {item.name}
                        </span>
                        <p className={styles.explorationDescription}>
                          {item.description}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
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
                <MetricCard key={metric.label} metric={metric} index={index} />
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
                <TimelineCard key={job.company} job={job} index={index} />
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
                <ProjectCard
                  key={project.name}
                  project={project}
                  index={index}
                />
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
                    style={{ "--delay": `${index * 90 + 200}ms` } as CSSProperties}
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
                    {buildPrinciples.map((item, index) => (
                      <article
                        key={item.title}
                        className={`${styles.principleCard} ${styles.reveal}`}
                        style={
                          {
                            "--delay": `${index * 100 + 300}ms`,
                          } as CSSProperties
                        }
                      >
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
                  {Object.entries(availability)
                    .filter(([key]) => key !== "productFootprint")
                    .slice(0, 3)
                    .map(([key, value], index) => (
                      <div
                        key={key}
                        className={`${styles.contactFact} ${styles.reveal}`}
                        style={
                          {
                            "--delay": `${index * 100 + 400}ms`,
                          } as CSSProperties
                        }
                      >
                        <span className={styles.contactFactLabel}>
                          {key === "status"
                            ? "Current status"
                            : key === "lookingFor"
                              ? "Preferred roles"
                              : "Preferred setup"}
                        </span>
                        <span className={styles.contactFactValue}>
                          {value as string}
                        </span>
                      </div>
                    ))}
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
