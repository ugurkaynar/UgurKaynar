import { site } from "@/content/site";
import { SectionHeading } from "@/components/sections/section-heading";
import styles from "./work.module.css";

export function Work() {
  const items =
    site.work.items.length > 0
      ? site.work.items
      : [
          {
            title: "İlk iş",
            summary: site.work.empty,
            detail: "",
          },
        ];

  return (
    <section className={styles.section} id="isler" aria-labelledby="isler-baslik">
      <div className="wrap">
        <SectionHeading
          index="03"
          title={site.work.title}
          titleId="isler-baslik"
          lead={site.work.lead}
        />
        <div className={styles.list}>
          {items.map((item, position) => (
            <article className={styles.item} key={item.title}>
              <p className={styles.index}>
                {String(position + 1).padStart(2, "0")}
              </p>
              <div>
                <h3>{item.title}</h3>
                <p className={styles.summary}>{item.summary}</p>
                {item.detail ? <p className={styles.detail}>{item.detail}</p> : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
