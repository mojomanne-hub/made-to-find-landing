"use client";

import { useEffect } from "react";

type Punkt = [number, number];

/**
 * Wo die Gegenstände im Regalbild liegen (Anteil von Breite/Höhe, 0 bis 1).
 * desktop = d-lit.webp, handy = m-lit.webp, schild = Höhe des weißen Schilds.
 * Reihenfolge wie SUCHE in app/page.tsx.
 */
const ZIELE: { name: string; ort: string; desktop: Punkt; handy: Punkt; schild: number }[] = [
  { name: "Akkuschrauber", ort: "Garage, Regal 2, Mitte", desktop: [0.6971, 0.5193], handy: [0.5112, 0.5198], schild: 0.642 },
  { name: "Hausschlüssel", ort: "Garage, Regal 2, am Haken", desktop: [0.7346, 0.2336], handy: [0.5668, 0.2272], schild: 0.31 },
  { name: "Weihnachtsdeko", ort: "Garage, Regal 2, oben", desktop: [0.6193, 0.295], handy: [0.3628, 0.289], schild: 0.385 },
  { name: "Fußball", ort: "Garage, Regal 2, unten", desktop: [0.7262, 0.8188], handy: [0.5668, 0.8265], schild: 0.9 }
];

const klemme = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

/** Lichtkegel, Scroll-Fahrt ins Fach, Überblendungen und kurzes Vibrieren. Zeichnet selbst nichts. */
export function LichtBewegung() {
  useEffect(() => {
    const $ = (id: string) => document.getElementById(id) as HTMLElement;
    const alle = (s: string) => Array.from(document.querySelectorAll<HTMLElement>(`.licht ${s}`));
    const ende = new AbortController();
    const { signal } = ende;
    const ruhig = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const pin = $("pin"), stage = $("stage"), scene = $("scene"), lit = $("lit"), tag = $("tag"), chips = $("chips"), hinweis = $("hinweis");
    const so = $("so"), innen = $("so-bild"), far = $("far"), near = $("near");
    const weg = Array.from($("way").children);
    const knoepfe = Array.from(chips.querySelectorAll("button"));
    const tagName = tag.querySelector("b") as HTMLElement;
    const tagOrt = tag.querySelector("span") as HTMLElement;

    let W = 0, H = 0, handy = false, bw = 0, bh = 0, ox = 0, oy = 0, basis = 0;
    let x = 0, y = 0, rad = 0, zx = 0, zy = 0, zr = 0;
    let schild = -1, raf = 0, scrollRaf = 0;

    const vibriere = () => { try { navigator.vibrate?.(10); } catch { /* nicht unterstützt */ } };

    const messen = () => {
      W = scene.clientWidth; H = scene.clientHeight; handy = innerWidth <= 800;
      const a = handy ? 1 : 16 / 9;
      bw = Math.max(W, H * a); bh = bw / a; ox = (W - bw) / 2; oy = (H - bh) / 2;
      basis = handy ? Math.max(92, bh * 0.25) : Math.max(210, bh * 0.36);
    };
    const punkt = (u: number, v: number): Punkt => [ox + u * bw, oy + v * bh];
    const ziel = (i: number) => punkt(...(handy ? ZIELE[i].handy : ZIELE[i].desktop));

    const zeigeSchild = (i: number) => {
      knoepfe.forEach((b, k) => b.setAttribute("aria-pressed", String(k === i)));
      if (i < 0) { tag.classList.remove("on"); return; }
      if (chips.scrollWidth > chips.clientWidth) chips.scrollTo({ left: knoepfe[i].offsetLeft - chips.offsetLeft - 40, behavior: ruhig ? "auto" : "smooth" });
      tagName.textContent = ZIELE[i].name;
      tagOrt.textContent = ZIELE[i].ort;
    };

    const anstossen = () => { if (!raf) raf = requestAnimationFrame(schritt); };
    const schritt = () => {
      raf = 0;
      const e = ruhig ? 1 : 0.14;
      x += (zx - x) * e; y += (zy - y) * e; rad += (zr - rad) * e;
      lit.style.setProperty("--x", `${x.toFixed(1)}px`);
      lit.style.setProperty("--y", `${y.toFixed(1)}px`);
      lit.style.setProperty("--rad", `${rad.toFixed(1)}px`);
      if (schild >= 0) {
        const z = ZIELE[schild], p = punkt((handy ? z.handy : z.desktop)[0], z.schild);
        const halb = tag.offsetWidth / 2 + 10, hoch = tag.offsetHeight;
        const oben = p[1] + 8 + hoch > H - 6 ? ziel(schild)[1] - bh * 0.075 - hoch - 6 : p[1] + 8;
        scene.style.setProperty("--tx", `${klemme(p[0], halb, W - halb)}px`);
        scene.style.setProperty("--ty", `${Math.max(8, oben)}px`);
      }
      tag.classList.toggle("on", schild >= 0 && Math.hypot(zx - x, zy - y) < 16);
      if (Math.abs(zx - x) + Math.abs(zy - y) + Math.abs(zr - rad) > 0.4) anstossen();
    };
    const leuchte = (p: Punkt, i: number, r = basis) => {
      zx = p[0]; zy = p[1]; zr = r;
      if (i !== schild) { schild = i; zeigeSchild(i); }
      anstossen();
    };

    // Wohin man zuletzt geleuchtet hat (Startpunkt: Akkuschrauber). Beim Weiterscrollen geht das ganze Regal an.
    let hier: Punkt = [0, 0], hierSchild = 0;
    const beleuchten = () => {
      const f = klemme((-pin.getBoundingClientRect().top / innerHeight - 0.06) / 0.34);
      const mitte = punkt(handy ? 0.5 : 0.697, 0.5);
      leuchte([hier[0] + (mitte[0] - hier[0]) * f, hier[1] + (mitte[1] - hier[1]) * f], f > 0 ? -1 : hierSchild, basis + (Math.hypot(W, H) * 1.9 - basis) * f * f);
    };
    const leuchteAuf = (p: Punkt, i: number) => { hier = p; hierSchild = i; beleuchten(); };

    const beiZeiger = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest("a,button")) return;
      const r = scene.getBoundingClientRect();
      if (e.clientY < r.top || e.clientY > r.bottom) return;
      const p: Punkt = [e.clientX - r.left, e.clientY - r.top];
      const i = ZIELE.findIndex((_, k) => { const q = ziel(k); return Math.hypot(q[0] - p[0], q[1] - p[1]) < bh * 0.075; });
      if (i >= 0 && i !== schild) vibriere();
      hinweis.classList.add("weg");
      leuchteAuf(p, i);
    };

    const beiScroll = () => {
      scrollRaf = 0;
      // 1. Regal: scrollt ganz normal mit, wird dabei hell und blendet dann aus
      scene.style.opacity = String(klemme((pin.getBoundingClientRect().bottom / innerHeight - 0.08) / 0.5));
      beleuchten();
      // 2. Fahrt ins richtige Fach
      const box = so.getBoundingClientRect(), top = box.top / innerHeight;
      so.style.setProperty("--cut", `${(-24 + 24 * klemme(top * 9)).toFixed(1)}%`);
      innen.style.opacity = String(Math.min(klemme((1.02 - top) / 0.7), klemme((box.bottom / innerHeight - 0.12) / 0.75)));
      // beginnt schon beim Hereinscrollen, damit das Bild nur ganz kurz stehen bleibt
      const vorlauf = 0.45 * innerHeight;
      const q = klemme((vorlauf - box.top) / (vorlauf + box.height - innerHeight)), B = innen.clientWidth, T = innen.clientHeight, z = klemme(q / 0.72), e = z * z * (3 - 2 * z);
      const S = Math.max(B, T), X = (B - S) / 2 + 0.505 * S, Y = (T - S) / 2 + 0.53 * S;
      far.style.transformOrigin = `${X}px ${Y}px`;
      far.style.transform = `translate(${(B / 2 - X) * e}px,${(T * 0.42 - Y) * e}px) scale(${1 + 2 * e})`;
      const n = klemme((q - 0.5) / 0.2);
      far.style.opacity = String(1 - n);
      near.style.opacity = String(n);
      near.style.transform = `scale(${1.22 - 0.22 * klemme((q - 0.5) / 0.5)})`;
      weg.forEach((l, i) => l.classList.toggle("on", q >= [0, 0.15, 0.35, 0.6][i]));
    };

    const neu = () => { messen(); schild = -9; if (hierSchild < 0) hierSchild = 0; hier = ziel(hierSchild); beiScroll(); };

    knoepfe.forEach((b, i) => b.addEventListener("click", () => { hinweis.classList.add("weg"); leuchteAuf(ziel(i), i); }, { signal }));
    alle(".btn, .gp, .art, .chips button").forEach((b) => b.addEventListener("click", vibriere, { signal }));
    alle(".mob a").forEach((a) => a.addEventListener("click", () => a.closest("details")?.removeAttribute("open"), { signal }));
    stage.addEventListener("pointermove", beiZeiger, { signal });
    stage.addEventListener("pointerdown", beiZeiger, { signal });
    addEventListener("scroll", () => { if (!scrollRaf) scrollRaf = requestAnimationFrame(beiScroll); }, { passive: true, signal });
    addEventListener("resize", neu, { signal });

    messen();
    [x, y] = punkt(handy ? 0.2 : 0.55, 0.1);
    rad = basis * 0.6;
    neu();

    // Am Handy gibt es kein Hover: Kacheln hellen auf, wenn sie in der Bildmitte sind
    const sichtbar = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("lit-on", e.isIntersecting)), { rootMargin: "-34% 0px -34% 0px" });
    if (matchMedia("(hover: none)").matches) alle(".tile").forEach((t) => sichtbar.observe(t));

    return () => { ende.abort(); sichtbar.disconnect(); cancelAnimationFrame(raf); cancelAnimationFrame(scrollRaf); };
  }, []);

  return null;
}
