import { AETHER_DECK_ORDER, AETHER_DECKS } from "./decks-manifest";
import {
  getDeckMasterySummary,
  getTermStats,
  type AetherPersistenceState,
} from "./leitner-store";

export interface AetherDeckAtlasSectionProps {
  persisted: AetherPersistenceState;
  onLaunchDeck: (deckKey: string) => void;
}

export function AetherDeckAtlasSection({
  persisted,
  onLaunchDeck,
}: AetherDeckAtlasSectionProps) {
  return (
    <section
      id="decks"
      aria-labelledby="atlas-heading"
      className="aether-atlas-section relative w-full py-20 sm:py-28 px-4 sm:px-8 lg:px-14"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Stacked section header per design-recipe §4 (no split header) */}
        <div className="flex flex-col gap-3 max-w-2xl">
          <h2
            id="atlas-heading"
            className="text-4xl md:text-6xl font-semibold tracking-tighter leading-none aether-text-ink"
          >
            Anatomischer Struktur-Atlas
          </h2>
          <p className="text-base leading-relaxed aether-text-muted max-w-[65ch]">
            Zwölf kuratierte 3D-Decks mit insgesamt 189 lateinischen
            Leitstrukturen: Ganzkörper-Muskulatur & Skelett, Innere Organe,
            Schädel, Gehirn, Herz, Thorax, Lunge, Wirbelsäule, Extremitäten,
            Gefäßsystem sowie weibliches (♀) und männliches (♂)
            Urogenitalsystem.
          </p>
        </div>

        {/* Asymmetric 12-cell Bento matrix (exact 12 cells for 12 decks, no filler tiles) */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
          {AETHER_DECK_ORDER.map((key, index) => {
            const deck = AETHER_DECKS[key];
            const summary = getDeckMasterySummary(deck, persisted);
            // Row 1 (Corpus & Viscera) and Last Row (Pelvis Masculina & Pelvis Feminina) span 3 cols each (50/50 split); middle 8 regional decks span 2 cols each
            const colSpan =
              index < 2 || index >= 10 ? "md:col-span-3" : "md:col-span-2";

            return (
              <article
                key={key}
                className={`aether-atlas-card ${colSpan} rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6`}
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <h3 className="text-2xl font-semibold tracking-tight aether-text-ink">
                          {deck.title}
                        </h3>
                        <span className="text-xs font-mono px-2 py-0.5 rounded aether-badge-pill">
                          {deck.terms.length} BEGRIFFE
                        </span>
                      </div>
                      <p className="text-sm aether-text-muted mt-0.5">
                        {deck.de} · Kontext: {deck.contextFma.slice(0, 3).join(", ")}
                        {deck.contextFma.length > 3 ? " +" : ""}
                      </p>
                    </div>

                    <div className="text-right font-mono">
                      <span className="text-xs aether-text-muted block">
                        MASTERY
                      </span>
                      <span className="text-lg font-semibold aether-text-ink">
                        {summary.percentage}%
                      </span>
                    </div>
                  </div>

                  {/* Sample terms list with individual Leitner box dots */}
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-2 border-t aether-border-subtle">
                    {deck.terms.slice(0, index < 2 ? 8 : 6).map((t) => {
                      const st = getTermStats(persisted, deck.key, t.la);
                      return (
                        <li
                          key={t.la}
                          className="flex items-center justify-between gap-2 text-xs py-1 px-2 rounded aether-term-row"
                        >
                          <span className="font-mono aether-text-ink truncate">
                            {t.la}
                          </span>
                          <span
                            className="font-mono text-[10px] aether-text-muted shrink-0"
                            title={`${t.de} (${t.fma.join(", ")})`}
                          >
                            B{st.box}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="pt-3 border-t aether-border-subtle flex items-center justify-between gap-4">
                  <div className="text-[11px] font-mono aether-text-muted">
                    { deck.parts.length } MESH-GRUPPEN ·{" "}
                    {Math.round(deck.posBytes / 6).toLocaleString("de-DE")} VERTS
                  </div>

                  {/* CTA #4 from brief inventory: DeckSelectMatrixCta */}
                  <button
                    type="button"
                    onClick={() => onLaunchDeck(key)}
                    className="aether-deck-matrix-cta px-4 py-2 rounded-lg text-xs font-mono uppercase tracking-widest transition-transform active:scale-95"
                  >
                    DECK LADEN
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function AetherPipelineFooter() {
  return (
    <footer
      id="pipeline"
      aria-labelledby="pipeline-heading"
      className="aether-pipeline-footer w-full py-16 sm:py-24 px-4 sm:px-8 lg:px-14 border-t aether-border-subtle"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        <div className="flex flex-col gap-3 max-w-2xl">
          <h2
            id="pipeline-heading"
            className="text-3xl md:text-5xl font-semibold tracking-tighter leading-none aether-text-ink"
          >
            Radiologische Mesh-Pipeline & Lizenz
          </h2>
          <p className="text-base leading-relaxed aether-text-muted max-w-[65ch]">
            Alle zwölf anatomischen Decks basieren auf dem Foundational Model
            of Anatomy (FMA) und den 3D-Rekonstruktionen von BodyParts3D 4.0,
            ergänzt um die topographisch kalibrierte weibliche Beckenanatomie.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t aether-border-subtle">
          <div className="flex flex-col gap-3">
            <h3 className="text-lg font-semibold aether-text-ink font-mono">
              QUANTISIERTE GEOMETRIE (UINT16)
            </h3>
            <p className="text-sm leading-relaxed aether-text-muted max-w-[60ch]">
              Die Einzelstrukturen aus{" "}
              <code className="font-mono aether-text-ink">
                partof_BP3D_4.0_obj_99.zip
              </code>{" "}
              werden anhand ihrer FMA-Begriffszugehörigkeit zu topologischen
              Parts zusammengefasst, mittels quadratischer Kantenreduktion auf
              50.000 bis 70.000 Dreiecke pro Deck optimiert und im normierten
              Einheitswürfel als vorzeichenlose 16-Bit-Koordinaten kodiert.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="text-lg font-semibold aether-text-ink font-mono">
              DATENQUELLE & CC BY 4.0 ATTRIBUTION
            </h3>
            <p className="text-sm leading-relaxed aether-text-muted max-w-[60ch]">
              BodyParts3D, © The Database Center for Life Science (DBCLS),
              lizenziert unter Creative Commons Attribution 4.0 International
              (CC BY 4.0). Beim Deck Pulmo bildet BodyParts3D den detaillierten
              Bronchial- und Gefäßbaum samt Trachea und Diaphragma ab.
            </p>
          </div>
        </div>

        <div className="pt-8 border-t aether-border-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono aether-text-muted">
          <span>AETHER · SPATIAL VOCABULARY & VISUAL RECALL</span>
          <span>
            BodyParts3D, © The Database Center for Life Science · CC BY 4.0
          </span>
        </div>
      </div>
    </footer>
  );
}
