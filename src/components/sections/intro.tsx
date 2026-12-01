import { site } from "@/content/site";
import styles from "./intro.module.css";

export function Intro() {
  return (
    <section className={styles.intro} aria-labelledby="giris-baslik">
      <div className="wrap">
        <p className={styles.eyebrow}>{site.role}</p>
        <h1 id="giris-baslik">{site.name}</h1>
        <p className={styles.summary}>{site.summary}</p>
      </div>
    </section>
  );
}
