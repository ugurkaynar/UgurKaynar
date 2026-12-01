import Link from "next/link";
import { site } from "@/content/site";
import styles from "./site-header.module.css";

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        <Link className={styles.brand} href="#giris" aria-label={`${site.name} — giriş`} data-magnetic>
          <span className={styles.monogram} aria-hidden="true">u<span>k</span><i /></span>
          <span className={styles.brandCopy}><span className={styles.name}>{site.name}</span><span className={styles.role}>{site.role}</span></span>
        </Link>
        <nav className={styles.nav} aria-label="Sayfa">
          {site.navigation.map((item, index) => <Link key={item.href} href={item.href} data-section-link data-magnetic className={item.href === "#iletisim" ? styles.contactLink : undefined}><span className={styles.navIndex}>0{index + 1}</span>{item.label}{item.href === "#iletisim" && <span aria-hidden="true">↗</span>}</Link>)}
        </nav>
      </div>
    </header>
  );
}
