import { site } from "@/content/site";
import { SectionHeading } from "@/components/sections/section-heading";
import styles from "./about.module.css";

export function About() {
  return (
    <section
      className={styles.section}
      id="hakkinda"
      aria-labelledby="hakkinda-baslik"
    >
      <div className="wrap">
        <SectionHeading
          index="01"
          title={site.about.title}
          titleId="hakkinda-baslik"
        />
        <div className={styles.grid}>
          <div className={styles.copy}>
            {site.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <dl className={styles.facts}>
            {site.about.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
