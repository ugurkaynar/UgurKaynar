import { site } from "@/content/site";
import { SectionHeading } from "@/components/sections/section-heading";
import styles from "./contact.module.css";

export function Contact() {
  return (
    <section
      className={styles.section}
      id="iletisim"
      aria-labelledby="iletisim-baslik"
    >
      <div className="wrap">
        <SectionHeading
          index="04"
          title={site.contact.title}
          titleId="iletisim-baslik"
        />
        <p className={styles.text}>{site.contact.text}</p>
        {site.links.length > 0 ? (
          <div className={styles.links}>
            {site.links.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
