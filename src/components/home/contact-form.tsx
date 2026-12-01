"use client";

import { useSyncExternalStore, type FormEvent } from "react";
import { site } from "@/content/site";
import styles from "./contact-form.module.css";

const subscribe = (notify: () => void) => {
  window.addEventListener("popstate", notify);
  return () => window.removeEventListener("popstate", notify);
};
const getSnapshot = () => new URLSearchParams(window.location.search).get("gonderildi") === "1";
const getServerSnapshot = () => false;

export function ContactForm() {
  const sent = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    const form = event.currentTarget;
    const data = new FormData(form);
    if (String(data.get("company") ?? "").trim()) {
      event.preventDefault();
      return;
    }

    const reply = form.elements.namedItem("_replyto");
    const email = form.elements.namedItem("email");
    if (reply instanceof HTMLInputElement && email instanceof HTMLInputElement) {
      reply.value = email.value;
    }

    const next = form.elements.namedItem("_next");
    if (next instanceof HTMLInputElement) {
      const url = new URL(window.location.href);
      url.searchParams.set("gonderildi", "1");
      url.hash = "iletisim";
      next.value = url.toString();
    }
  }

  return (
    <form
      className={styles.form}
      action={`https://formsubmit.co/${site.contact.email}`}
      method="POST"
      onSubmit={onSubmit}
    >
      <input type="hidden" name="_subject" value="Yeni portfolyo mesajı" />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_captcha" value="false" />
      <input type="hidden" name="_replyto" value="" />
      <input type="hidden" name="_next" value="" />
      <p className={styles.honeypot} aria-hidden="true">
        <label htmlFor="company">Şirket</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </p>
      <div className={styles.fields}>
        <label>
          Ad soyad
          <input name="name" type="text" autoComplete="name" required maxLength={120} />
        </label>
        <label>
          E-posta
          <input name="email" type="email" autoComplete="email" required maxLength={160} />
        </label>
      </div>
      <label>
        İhtiyacın
        <textarea
          name="message"
          required
          rows={5}
          maxLength={2000}
          placeholder="Projeni, rolü veya birlikte çalışmak istediğin konuyu yaz."
        />
      </label>
      <div className={styles.actions}>
        <button type="submit" data-magnetic>
          Mesajı gönder
          <span aria-hidden="true">↘</span>
        </button>
        <p role="status" className={styles.note}>
          {sent
            ? "Mesajın ulaştı. En kısa sürede dönüş yapacağım."
            : "Adın, e-postan ve ihtiyacın doğrudan bana iletilir."}
        </p>
      </div>
    </form>
  );
}
