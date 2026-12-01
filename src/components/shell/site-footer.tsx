import { site } from "@/content/site";
import styles from "./site-footer.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.bar}>
        <span>{site.name}</span>
        {site.links.length > 0 ? (
          <span>
            {site.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
              >
                {link.label}
              </a>
            ))}
          </span>
        ) : (
          <span>{site.role}</span>
        )}
      </div>
    </footer>
  );
}
