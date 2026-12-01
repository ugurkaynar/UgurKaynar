import { site } from "@/content/site";
import { SectionHeading } from "@/components/sections/section-heading";
import styles from "./skills.module.css";

export function Skills() {
  return (
    <section
      className={styles.section}
      id="yetenekler"
      aria-labelledby="yetenekler-baslik"
    >
      <div className="wrap">
        <SectionHeading
          index="02"
          title={site.skills.title}
          titleId="yetenekler-baslik"
          lead={site.skills.lead}
        />
        <div className={styles.grid}>
          {site.skills.groups.map((group) => (
            <article className={styles.group} key={group.title}>
              <h3>{group.title}</h3>
              <p>{group.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
