import type { ReactNode } from "react";
import { SiteFooter } from "@/components/shell/site-footer";
import { SiteHeader } from "@/components/shell/site-header";
import { Experience } from "@/components/home/experience";
import styles from "./site-shell.module.css";

type SiteShellProps = {
  children: ReactNode;
};

export function SiteShell({ children }: SiteShellProps) {
  return (
    <>
      <Experience />
      <a className={styles.skip} href="#icerik">
        İçeriğe geç
      </a>
      <SiteHeader />
      <main id="icerik" className={styles.main}>
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
