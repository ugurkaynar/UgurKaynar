import type { CSSProperties, ReactNode } from "react";
import { ContactForm } from "@/components/home/contact-form";
import { site } from "@/content/site";
import styles from "./home-page-content.module.css";

function SectionLabel({ index, children }: { index: string; children: ReactNode }) {
  return <p className={styles.sectionLabel}><span>{index}</span><span>{children}</span><span aria-hidden="true">↗</span></p>;
}

// A projected torus drawn as a light wireframe; no image download or WebGL runtime.
function OrbitSculpture() {
  function point(u: number, v: number) {
    const radius = 144 + 57 * Math.cos(v);
    const x = radius * Math.cos(u);
    const y = radius * Math.sin(u);
    const z = 57 * Math.sin(v);
    const ry = y * .54 - z * .842;
    const rz = y * .842 + z * .54;
    const rx = x * .91 + rz * .414;
    const px = rx * .91 - ry * .414;
    const py = rx * .414 + ry * .91;
    return `${(260 + px).toFixed(2)},${(260 + py).toFixed(2)}`;
  }
  return (
    <div className={styles.orbitScene} aria-hidden="true" data-parallax="0.13">
      <div className={styles.orbitHalo} />
      <div className={styles.orbitGuide}><i /><i /><i /><i /></div>
      <span className={styles.orbitCoordinate}>X / 0.71<br />Y / 0.93</span>
      <svg className={styles.sculpture} viewBox="0 0 520 520" fill="none">
        <defs>
          <linearGradient id="orbit-spectrum" x1="60" y1="70" x2="430" y2="430" gradientUnits="userSpaceOnUse"><stop stopColor="#a28aff" /><stop offset=".4" stopColor="#67a7ef" /><stop offset=".73" stopColor="#71f6e9" /><stop offset="1" stopColor="#c8fff8" /></linearGradient>
        </defs>
        <g stroke="url(#orbit-spectrum)" strokeWidth=".85">
          {Array.from({ length: 68 }, (_, i) => <path key={`u${i}`} opacity={.3 + .5 * (i / 68)} d={`M${Array.from({ length: 65 }, (_, j) => point(i / 68 * Math.PI * 2, j / 64 * Math.PI * 2)).join(" L")} Z`} />)}
          {Array.from({ length: 22 }, (_, i) => <path key={`v${i}`} opacity=".42" d={`M${Array.from({ length: 97 }, (_, j) => point(j / 96 * Math.PI * 2, i / 22 * Math.PI * 2)).join(" L")} Z`} />)}
        </g>
      </svg>
      <span className={styles.orbitTag}><i /> FİKİRDEN ÜRÜNE</span>
      <span className={styles.orbitCaption}>VERİ × DENEYİM × MÜHENDİSLİK</span>
    </div>
  );
}

function ProjectVisual({ index }: { index: number }) {
  return (
    <div className={`${styles.projectVisual} ${styles[`visual${index}`]}`} aria-hidden="true">
      <span className={styles.visualLabel}>0{index + 1} / {['PİYASA SİNYALİ', 'KARAR AĞI', 'DENGE', 'UYKU DÖNGÜSÜ', 'BİLGİ MİMARİSİ'][index]}</span>
      {index === 0 ? <svg viewBox="0 0 600 180" fill="none"><path className={styles.chartGrid} d="M0 40H600 M0 90H600 M0 140H600 M100 0V180 M200 0V180 M300 0V180 M400 0V180 M500 0V180" /><path className={styles.chartFill} d="M0 150L35 130L65 140L90 95L120 110L150 80L185 105L215 62L250 86L290 70L320 96L355 48L390 62L420 32L455 50L490 19L520 37L555 12L600 25V180H0Z" /><path className={styles.chartLine} d="M0 150L35 130L65 140L90 95L120 110L150 80L185 105L215 62L250 86L290 70L320 96L355 48L390 62L420 32L455 50L490 19L520 37L555 12L600 25" /></svg> : index === 1 ? <div className={styles.network}><i /><i /><i /><i /><i /><span>+</span></div> : index === 2 ? <div className={styles.breath}><i /><i /><i /><span>◎</span></div> : index === 3 ? <svg viewBox="0 0 400 150" fill="none">{[0, 1, 2, 3, 4].map(i => <path key={i} stroke="currentColor" opacity={1 - i * .16} transform={`translate(0 ${i * 12})`} d="M0 60C30 60 30 10 60 10S90 110 120 70S150 10 180 40S210 100 240 60S270 10 300 35S350 95 400 30" />)}</svg> : <div className={styles.books}>{[0, 1, 2, 3, 4, 5, 6].map(i => <i key={i} style={{ '--book': i } as CSSProperties} />)}</div>}
      <span className={styles.visualCross}>+</span>
    </div>
  );
}

export function HomePageContent() {
  const [firstName, ...lastName] = site.name.split(" ");
  return (
    <>
      <section className={styles.hero} id="giris" data-section aria-labelledby="giris-baslik">
        <div className={styles.heroGrid} aria-hidden="true" data-parallax="0.06" />
        <div className={styles.heroTop}><p className={styles.eyebrow}><span />{site.role}</p><span className={styles.edition}>KİŞİSEL PORTFOLYO / 001</span></div>
        <div className={styles.heroMain}>
          <div className={styles.heroCopy}>
            <p className={styles.heroKicker}>MERHABA, BEN</p>
            <h1 id="giris-baslik" aria-label={site.name}><span>{firstName}</span><span className={styles.chromeName} data-scramble>{lastName.join(" ")}</span><span className={styles.nameDot} aria-hidden="true">.</span></h1>
            <p className={styles.headline}>{site.headline}</p>
            <div className={styles.heroActions}><a href="#isler" className={styles.primaryLink} data-magnetic>Çalışmaları incele <span aria-hidden="true">↗</span></a><a href="#hakkinda" className={styles.secondaryLink} data-magnetic>Hikâyemi keşfet <span aria-hidden="true">↓</span></a></div>
          </div>
          <OrbitSculpture />
        </div>
        <div className={styles.heroBottom}>
          <a className={styles.scrollCue} href="#hakkinda"><span aria-hidden="true">↓</span> Aşağı kaydır</a>
          <p>{site.summary}</p>
          <span className={styles.heroIndex}>00 <span>/ 04</span></span>
        </div>
      </section>

      <section className={`${styles.section} ${styles.about}`} id="hakkinda" data-section aria-labelledby="hakkinda-baslik">
        <SectionLabel index="01">Profil</SectionLabel>
        <div className={styles.aboutLayout}>
          <div className={styles.aboutIntro} data-reveal>
            <span className={styles.overline}>KODUN ARKASINDAKİ İNSAN</span>
            <h2 id="hakkinda-baslik">{site.about.title}<span className={styles.accent}>.</span></h2>
            <div className={styles.profileEmblem} aria-hidden="true"><span>UK</span><i /><i /><span className={styles.emblemLabel}>DÜŞÜN. TASARLA. GELİŞTİR.</span></div>
            <nav className={styles.storyNav} aria-label="Biyografi akışı"><a href="#hikaye-1" data-story-link="hikaye-1"><span>01</span> Ürünler & deneyim <span>↗</span></a><a href="#hikaye-2" data-story-link="hikaye-2"><span>02</span> Mühendislik & amaç <span>↗</span></a></nav>
          </div>
          <div className={styles.biography}>
            <div className={styles.timeline}>
              {site.about.paragraphs.map((paragraph, index) => <article className={styles.story} id={`hikaye-${index + 1}`} data-story key={paragraph} data-reveal><span className={styles.storyNode} aria-hidden="true" /><span className={styles.overline}>0{index + 1} / {index === 0 ? 'ÜRÜNLER & DENEYİM' : 'MÜHENDİSLİK & AMAÇ'}</span><p>{paragraph}</p></article>)}
            </div>
            <dl className={styles.facts} data-reveal>{site.about.facts.map((fact, index) => <div key={fact.label}><dt><span aria-hidden="true">0{index + 1}</span>{fact.label}</dt><dd>{index === 2 && <i className={styles.statusDot} />}{fact.value}</dd></div>)}</dl>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.skillsSection}`} id="yetenekler" data-section aria-labelledby="yetenekler-baslik">
        <SectionLabel index="02">Yaklaşım</SectionLabel>
        <div className={styles.sectionHeading} data-reveal><h2 id="yetenekler-baslik">{site.skills.title}<span className={styles.accent}>.</span></h2><p>{site.skills.lead}</p></div>
        <div className={styles.skillGrid}>{site.skills.groups.map((group, index) => <div data-reveal style={{ '--reveal-delay': `${index * 100}ms` } as CSSProperties} key={group.title}><article className={styles.skill} data-tilt data-spotlight><div className={styles.skillTop}><span className={styles.skillSymbol} aria-hidden="true">{['</>', '⌘', '⠿'][index]}</span><span>0{index + 1} / 03</span></div><h3>{group.title}</h3><p>{group.text}</p><div className={styles.skillTrack} aria-hidden="true"><i /><span>↗</span></div></article></div>)}</div>
      </section>

      <section className={`${styles.section} ${styles.workSection}`} id="isler" data-section aria-labelledby="isler-baslik">
        <SectionLabel index="03">Seçili projeler</SectionLabel>
        <div className={styles.sectionHeading} data-reveal><h2 id="isler-baslik">{site.work.title}<span className={styles.accent}>.</span></h2><p>{site.work.lead}</p></div>
        {site.work.items.length > 0 ? <>
          <div className={styles.projectHub} data-reveal><div><span className={styles.statusDot} /><span>Proje ekosistemi</span><strong>{String(site.work.items.length).padStart(2, '0')}</strong><p>ürün · tek mühendislik yaklaşımı</p></div><a href="https://github.com/ugurkaynar?tab=repositories" target="_blank" rel="noreferrer" data-magnetic>Tüm depolar <span aria-hidden="true">↗</span></a></div>
          <div className={styles.workList}>{site.work.items.map((item, index) => <div className={styles.workWrap} key={item.title} data-reveal><article className={styles.workItem} data-tilt data-spotlight><ProjectVisual index={index} /><div className={styles.workContent}><div className={styles.workTop}><span>0{index + 1}</span><span>{item.category}</span><span aria-hidden="true">↗</span></div><h3>{item.title}</h3><p className={styles.workSummary}>{item.summary}</p><p className={styles.workDetail}>{item.detail}</p><div className={styles.workFooter}><ul aria-label={`${item.title} teknolojileri`}>{item.stack.map(technology => <li key={technology}>{technology}</li>)}</ul><div className={styles.workLinks}>{item.live && <a href={item.live} target="_blank" rel="noreferrer" data-magnetic>Canlı demo <span aria-hidden="true">↗</span></a>}<a href={item.repository} target="_blank" rel="noreferrer" data-magnetic>GitHub <span aria-hidden="true">↗</span></a></div></div></div></article></div>)}</div>
        </> : <div className={styles.emptyWork}><span>Proje alanı</span><p>{site.work.empty}</p></div>}
      </section>

      <section className={`${styles.section} ${styles.contact}`} id="iletisim" data-section aria-labelledby="iletisim-baslik">
        <SectionLabel index="04">İletişim</SectionLabel>
        <div className={styles.contactGrid}>
          <div className={styles.contactIntro} data-reveal><span className={styles.overline}><i className={styles.statusDot} /> YENİ OLASILIKLARA AÇIK</span><h2 id="iletisim-baslik">{site.contact.title}<span className={styles.accent}>↗</span></h2><p>{site.contact.text}</p><a className={styles.email} href={`mailto:${site.contact.email}`} data-magnetic>{site.contact.email} <span aria-hidden="true">↗</span></a><div className={styles.contactLinks}>{site.links.length ? site.links.map(link => <a key={link.href} href={link.href} target="_blank" rel="noreferrer" data-magnetic>{link.label} <span aria-hidden="true">↗</span></a>) : <p>İletişim bilgileri eklenecek.</p>}</div><span className={styles.contactDecoration} aria-hidden="true">{'{ }'}</span></div>
          <div className={styles.formPanel} data-reveal><div className={styles.formHeader}><span>YENİ BİR BAĞLANTI</span><span aria-hidden="true">● ● ●</span></div><ContactForm /></div>
        </div>
      </section>
    </>
  );
}
