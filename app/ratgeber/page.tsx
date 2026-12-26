import type { Metadata } from "next";
import { Karte, Rahmen, Schluss } from "../../components/ratgeber-teile";
import { RATGEBER } from "../../lib/ratgeber";
import "./ratgeber.css";

export const metadata: Metadata = {
  title: "Ratgeber: Ordnung & Aufbewahrung | MaDe to find",
  description: "Praktische Tipps zum Aufräumen, Ordnen und Wiederfinden – vom Keller bis zur Inventarliste.",
  alternates: { canonical: "https://www.madetofind.de/ratgeber" }
};

export default function RatgeberUebersicht() {
  return (
    <Rahmen>
      <div className="w kopf2">
        <h1>Ratgeber</h1>
        <p>Praktische Tipps zum Aufräumen, Ordnen und Wiederfinden. Scroll einfach mit, die Bilder machen es vor.</p>
      </div>
      <div className="w karten">{RATGEBER.map((r) => <Karte key={r.slug} r={r} />)}</div>
      <Schluss titel="Nie wieder suchen" text="Mit „MaDe to find“ hältst du fest, was wo liegt: mit Foto, Suche und Gruppen für die Familie." />
    </Rahmen>
  );
}
