"use client";

import { useEffect } from "react";

const BILDER = 24, B = 720, H = 406; // 24 Bilder je Szene, 4 nebeneinander
const klemme = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

/** Bewegt die Comic-Szenen: im Lauftext mit dem Scrollen, sonst einmal beim Hinscrollen. Zeichnet selbst nichts. */
export function RatgeberLauf() {
  useEffect(() => {
    const wurzel = document.querySelector<HTMLElement>(".ratgeber");
    if (!wurzel) return;
    const alle = <T extends HTMLElement = HTMLElement>(s: string) => Array.from(wurzel.querySelectorAll<T>(s));
    const ende = new AbortController(), { signal } = ende;
    const ruhig = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const vibriere = () => { try { navigator.vibrate?.(10); } catch { /* nicht unterstützt */ } };

    const bogen = new Map<string, HTMLImageElement>();
    const stand = new WeakMap<HTMLCanvasElement, { soll: number; ist: number }>();
    const spielt = new WeakSet<HTMLCanvasElement>();
    const name = (c: HTMLCanvasElement) => c.dataset.szene ?? "";
    const fertig = (n: string) => { const b = bogen.get(n); return b && b.complete && b.naturalWidth > 0 ? b : null; };

    const male = (c: HTMLCanvasElement, f: number) => {
      const s = stand.get(c) ?? { soll: 0, ist: -1 };
      s.soll = f; stand.set(c, s);
      const b = fertig(name(c)), n = Math.round(klemme(f) * (BILDER - 1));
      if (!b || n === s.ist) return;
      s.ist = n;
      c.getContext("2d")?.drawImage(b, (n % 4) * B, (n >> 2) * H, B, H, 0, 0, B, H);
    };
    const lade = (n: string) => {
      if (bogen.has(n)) return;
      const b = new Image();
      b.onload = () => { if (!signal.aborted) alle<HTMLCanvasElement>(`canvas[data-szene="${n}"]`).forEach((c) => male(c, stand.get(c)?.soll ?? 0)); };
      b.src = `/ratgeber/${n}.webp`;
      bogen.set(n, b);
    };
    const spiele = (c: HTMLCanvasElement, dauer = 3600) => {
      if (spielt.has(c)) return;
      lade(name(c));
      if (ruhig) { male(c, 1); return; }
      spielt.add(c);
      let start = 0;
      const lauf = (t: number) => {
        if (signal.aborted) return;
        if (fertig(name(c))) {
          start ||= t;
          const f = (t - start) / dauer;
          male(c, f);
          if (f >= 1) { spielt.delete(c); return; }
        }
        requestAnimationFrame(lauf);
      };
      requestAnimationFrame(lauf);
    };

    // Szenen außerhalb des Lauftexts: einmal abspielen, wenn sie ins Bild kommen
    const auge = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) spiele(e.target as HTMLCanvasElement); }), { threshold: 0.55 });
    alle(".auto canvas, .karte canvas, .schluss canvas").forEach((c) => auge.observe(c));
    alle(".karte").forEach((k) => k.addEventListener("pointerenter", (e) => {
      const c = k.querySelector("canvas");
      if (e.pointerType === "mouse" && c) spiele(c, 2600);
    }, { signal }));

    // Lauftext: Szene, Übergang und gelbe Balken hängen am Scrollen
    const lauftext = wurzel.querySelector<HTMLElement>(".lauf"), buehne = wurzel.querySelector<HTMLElement>(".buehne");
    let raf = 0;
    if (lauftext && buehne) {
      const schritte = alle(".schritt"), lagen = alle(".lage"), balken = alle(".punkte b");
      const zeichne = () => {
        raf = 0;
        const handy = innerWidth <= 860;
        const linie = handy ? Math.min(buehne.getBoundingClientRect().bottom, innerHeight * 0.6) + innerHeight * 0.22 : innerHeight * 0.62;
        const nah = lauftext.getBoundingClientRect().top < innerHeight * 1.6;
        schritte.forEach((s, i) => {
          const r = s.getBoundingClientRect(), p = (linie - r.top) / r.height;
          const c = lagen[i].querySelector("canvas") as HTMLCanvasElement;
          if (nah && p > -1.3 && p < 2.2) lade(name(c));
          male(c, klemme((p - 0.06) / 0.72));
          if (i > 0) {
            const w = ruhig ? (p > 0 ? 1 : 0) : klemme((p + 0.05) / 0.13), x = 118 - w * 136;
            lagen[i].style.clipPath = `polygon(${x + 8}% 0, 120% 0, 120% 100%, ${x - 8 + 8 * w}% 100%)`;
          }
          s.classList.toggle("an", (p > 0 && p < 1.02) || (i === 0 && p <= 0));
          balken[i].style.setProperty("--f", `${klemme(p) * 100}%`);
        });
      };
      const bitte = () => { if (!raf) raf = requestAnimationFrame(zeichne); };
      addEventListener("scroll", bitte, { passive: true, signal });
      addEventListener("resize", bitte, { signal });
      alle(".punkte button").forEach((b, i) => b.addEventListener("click", () => {
        const r = schritte[i].getBoundingClientRect();
        scrollTo({ top: r.top + scrollY - (innerWidth <= 860 ? buehne.offsetHeight - 6 : -r.height * 0.12), behavior: ruhig ? "auto" : "smooth" });
        vibriere();
      }, { signal }));
      bitte();
    }

    // Häkchen bleiben auf diesem Gerät gespeichert
    alle<HTMLInputElement>(".liste input").forEach((i) => {
      try { i.checked = localStorage.getItem(`rg-${i.id}`) === "1"; } catch { /* Speicher gesperrt */ }
      i.addEventListener("change", () => {
        try { localStorage.setItem(`rg-${i.id}`, i.checked ? "1" : "0"); } catch { /* Speicher gesperrt */ }
        vibriere();
      }, { signal });
    });

    return () => { ende.abort(); auge.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  return null;
}
