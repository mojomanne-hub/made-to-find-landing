import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Karte, Rahmen, Schluss, Szene } from "../../../components/ratgeber-teile";
import { RATGEBER, amazonLink, findeRatgeber } from "../../../lib/ratgeber";
import "../ratgeber.css";

interface Props { params: Promise<{ slug: string }> }

export const dynamicParams = false;

export function generateStaticParams() {
  return RATGEBER.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = findeRatgeber((await params).slug);
  if (!r) return {};
  const url = `https://www.madetofind.de/ratgeber/${r.slug}`;
  return {
    title: r.seitentitel,
    description: r.beschreibung,
    alternates: { canonical: url },
    openGraph: { title: r.seitentitel, description: r.beschreibung, type: "article", url, images: [`https://www.madetofind.de/ratgeber/${r.szene}0p.webp`] }
  };
}

export default async function RatgeberSeite({ params }: Props) {
  const r = findeRatgeber((await params).slug);
  if (!r) notFound();
  const datum = new Date(r.datum).toLocaleDateString("de-DE", { day: "numeric", month: "long", year: "numeric" });

  return (
    <Rahmen>
      <article>
        <div className="w held">
          <div>
            <a className="zur" href="/ratgeber">Alle Ratgeber</a>
            <h1>{r.titel}</h1>
            <p className="unter">{r.untertitel}</p>
            <p>{r.einleitung}</p>
            <p className="stand">Stand: {datum}</p>
          </div>
          <div className="bild auto"><Szene name={`${r.szene}0`} text="Einstiegsszene" /></div>
        </div>

        <div className="w lauf">
          <div className="buehne">
            <div className="bild">
              {r.schritte.map((s, i) => <div className="lage" key={s.titel} style={{ zIndex: i + 1 }}><Szene name={`${r.szene}${i + 1}`} text={s.titel} /></div>)}
            </div>
            <div className="punkte">
              {r.schritte.map((s, i) => <button type="button" key={s.titel} aria-label={`Zu Schritt ${i + 1}: ${s.titel}`}><b /></button>)}
            </div>
          </div>
          <div className="texte">
            {r.schritte.map((s, i) => (
              <section className="schritt" key={s.titel}>
                <h2><i>{i + 1}</i>{s.titel}</h2>
                {s.absaetze.map((a) => <p key={a}>{a}</p>)}
                {s.liste && (
                  <ul className="liste">
                    {s.liste.map((l, k) => <li key={l}><label><input type="checkbox" id={`${r.szene}${i + 1}${k}`} /><span>{l}</span></label></li>)}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </div>
      </article>

      {r.video && (
        <div className="w video">
          <a className="bild" href={r.video} target="_blank" rel="noopener noreferrer" aria-label={`Video ansehen: ${r.titel} (YouTube)`}>
            <img src={`/ratgeber/${r.szene}0p.webp`} alt="" /><b />
          </a>
          <div><h2>Lieber als Video?</h2><p>Dasselbe in einer Minute. Das Video öffnet sich auf YouTube.</p></div>
        </div>
      )}

      <div className="w helfer">
        <h2>Hilfreiche Helfer <small>Anzeige</small></h2>
        <div>
          {r.helfer.map((h) => <a key={h.suche} href={amazonLink(h.suche)} target="_blank" rel="sponsored nofollow noopener noreferrer">{h.name}<span>Amazon</span></a>)}
        </div>
        <p className="stand">Werbung. Als Amazon-Partner verdiene ich an qualifizierten Verkäufen. Für dich ändert sich am Preis nichts.</p>
      </div>

      <Schluss titel="Ordnung festhalten statt vergessen" text="„MaDe to find“ merkt sich, was wo liegt. Mit Foto, Suche und gemeinsamen Gruppen für die Familie." />

      <div className="w mehr">
        <h2>Weitere Ratgeber</h2>
        <div className="karten">{RATGEBER.filter((x) => x.slug !== r.slug).slice(0, 2).map((x) => <Karte key={x.slug} r={x} />)}</div>
      </div>
    </Rahmen>
  );
}
