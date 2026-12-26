import type { Ratgeber } from "../lib/ratgeber";
import { schrift } from "../app/schrift";
import { RatgeberLauf } from "./ratgeber-lauf";

const APP_URL = "https://app.madetofind.de";
const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=de.madetofind.app";

function PlayStore() {
  return (
    <a className="gp" href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">
      <img src="/licht/google-play.png" width={646} height={192} alt="Jetzt bei Google Play" />
    </a>
  );
}

/** Eine Comic-Szene. Bewegt wird sie in ratgeber-lauf.tsx, vorher steht das Vorschaubild da. */
export function Szene({ name, text }: { name: string; text: string }) {
  return <canvas width={720} height={406} data-szene={name} role="img" aria-label={text} style={{ backgroundImage: `url(/ratgeber/${name}p.webp)` }} />;
}

export function Karte({ r }: { r: Ratgeber }) {
  return (
    <a className="karte" href={`/ratgeber/${r.slug}`}>
      <div className="bild"><Szene name={`${r.szene}0`} text={`Szene aus dem Ratgeber ${r.titel}`} /></div>
      <h2>{r.titel}</h2>
      <p>{r.untertitel}</p>
      <span>Ratgeber lesen</span>
    </a>
  );
}

export function Schluss({ titel, text }: { titel: string; text: string }) {
  return (
    <div className="w schluss">
      <div>
        <h2>{titel}</h2>
        <p>{text}</p>
        <div className="cta"><PlayStore /><a className="btn s" href={`${APP_URL}/register`}>Im Browser starten (iPhone)</a></div>
      </div>
      <div className="bild"><Szene name="e0" text="Einfach wiederfinden mit MaDe to find" /></div>
    </div>
  );
}

/** Kopfzeile, Fußzeile und Bewegung für alle Ratgeber-Seiten */
export function Rahmen({ children }: { children: React.ReactNode }) {
  return (
    <div className={`ratgeber ${schrift.variable}`}>
      <header className="kopf">
        <div className="w">
          <a className="marke" href="/"><img src="/logo-mark.png" alt="" width={32} height={32} />MaDe to find</a>
          <a className="app-l" href="/">Startseite</a>
          <PlayStore />
        </div>
      </header>
      <main>{children}</main>
      <footer className="fuss">
        <div className="w">
          <span className="jahr">© {new Date().getFullYear()} MaDe to find</span>
          <a href={`${APP_URL}/privacy`}>Datenschutz</a>
          <a href="/impressum">Impressum</a>
          <a href="mailto:madetofind@web.de">madetofind@web.de</a>
        </div>
      </footer>
      <RatgeberLauf />
    </div>
  );
}
