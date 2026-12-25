import type { Metadata } from "next";
import localFont from "next/font/local";
import { LichtBewegung } from "../components/licht-bewegung";
import "./licht.css";

const schrift = localFont({ src: "./fonts/schibsted-grotesk.woff2", weight: "400 900", variable: "--schrift", display: "swap" });

export const metadata: Metadata = {
  title: "MaDe to find: Nie wieder suchen",
  description: "MaDe to find merkt sich, wo deine Sachen liegen: Ort anlegen, Foto machen, Fach wählen und alles sofort wiederfinden."
};

const APP_URL = "https://app.madetofind.de";
const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=de.madetofind.app";
const AMAZON_URL = "https://www.amazon.de/s?k=Aufbewahrungsboxen&tag=madetofind0d-21";
const CONTACT_EMAIL = "madetofind@web.de";

const MENUE = [["#so", "So funktioniert's"], ["#gemeinsam", "Gemeinsam"], ["#einsatz", "Einsatzbereiche"], ["#ratgeber", "Ratgeber"]];

// Reihenfolge muss zu ZIELE in components/licht-bewegung.tsx passen
const SUCHE = ["Akkuschrauber", "Hausschlüssel", "Weihnachtsdeko", "Fußball"];

const TREFFER = [
  { bild: "key", name: "Hausschlüssel", ort: "Garage, Regal 2, am Haken" },
  { bild: "drill", name: "Akkuschrauber", ort: "Garage, Regal 2, Mitte" },
  { bild: "deko", name: "Weihnachtsdeko", ort: "Garage, Regal 2, oben" }
];

const EINSATZ = [
  { bild: "deko", titel: "Zuhause", text: "Dokumente, Deko, Spielzeug und Vorräte mit Ablaufdatum." },
  { bild: "jar", titel: "Werkstatt", text: "Werkzeug, Schrauben und Ersatzteile griffbereit." },
  { bild: "folder", titel: "Büro", text: "Unterlagen, Technik und Arbeitsmittel an ihrem Platz." },
  { bild: "ball", titel: "Verein", text: "Bälle, Material und Schlüssel, die jeder wiederfindet." }
];

// Neuer Ratgeber? Einfach hier eine Zeile ergänzen (Bild liegt in public/licht/)
const RATGEBER = [
  { bild: "deko", slug: "weihnachtsdeko-verstauen", titel: "Weihnachtsdeko verstauen: Christbaum abschmücken ohne Chaos", text: "Kugeln bruchsicher lagern, Lichterketten ohne Knoten aufrollen und nächstes Jahr alles sofort finden." },
  { bild: "m-lit", slug: "keller-aufraeumen", titel: "Keller aufräumen: In 6 Schritten zu dauerhafter Ordnung", text: "Aussortieren, Kategorien bilden, Boxen beschriften. An einem Wochenende machbar." },
  { bild: "folder", slug: "inventarliste-hausrat", titel: "Inventarliste für die Hausratversicherung: So erstellst du sie richtig", text: "Warum sie im Schadensfall hilft und wie du sie mit Fotos, Belegen und Seriennummern anlegst." }
];

function Bild({ name, alt = "" }: { name: string; alt?: string }) {
  return <img src={`/licht/${name}.webp`} alt={alt} loading="lazy" decoding="async" />;
}

function PlayStore() {
  return (
    <a className="gp" href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">
      <img src="/licht/google-play.png" width={646} height={192} alt="Jetzt bei Google Play" />
    </a>
  );
}

function Buttons() {
  return (
    <div className="cta">
      <PlayStore />
      <a className="btn s" href={`${APP_URL}/register`}>Im Browser starten (iPhone)</a>
    </div>
  );
}

function RegalBild({ art, alt }: { art: "dark" | "lit"; alt: string }) {
  return (
    <picture>
      <source media="(max-width:800px)" srcSet={`/licht/m-${art}.webp`} />
      <img src={`/licht/d-${art}.webp`} alt={alt} draggable={false} fetchPriority="high" />
    </picture>
  );
}

export default function Home() {
  const menue = MENUE.map(([ziel, text]) => <a key={ziel} href={ziel}>{text}</a>);

  return (
    <div className={`licht ${schrift.variable}`} id="top">
      <header className="kopf">
        <div className="w">
          <a className="marke" href="#top"><img src="/logo-mark.png" alt="" width={32} height={32} />MaDe to find</a>
          <nav aria-label="Hauptmenü">{menue}</nav>
          <details className="mob"><summary>Menü</summary><div>{menue}</div></details>
          <PlayStore />
        </div>
      </header>

      <main>
        <section className="pin" id="pin">
          <div className="stage" id="stage">
            <div className="w copy">
              <h1>Du hast es. Du weißt nur nicht, wo.</h1>
              <p>MaDe to find merkt sich den Platz von allem, was du besitzt. Leuchte selbst ins Regal oder lass suchen:</p>
              <div className="chips" id="chips">
                {SUCHE.map((name) => <button key={name} type="button">{name}</button>)}
              </div>
              <Buttons />
            </div>
            <div className="scene" id="scene">
              <RegalBild art="dark" alt="Dunkles Kellerregal mit Kisten, Werkzeug und Ordnern" />
              <div className="lit" id="lit"><RegalBild art="lit" alt="" /></div>
              <div className="veil" />
              <div className="tag" id="tag"><b /><span /></div>
            </div>
          </div>
        </section>

        <div className="after">
          <div className="w">
            <p>MaDe to find merkt sich den Platz von allem, was du besitzt.</p>
            <Buttons />
          </div>
        </div>

        <section className="ex" id="so">
          <div className="in" id="so-bild">
            <img className="far" id="far" src="/licht/m-lit.webp" alt="" loading="lazy" />
            <img id="near" src="/licht/drill.webp" alt="Akkuschrauber im mittleren Fach" loading="lazy" />
            <div className="veil" />
            <div className="txt">
              <div className="w">
                <ol className="way" id="way"><li>Garage</li><li>Regal 2</li><li>Mitte</li><li>Akkuschrauber</li></ol>
                <h2>Bis ins richtige Fach</h2>
                <p>Ort anlegen, Foto machen, Fach wählen. Danach steht dort nicht „irgendwo im Regal“, sondern genau, wo.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="sec" id="gemeinsam">
          <div className="w duo">
            <div>
              <h2>Einer räumt ein. Alle finden es.</h2>
              <p>Teile Orte und Gegenstände mit Familie, WG oder Verein. Kommt etwas Neues dazu, bekommen es alle mit.</p>
              <p><small>Vereinfachte Ansicht mit Beispieldaten.</small></p>
            </div>
            <div className="app rise">
              <div className="s">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><circle cx="10" cy="10" r="7" /><path d="M15.5 15.5L21 21" /></svg>
                Suchen
              </div>
              {TREFFER.map((t) => (
                <div className="h" key={t.name}><Bild name={t.bild} /><div><b>{t.name}</b><span>{t.ort}</span></div></div>
              ))}
              <div className="n">Lena hat „Hausschlüssel“ zu „Familie“ hinzugefügt</div>
            </div>
          </div>
        </section>

        <section className="sec" id="einsatz">
          <div className="w">
            <h2>Für jeden Raum, in dem etwas verschwindet</h2>
            <div className="tiles">
              {EINSATZ.map((e) => (
                <article className="tile" key={e.titel}><Bild name={e.bild} /><div><h3>{e.titel}</h3><p>{e.text}</p></div></article>
              ))}
            </div>
            <div className="ext">
              <div><h3>Verliehen</h3><p>Wer hat es, und wann kommt es zurück?</p></div>
              <div><h3>Garantie</h3><p>Eine Meldung, bevor sie abläuft.</p></div>
              <div><h3>Vorräte</h3><p>Sehen, was bald verbraucht werden muss.</p></div>
            </div>
          </div>
        </section>

        <section className="sec rat" id="ratgeber">
          <div className="w">
            <div className="rh"><h2>Ratgeber</h2><p>Kurze Anleitungen, mit denen Ordnung auch nach drei Wochen noch hält.</p></div>
            <div className="arts">
              {RATGEBER.map((r) => (
                <a className="art" key={r.slug} href={`${APP_URL}/ratgeber/${r.slug}`}><Bild name={r.bild} /><h3>{r.titel}</h3><p>{r.text}</p><span>Ratgeber lesen</span></a>
              ))}
            </div>
            <a className="btn s allr" href={`${APP_URL}/ratgeber`}>Alle Ratgeber ansehen</a>
          </div>
        </section>

        <section className="sec end"><div className="w"><h2>Fang mit einem Regal an</h2><Buttons /></div></section>

        <div className="w">
          <div className="ad">
            <div><h3>Boxen, Etiketten und Regale</h3><p>Ordnungshelfer, die wir empfehlen. Werbung, Affiliate-Link.</p></div>
            <a className="btn s" href={AMAZON_URL} target="_blank" rel="nofollow sponsored noopener">Bei Amazon ansehen</a>
          </div>
        </div>
      </main>

      <footer className="fuss">
        <div className="w">
          <span className="jahr">© {new Date().getFullYear()} MaDe to find</span>
          <a href={`${APP_URL}/privacy`}>Datenschutz</a>
          <a href="/impressum">Impressum</a>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </div>
      </footer>
      <LichtBewegung />
    </div>
  );
}
