"use client";

import { useEffect, useRef } from "react";
import { site } from "@/content/site";
import styles from "./experience.module.css";

export function Experience() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const loaderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(min-width: 761px) and (hover: hover) and (pointer: fine)");
    let dispose = () => {};

    const setup = () => {
      dispose();
      const reduced = media.matches;
      const desktop = fine.matches && !reduced;
      const canvas = canvasRef.current;
      const context = canvas?.getContext("2d");
      const cursor = cursorRef.current;
      const progress = progressRef.current;
      const root = document.documentElement;
      const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-section]"));
      const stories = Array.from(document.querySelectorAll<HTMLElement>("[data-story]"));
      const storyLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>("[data-story-link]"));
      const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>("[data-section-link]"));
      const revealElements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
      const layers = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
      const sculpture = document.querySelector<HTMLElement>("[data-parallax='0.13']");
      let width = window.innerWidth;
      let height = window.innerHeight;
      let pageHeight = Math.max(1, document.documentElement.scrollHeight - height);
      let sectionPositions: number[] = [];
      let storyPositions: number[] = [];
      let pointerX = width * .5;
      let pointerY = height * .4;
      let cursorX = pointerX;
      let cursorY = pointerY;
      let pointerPresent = false;
      let frame = 0;
      let scrollFrame = 0;
      let lastPaint = 0;
      let tick = 0;
      let activeTilt: HTMLElement | null = null;
      let activeMagnet: HTMLElement | null = null;
      let tiltBounds: DOMRect | null = null;
      let magnetBounds: DOMRect | null = null;
      let particles: { x: number; y: number; size: number; phase: number }[] = [];
      const cleanups: (() => void)[] = [];

      const measure = () => {
        width = window.innerWidth;
        height = window.innerHeight;
        pageHeight = Math.max(1, root.scrollHeight - height);
        sectionPositions = sections.map(section => section.getBoundingClientRect().top + window.scrollY);
        storyPositions = stories.map(story => story.getBoundingClientRect().top + window.scrollY);
        const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
        if (canvas && context) {
          canvas.width = Math.floor(width * ratio);
          canvas.height = Math.floor(height * ratio);
          context.setTransform(ratio, 0, 0, ratio, 0, 0);
        }
        particles = Array.from({ length: width < 760 ? 18 : 42 }, (_, i) => ({ x: ((i * 7919 + 17) % 1000) / 1000 * width, y: ((i * 3571 + 101) % 1000) / 1000 * height, size: i % 3 === 0 ? 1.2 : .7, phase: i * 1.7 }));
      };

      const resetTilt = () => {
        if (activeTilt) { activeTilt.style.removeProperty("--tilt-x"); activeTilt.style.removeProperty("--tilt-y"); }
        activeTilt = null;
        tiltBounds = null;
      };
      const resetMagnet = () => {
        if (activeMagnet) { activeMagnet.style.removeProperty("--mag-x"); activeMagnet.style.removeProperty("--mag-y"); }
        activeMagnet = null;
        magnetBounds = null;
      };

      const updateScroll = () => {
        scrollFrame = 0;
        const scroll = window.scrollY;
        if (progress) progress.style.transform = `scaleY(${Math.min(1, Math.max(0, scroll / pageHeight))})`;
        root.dataset.scrolled = String(scroll > 40);
        const threshold = scroll + height * .35;
        let current = 0;
        sectionPositions.forEach((position, i) => { if (position <= threshold) current = i; });
        navLinks.forEach(link => {
          const active = link.getAttribute("href") === `#${sections[current]?.id}`;
          if (active) link.setAttribute("aria-current", "location"); else link.removeAttribute("aria-current");
        });
        let currentStory = 0;
        storyPositions.forEach((position, i) => { if (position <= scroll + height * .55) currentStory = i; });
        stories.forEach((story, i) => { story.dataset.active = String(i === currentStory); });
        storyLinks.forEach((link, i) => { if (i === currentStory) link.setAttribute("aria-current", "step"); else link.removeAttribute("aria-current"); });
        if (!reduced && width > 760 && scroll < height * 1.6) {
          layers.forEach(layer => { layer.style.transform = `translate3d(0, ${scroll * Number(layer.dataset.parallax)}px, 0)`; });
          if (sculpture) sculpture.style.scale = String(1 - Math.min(scroll / height, 1) * .08);
        } else if (width <= 760 || reduced) {
          layers.forEach(layer => { layer.style.removeProperty("transform"); layer.style.removeProperty("scale"); });
        }
      };
      const onScroll = () => {
        resetTilt();
        resetMagnet();
        if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScroll);
      };
      const onResize = () => { measure(); updateScroll(); };
      measure();
      updateScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onResize, { passive: true });
      const resizeObserver = new ResizeObserver(onResize);
      resizeObserver.observe(document.body);

      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const element = entry.target as HTMLElement;
            element.removeAttribute("data-pending");
            if (!reduced) element.dataset.visible = "true";
            observer.unobserve(element);
          }
        });
      }, { threshold: .06, rootMargin: "0px 0px -30px 0px" });
      revealElements.forEach(element => {
        if (!reduced && element.getBoundingClientRect().top > height && !element.dataset.visible) element.dataset.pending = "true";
        observer.observe(element);
      });

      const onPointer = (event: PointerEvent) => {
        if (event.pointerType === "touch") return;
        pointerX = event.clientX;
        pointerY = event.clientY;
        pointerPresent = true;
        const target = event.target instanceof Element ? event.target : null;
        const nextTilt = target?.closest<HTMLElement>("[data-tilt]") ?? null;
        if (nextTilt !== activeTilt) {
          resetTilt();
          activeTilt = nextTilt;
          tiltBounds = nextTilt?.getBoundingClientRect() ?? null;
        }
        const nextMagnet = target?.closest<HTMLElement>("[data-magnetic]") ?? null;
        if (nextMagnet !== activeMagnet) {
          resetMagnet();
          activeMagnet = nextMagnet;
          magnetBounds = nextMagnet?.getBoundingClientRect() ?? null;
        }
        if (cursor) { cursor.dataset.hover = String(!!target?.closest("a,button,input,textarea")); cursor.dataset.visible = "true"; }
      };
      const onLeave = () => { pointerPresent = false; resetTilt(); resetMagnet(); if (cursor) cursor.dataset.visible = "false"; };
      if (desktop) {
        window.addEventListener("pointermove", onPointer, { passive: true });
        document.addEventListener("pointerleave", onLeave);
        window.addEventListener("blur", onLeave);
      }

      const draw = () => {
        if (!context || !canvas) return;
        context.clearRect(0, 0, width, height);
        const px = pointerPresent ? (pointerX / width - .5) * 12 : 0;
        const py = pointerPresent ? (pointerY / height - .5) * 12 : 0;
        const points = particles.map(p => ({ x: p.x + Math.sin(tick * .12 + p.phase) * 12 + px, y: p.y + Math.cos(tick * .1 + p.phase) * 10 + py, size: p.size }));
        context.fillStyle = "rgba(133,200,220,.4)";
        points.forEach(p => { context.beginPath(); context.arc(p.x, p.y, p.size, 0, Math.PI * 2); context.fill(); });
        if (width > 760) points.forEach((p, i) => {
          for (let j = i + 1; j < points.length; j++) {
            const q = points[j];
            const distance = Math.hypot(p.x - q.x, p.y - q.y);
            if (distance < 135) { context.strokeStyle = `rgba(113,246,233,${(1 - distance / 135) * .07})`; context.beginPath(); context.moveTo(p.x, p.y); context.lineTo(q.x, q.y); context.stroke(); }
          }
        });
      };
      const animate = (time: number) => {
        if (document.hidden || reduced) { frame = 0; return; }
        if (desktop && cursor && pointerPresent) {
          cursorX += (pointerX - cursorX) * .16;
          cursorY += (pointerY - cursorY) * .16;
          cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`;
          if (activeTilt && tiltBounds) {
            const x = (pointerX - tiltBounds.left) / tiltBounds.width;
            const y = (pointerY - tiltBounds.top) / tiltBounds.height;
            activeTilt.style.setProperty("--tilt-x", `${(y - .5) * -5}deg`);
            activeTilt.style.setProperty("--tilt-y", `${(x - .5) * 5}deg`);
            activeTilt.style.setProperty("--spot-x", `${x * 100}%`);
            activeTilt.style.setProperty("--spot-y", `${y * 100}%`);
          }
          if (activeMagnet && magnetBounds) {
            activeMagnet.style.setProperty("--mag-x", `${(pointerX - magnetBounds.left - magnetBounds.width / 2) * .12}px`);
            activeMagnet.style.setProperty("--mag-y", `${(pointerY - magnetBounds.top - magnetBounds.height / 2) * .16}px`);
          }
        }
        // Keep ambient drawing at display cadence, capped at 60 fps on fast panels.
        if (time - lastPaint >= 1000 / 60 - 1) { tick += Math.min((time - lastPaint) / 1000, .05); draw(); lastPaint = time; }
        frame = requestAnimationFrame(animate);
      };
      const visibility = () => { if (document.hidden) { cancelAnimationFrame(frame); frame = 0; } else if (!frame && !reduced) frame = requestAnimationFrame(animate); };
      if (!reduced) frame = requestAnimationFrame(animate);
      document.addEventListener("visibilitychange", visibility);

      const scramble = document.querySelector<HTMLElement>("[data-scramble]");
      let scrambleFrame = 0;
      let scrambleTimer: ReturnType<typeof setTimeout> | undefined;
      let restoreText = () => {};
      if (scramble && !reduced) {
        const original = scramble.textContent ?? "";
        const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
        restoreText = () => { scramble.textContent = original; cancelAnimationFrame(scrambleFrame); };
        const run = () => {
          cancelAnimationFrame(scrambleFrame);
          const start = performance.now();
          const update = (now: number) => {
            const elapsed = now - start;
            const settled = Math.floor(elapsed / 60);
            scramble.textContent = Array.from(original).map((letter, i) => i < settled || letter === " " ? letter : glyphs[(Math.floor(elapsed / 40) + i * 7) % glyphs.length]).join("");
            if (elapsed < original.length * 60 + 60) scrambleFrame = requestAnimationFrame(update); else restoreText();
          };
          scrambleFrame = requestAnimationFrame(update);
        };
        scrambleTimer = setTimeout(run, 1200);
        scramble.addEventListener("pointerenter", run);
        cleanups.push(() => scramble.removeEventListener("pointerenter", run));
      }
      if (loaderRef.current && reduced) loaderRef.current.style.display = "none";

      dispose = () => {
        cancelAnimationFrame(frame);
        cancelAnimationFrame(scrollFrame);
        clearTimeout(scrambleTimer);
        restoreText();
        observer.disconnect();
        resizeObserver.disconnect();
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onResize);
        window.removeEventListener("pointermove", onPointer);
        window.removeEventListener("blur", onLeave);
        document.removeEventListener("pointerleave", onLeave);
        document.removeEventListener("visibilitychange", visibility);
        cleanups.forEach(cleanup => cleanup());
        resetTilt();
        resetMagnet();
        if (cursor) cursor.dataset.visible = "false";
        if (context) context.clearRect(0, 0, width, height);
        layers.forEach(layer => { layer.style.removeProperty("transform"); layer.style.removeProperty("scale"); });
        revealElements.forEach(element => { element.removeAttribute("data-pending"); element.removeAttribute("data-visible"); });
      };
    };
    setup();
    media.addEventListener("change", setup);
    fine.addEventListener("change", setup);
    return () => { dispose(); media.removeEventListener("change", setup); fine.removeEventListener("change", setup); };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
      <div ref={loaderRef} className={styles.loader} aria-hidden="true"><span className={styles.loaderLogo}>UK<span>_</span></span><span className={styles.loaderTrack}><i /></span><span className={styles.loaderLabel}>FİKİRDEN ÜRÜNE</span></div>
      <div ref={cursorRef} className={styles.cursor} aria-hidden="true"><span /><i /></div>
      <nav className={styles.rail} aria-label="Bölüm ilerlemesi"><div className={styles.railTrack}><div ref={progressRef} /></div><a href="#giris" data-section-link aria-label="Giriş"><span />00</a>{site.navigation.map((item, i) => <a key={item.href} href={item.href} data-section-link aria-label={item.label}><span />0{i + 1}</a>)}</nav>
    </>
  );
}
