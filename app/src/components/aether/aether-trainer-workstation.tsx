import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AetherViewport3D } from "./aether-viewport-3d";
import {
  AETHER_DECK_ORDER,
  AETHER_DECKS,
  type AetherDeckManifest,
} from "./decks-manifest";
import {
  getDeckMasterySummary,
  getTermStats,
  loadAetherState,
  recordTermResult,
  ROUND_SIZE,
  saveAetherState,
  selectLeitnerRound,
  type AetherPersistenceState,
} from "./leitner-store";
import { getKnowledge, reviewLabel } from "./knowledge";

export interface AetherTrainerWorkstationProps {
  externalDeckRequest?: { deckKey: string; timestamp: number } | null;
  onStateUpdated?: (state: AetherPersistenceState) => void;
}

interface RoundTermReport {
  termIndex: number;
  la: string;
  de: string;
  en: string;
  mistakes: number;
  boxAfter: number;
}

const QWERTY_ROWS: string[][] = [
  ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
  ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
  ["z", "x", "c", "v", "b", "n", "m"],
];

export function AetherTrainerWorkstation({
  externalDeckRequest,
  onStateUpdated,
}: AetherTrainerWorkstationProps) {
  const [persisted, setPersisted] = useState<AetherPersistenceState>(() =>
    loadAetherState()
  );
  const [deckKey, setDeckKey] = useState<string>("cranium");
  const [mode, setMode] = useState<"fuehrung" | "abruf">("fuehrung");
  const [deckMenuOpen, setDeckMenuOpen] = useState(false);

  const deck: AetherDeckManifest = useMemo(
    () => AETHER_DECKS[deckKey] ?? AETHER_DECKS.cranium,
    [deckKey]
  );

  // Round state: 8 indices into deck.terms
  const [roundIndices, setRoundIndices] = useState<number[]>(() => [
    0, 1, 2, 3, 4, 5, 6, 7,
  ]);
  const [stepInRound, setStepInRound] = useState<number>(0);
  const [charCursor, setCharCursor] = useState<number>(0);
  const [mistakesOnCurrentChar, setMistakesOnCurrentChar] = useState<number>(0);
  const [mistakesInCurrentWord, setMistakesInCurrentWord] = useState<number>(0);
  const [wordCompleteFlash, setWordCompleteFlash] = useState<boolean>(false);
  const [wrongKeyPressed, setWrongKeyPressed] = useState<string | null>(null);
  const [correctKeyPressed, setCorrectKeyPressed] = useState<string | null>(
    null
  );
  const [roundReport, setRoundReport] = useState<RoundTermReport[] | null>(
    null
  );
  const [realignTrigger, setRealignTrigger] = useState<number>(0);

  const currentRoundReportsRef = useRef<RoundTermReport[]>([]);
  const workstationRef = useRef<HTMLElement>(null);

  // Initialize from localStorage on client mount
  useEffect(() => {
    const loaded = loadAetherState();
    setPersisted(loaded);
    setDeckKey(loaded.activeDeck);
    setMode(loaded.mode);
    const initialDeck = AETHER_DECKS[loaded.activeDeck] ?? AETHER_DECKS.cranium;
    const picked = selectLeitnerRound(initialDeck, loaded, ROUND_SIZE);
    setRoundIndices(picked);
    setStepInRound(0);
    setCharCursor(0);
    setMistakesOnCurrentChar(0);
    setMistakesInCurrentWord(0);
    currentRoundReportsRef.current = [];
    setRoundReport(null);
    onStateUpdated?.(loaded);
  }, [onStateUpdated]);

  const startNewRound = useCallback(
    (targetDeck: AetherDeckManifest, currentState: AetherPersistenceState) => {
      const picked = selectLeitnerRound(targetDeck, currentState, ROUND_SIZE);
      setRoundIndices(picked);
      setStepInRound(0);
      setCharCursor(0);
      setMistakesOnCurrentChar(0);
      setMistakesInCurrentWord(0);
      setWordCompleteFlash(false);
      currentRoundReportsRef.current = [];
      setRoundReport(null);
      setRealignTrigger((n) => n + 1);
    },
    []
  );

  // Handle external deck selection from the Deck Atlas section below
  useEffect(() => {
    if (!externalDeckRequest) return;
    const nextKey = externalDeckRequest.deckKey;
    if (!AETHER_DECKS[nextKey]) return;
    const nextDeck = AETHER_DECKS[nextKey];
    setDeckKey(nextKey);
    setDeckMenuOpen(false);
    setPersisted((prev) => {
      const next = { ...prev, activeDeck: nextKey };
      saveAetherState(next);
      onStateUpdated?.(next);
      startNewRound(nextDeck, next);
      return next;
    });
  }, [externalDeckRequest, onStateUpdated, startNewRound]);

  const handleSelectDeck = (nextKey: string) => {
    if (!AETHER_DECKS[nextKey]) return;
    const nextDeck = AETHER_DECKS[nextKey];
    setDeckKey(nextKey);
    setDeckMenuOpen(false);
    const nextState: AetherPersistenceState = {
      ...persisted,
      activeDeck: nextKey,
    };
    setPersisted(nextState);
    saveAetherState(nextState);
    onStateUpdated?.(nextState);
    startNewRound(nextDeck, nextState);
  };

  const handleSelectMode = (nextMode: "fuehrung" | "abruf") => {
    setMode(nextMode);
    const nextState: AetherPersistenceState = {
      ...persisted,
      mode: nextMode,
    };
    setPersisted(nextState);
    saveAetherState(nextState);
    onStateUpdated?.(nextState);
  };

  const activeTermIndex =
    roundIndices[stepInRound] !== undefined ? roundIndices[stepInRound] : 0;
  const activeTerm = deck.terms[activeTermIndex] ?? deck.terms[0];
  const targetLatin = activeTerm ? activeTerm.la.toLowerCase() : "";
  const expectedChar =
    charCursor < targetLatin.length ? targetLatin[charCursor] : "";

  // In FÜHRUNG mode, the target key is always outlined in white.
  // In ABRUF mode, only dots + German term are shown, and after 2 errors on the current character (or word), the hint activates!
  const hintActiveInAbruf = mode === "abruf" && mistakesOnCurrentChar >= 2;
  const showTargetKeyOutline = mode === "fuehrung" || hintActiveInAbruf;

  const handleKeyInput = useCallback(
    (rawKey: string) => {
      if (deckMenuOpen) return;

      // If round report is open, Enter or Space starts the next round
      if (roundReport) {
        if (rawKey === "Enter" || rawKey === " ") {
          startNewRound(deck, persisted);
        }
        return;
      }

      if (wordCompleteFlash || !targetLatin) return;

      const key = rawKey === "Space" ? " " : rawKey.toLowerCase();
      if (key.length !== 1) return;
      if (!/^[a-z ]$/.test(key)) return;

      if (key === expectedChar) {
        setCorrectKeyPressed(key);
        window.setTimeout(() => setCorrectKeyPressed(null), 160);

        let nextCursor = charCursor + 1;
        setMistakesOnCurrentChar(0);

        if (nextCursor >= targetLatin.length) {
          // Word completed!
          setCharCursor(targetLatin.length);
          setWordCompleteFlash(true);

          const updatedState = recordTermResult(
            persisted,
            deck.key,
            activeTerm.la,
            mistakesInCurrentWord
          );
          const stAfter = getTermStats(updatedState, deck.key, activeTerm.la);

          currentRoundReportsRef.current.push({
            termIndex: activeTermIndex,
            la: activeTerm.la,
            de: activeTerm.de,
            en: activeTerm.en,
            mistakes: mistakesInCurrentWord,
            boxAfter: stAfter.box,
          });

          window.setTimeout(() => {
            const nextStep = stepInRound + 1;
            if (nextStep >= roundIndices.length) {
              const finishedRoundState: AetherPersistenceState = {
                ...updatedState,
                roundsCompleted: updatedState.roundsCompleted + 1,
              };
              saveAetherState(finishedRoundState);
              setPersisted(finishedRoundState);
              onStateUpdated?.(finishedRoundState);
              setWordCompleteFlash(false);
              setRoundReport([...currentRoundReportsRef.current]);
            } else {
              setPersisted(updatedState);
              onStateUpdated?.(updatedState);
              setStepInRound(nextStep);
              setCharCursor(0);
              setMistakesOnCurrentChar(0);
              setMistakesInCurrentWord(0);
              setWordCompleteFlash(false);
            }
          }, 420);
        } else {
          setCharCursor(nextCursor);
        }
      } else {
        // Gentle non-red error feedback per AETHER specification ("sanftes Fehler-Feedback (kein Rot)")
        setWrongKeyPressed(key);
        setMistakesOnCurrentChar((m) => m + 1);
        setMistakesInCurrentWord((m) => m + 1);
        window.setTimeout(() => setWrongKeyPressed(null), 260);
      }
    },
    [
      activeTerm,
      activeTermIndex,
      charCursor,
      deck,
      deckMenuOpen,
      expectedChar,
      mistakesInCurrentWord,
      onStateUpdated,
      persisted,
      roundIndices.length,
      roundReport,
      startNewRound,
      stepInRound,
      targetLatin,
      wordCompleteFlash,
    ]
  );

  // Physical keyboard listener when trainer is visible / active
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const activeEl = document.activeElement;
      if (
        activeEl &&
        (activeEl.tagName === "INPUT" ||
          activeEl.tagName === "TEXTAREA" ||
          activeEl.tagName === "SELECT")
      ) {
        return;
      }

      // Check if trainer workstation is reasonably within or near the viewport
      const node = workstationRef.current;
      if (node) {
        const rect = node.getBoundingClientRect();
        const inView =
          rect.top < window.innerHeight * 0.75 &&
          rect.bottom > window.innerHeight * 0.25;
        if (!inView) return;
      }

      if (e.key === " " || /^[a-zA-Z]$/.test(e.key) || e.key === "Enter") {
        if (e.key === " ") {
          e.preventDefault();
        }
        handleKeyInput(e.key);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleKeyInput]);

  const wordProgressRatio =
    targetLatin.length > 0 ? charCursor / targetLatin.length : 0;
  const activeTermStats = activeTerm
    ? getTermStats(persisted, deck.key, activeTerm.la)
    : null;
  const activeKnowledge = activeTerm
    ? getKnowledge(deck.key, activeTerm.la)
    : undefined;

  return (
    <section
      id="trainer"
      ref={workstationRef}
      aria-label="AETHER 3D-Anatomie-Trainer Workstation"
      className="aether-workstation relative w-full h-dvh min-h-[660px] flex flex-col justify-between overflow-hidden select-none"
    >
      {/* Top Clinical HUD Header inside Trainer */}
      <header className="aether-trainer-topbar relative z-20 flex items-center justify-between px-4 sm:px-7 py-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setDeckMenuOpen((v) => !v)}
            className="aether-deck-pill flex items-center gap-2.5 px-3.5 py-1.5 rounded-lg text-xs font-mono tracking-wider uppercase transition-transform active:scale-95"
          >
            <span className="aether-status-pip" />
            <span className="font-semibold aether-text-ink">{deck.title}</span>
            <span className="aether-text-muted hidden sm:inline">
              · {deck.de} ({deck.terms.length})
            </span>
            <span className="aether-text-muted ml-1">▾</span>
          </button>

          {activeTerm ? (
            <div className="hidden xl:flex items-center gap-2 px-2.5 py-1 rounded-md aether-fma-badge text-[11px] font-mono aether-text-muted">
              <span>{activeTerm.fma.slice(0, 2).join(", ")}</span>
              <span>·</span>
              <span>LEITNER BOX {activeTermStats?.box ?? 0}/4</span>
            </div>
          ) : null}

          {/* Quick-Switch Pills: Ganzkörper, ♀ Weiblich, ♂ Männlich */}
          <div className="hidden md:flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleSelectDeck("corpus")}
              className={`px-2.5 py-1 rounded-md text-[11px] font-mono uppercase tracking-wider transition-all ${
                deckKey === "corpus" || deckKey === "viscera"
                  ? "aether-mode-btn--active"
                  : "aether-fma-badge aether-text-muted hover:aether-text-ink"
              }`}
              title="Ganzkörper-Anatomie (Skelett & Muskulatur)"
            >
              GANZKÖRPER
            </button>
            <button
              type="button"
              onClick={() => handleSelectDeck("pelvis_feminina")}
              className={`px-2.5 py-1 rounded-md text-[11px] font-mono uppercase tracking-wider transition-all ${
                deckKey === "pelvis_feminina"
                  ? "aether-mode-btn--active"
                  : "aether-fma-badge aether-text-muted hover:aether-text-ink"
              }`}
              title="Weibliches Becken & Urogenitalsystem (♀)"
            >
              ♀ WEIBLICH
            </button>
            <button
              type="button"
              onClick={() => handleSelectDeck("pelvis_masculina")}
              className={`px-2.5 py-1 rounded-md text-[11px] font-mono uppercase tracking-wider transition-all ${
                deckKey === "pelvis_masculina"
                  ? "aether-mode-btn--active"
                  : "aether-fma-badge aether-text-muted hover:aether-text-ink"
              }`}
              title="Männliches Becken & Urogenitalsystem (♂)"
            >
              ♂ MÄNNLICH
            </button>
          </div>
        </div>

        {/* Mode Switcher: FÜHRUNG vs ABRUF */}
        <div
          role="group"
          aria-label="Trainingsmodus wählen"
          className="aether-mode-toggle flex items-center p-1 rounded-lg"
        >
          <button
            type="button"
            onClick={() => handleSelectMode("fuehrung")}
            className={`aether-mode-btn px-3 py-1 rounded-md text-xs font-mono tracking-wider uppercase transition-all ${
              mode === "fuehrung" ? "aether-mode-btn--active" : ""
            }`}
          >
            FÜHRUNG
          </button>
          <button
            type="button"
            onClick={() => handleSelectMode("abruf")}
            className={`aether-mode-btn px-3 py-1 rounded-md text-xs font-mono tracking-wider uppercase transition-all ${
              mode === "abruf" ? "aether-mode-btn--active" : ""
            }`}
          >
            ABRUF
          </button>
        </div>
      </header>

      {/* ZONE 1: 3D Fluoroscopy Viewport (Fresnel Ghost Shader + White Target + Glow Shell + 90° Right PIP) */}
      <div className="relative flex-1 min-h-[260px] w-full">
        <AetherViewport3D
          deck={deck}
          activeTermIndex={activeTermIndex}
          wordProgressRatio={wordProgressRatio}
          resetTrigger={realignTrigger}
        />
      </div>

      {/* ZONE 2: Micro-Status ("1 / 8"), Live Luminescent Latin Word, German Helper Line */}
      <div className="aether-zone2 relative z-20 flex flex-col items-center justify-center px-4 py-2.5 sm:py-3.5 text-center">
        {/* Micro-Status "1 / 8" */}
        <div className="flex items-center gap-3 mb-1.5">
          <span className="text-xs font-mono tracking-[0.22em] aether-text-muted">
            {stepInRound + 1} / {roundIndices.length}
          </span>
          {mode === "abruf" && hintActiveInAbruf ? (
            <span className="text-[10px] font-mono tracking-widest uppercase px-2 py-0.5 rounded aether-hint-pill">
              HINWEIS AKTIV
            </span>
          ) : null}
        </div>

        {/* Latin Word with Live-Luminescence */}
        <div
          aria-live="polite"
          className={`aether-word-line flex flex-wrap items-center justify-center gap-x-0.5 gap-y-1 max-w-4xl min-h-[2.5rem] sm:min-h-[3rem] px-2 font-mono text-xl sm:text-3xl md:text-4xl tracking-wider transition-transform duration-300 ${
            wordCompleteFlash ? "scale-[1.03] aether-word-complete" : ""
          }`}
        >
          {targetLatin.split("").map((ch, idx) => {
            const isTyped = idx < charCursor;
            const isCurrent = idx === charCursor;

            if (ch === " ") {
              return (
                <span
                  key={idx}
                  className={`inline-flex items-center justify-center w-4 sm:w-6 h-7 sm:h-9 mx-0.5 rounded ${
                    isCurrent && showTargetKeyOutline
                      ? "aether-space-slot--active"
                      : isTyped
                        ? "aether-space-slot--typed"
                        : "aether-space-slot"
                  }`}
                >
                  <span className="w-2.5 h-0.5 rounded-full bg-current opacity-40" />
                </span>
              );
            }

            // In FÜHRUNG mode: full word is visible in dim ghost silver, typed characters glow luminous white.
            // In ABRUF mode: untyped characters are rendered as centered dots ("nur Punkte + dt. Begriff, Hinweis nach 2 Fehlern").
            const showCharacterGlyph =
              isTyped ||
              mode === "fuehrung" ||
              (isCurrent && hintActiveInAbruf);

            return (
              <span
                key={idx}
                className={`aether-char inline-flex items-center justify-center min-w-[0.72em] transition-all duration-150 ${
                  isTyped
                    ? "aether-char--typed"
                    : isCurrent
                      ? "aether-char--current"
                      : "aether-char--pending"
                }`}
              >
                {showCharacterGlyph ? ch : "·"}
              </span>
            );
          })}
        </div>

        {/* Deutsche Hilfszeile (+ English anatomical equivalent) */}
        <div className="mt-1.5 flex items-center justify-center gap-2 text-xs sm:text-sm">
          <span className="font-medium aether-text-ink opacity-90">
            {activeTerm?.de}
          </span>
          <span className="aether-text-muted opacity-50">·</span>
          <span className="aether-text-muted text-xs font-mono opacity-75">
            {activeTerm?.en}
          </span>
        </div>

        {/* Spicker: Origo / Insertio / Innervatio with visible review status (FÜHRUNG only, so ABRUF stays free recall) */}
        {activeKnowledge && mode === "fuehrung" ? (
          <div
            aria-label="Spicker: Ursprung, Ansatz, Innervation"
            className="mt-2 max-w-3xl hidden sm:flex flex-col items-center gap-1 text-[11px] leading-snug"
          >
            <div className="flex flex-wrap justify-center gap-x-3 gap-y-0.5 aether-text-muted">
              <span>
                <span className="font-mono aether-text-ink">O</span>{" "}
                {activeKnowledge.origo.join("; ")}
              </span>
              <span>
                <span className="font-mono aether-text-ink">I</span>{" "}
                {activeKnowledge.insertio.join("; ")}
              </span>
              <span>
                <span className="font-mono aether-text-ink">N</span>{" "}
                {activeKnowledge.innervatio}
                {activeKnowledge.segmenta
                  ? ` (${activeKnowledge.segmenta})`
                  : ""}
              </span>
            </div>
            <span
              title={activeKnowledge.review.note}
              className="text-[10px] font-mono tracking-widest uppercase px-2 py-0.5 rounded aether-hint-pill"
            >
              {reviewLabel(activeKnowledge)}
            </span>
          </div>
        ) : null}
      </div>

      {/* ZONE 3: Glas-QWERTY + Spacebar, Target Key Outlined in White, Gentle Error Feedback (No Red) */}
      <div className="aether-zone3 relative z-20 w-full max-w-3xl mx-auto px-2 sm:px-6 pb-3 sm:pb-5 pt-1">
        <div className="aether-keyboard-shell rounded-2xl p-2 sm:p-3.5 flex flex-col gap-1.5 sm:gap-2">
          {QWERTY_ROWS.map((row, rIdx) => (
            <div
              key={rIdx}
              className="flex items-center justify-center gap-1 sm:gap-1.5"
            >
              {row.map((keyChar) => {
                const isTargetKey =
                  showTargetKeyOutline &&
                  expectedChar === keyChar &&
                  !wordCompleteFlash &&
                  !roundReport;
                const isSoftError = wrongKeyPressed === keyChar;
                const isCorrectHit = correctKeyPressed === keyChar;

                return (
                  <button
                    key={keyChar}
                    type="button"
                    onClick={() => handleKeyInput(keyChar)}
                    className={`aether-key flex-1 max-w-[54px] h-10 sm:h-11 rounded-lg font-mono text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center transition-all duration-150 ${
                      isTargetKey ? "aether-key--target" : ""
                    } ${isSoftError ? "aether-key--soft-error" : ""} ${
                      isCorrectHit ? "aether-key--correct-hit" : ""
                    }`}
                  >
                    {keyChar}
                  </button>
                );
              })}
            </div>
          ))}

          {/* Spacebar Row */}
          <div className="flex items-center justify-center gap-2 pt-0.5">
            <button
              type="button"
              onClick={() => handleKeyInput(" ")}
              aria-label="Leertaste"
              className={`aether-key aether-key--space w-56 sm:w-72 h-9 sm:h-10 rounded-lg font-mono text-[11px] uppercase tracking-[0.24em] flex items-center justify-center transition-all duration-150 ${
                showTargetKeyOutline &&
                expectedChar === " " &&
                !wordCompleteFlash &&
                !roundReport
                  ? "aether-key--target"
                  : ""
              } ${wrongKeyPressed === " " ? "aether-key--soft-error" : ""} ${
                correctKeyPressed === " " ? "aether-key--correct-hit" : ""
              }`}
            >
              LEERTASTE
            </button>
          </div>
        </div>
      </div>

      {/* DECK MENU DRAWER (with CC BY 4.0 Attribution per specification) */}
      {deckMenuOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Anatomie-Deck auswählen"
          className="aether-overlay-scrim absolute inset-0 z-30 flex items-center justify-center p-4"
        >
          <div className="aether-modal-card w-full max-w-xl rounded-2xl p-5 sm:p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between border-b aether-border-subtle pb-3">
              <div>
                <p className="text-[11px] font-mono tracking-widest uppercase aether-text-muted">
                  AETHER · ANATOMIE-DECKS
                </p>
                <h3 className="text-lg sm:text-xl font-semibold aether-text-ink">
                  Struktur-Kollektion wählen
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDeckMenuOpen(false)}
                className="aether-close-btn px-3 py-1 rounded-md text-xs font-mono uppercase"
              >
                SCHLIESSEN
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[60dvh] overflow-y-auto pr-1">
              {AETHER_DECK_ORDER.map((k) => {
                const d = AETHER_DECKS[k];
                const summary = getDeckMasterySummary(d, persisted);
                const isSelected = k === deckKey;
                return (
                  <button
                    key={k}
                    type="button"
                    onClick={() => handleSelectDeck(k)}
                    className={`aether-deck-card text-left p-3.5 rounded-xl transition-all flex flex-col justify-between gap-2 ${
                      isSelected ? "aether-deck-card--active" : ""
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-sm font-semibold aether-text-ink">
                          {d.title}
                        </div>
                        <div className="text-xs aether-text-muted">{d.de}</div>
                      </div>
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded aether-badge-pill">
                        {d.terms.length}
                      </span>
                    </div>

                    <div className="w-full">
                      <div className="flex items-center justify-between text-[10px] font-mono aether-text-muted mb-1">
                        <span>LEITNER-INDEX</span>
                        <span>{summary.percentage}%</span>
                      </div>
                      <div className="w-full h-1 rounded-full aether-progress-track overflow-hidden">
                        <div
                          className="h-full aether-progress-fill"
                          style={{ width: `${summary.percentage}%` }}
                        />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Mandatory CC BY 4.0 Attribution inside the Deck Menu per AETHER spec */}
            <div className="pt-2 border-t aether-border-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] font-mono aether-text-muted">
              <span>
                BodyParts3D, © The Database Center for Life Science (CC BY 4.0)
              </span>
              <span>LOCALSTORAGE: aether.v1</span>
            </div>
          </div>
        </div>
      ) : null}

      {/* RUNDENAUSWERTUNG (End-of-round 8-term evaluation overlay) */}
      {roundReport ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Rundenauswertung"
          className="aether-overlay-scrim absolute inset-0 z-30 flex items-center justify-center p-4"
        >
          <div className="aether-modal-card w-full max-w-xl rounded-2xl p-5 sm:p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between border-b aether-border-subtle pb-3">
              <div>
                <p className="text-[11px] font-mono tracking-widest uppercase aether-text-muted">
                  RUNDENAUSWERTUNG · {deck.title.toUpperCase()} (
                  {mode === "fuehrung" ? "FÜHRUNG" : "ABRUF"})
                </p>
                <h3 className="text-xl font-semibold aether-text-ink">
                  {roundReport.filter((r) => r.mistakes === 0).length} von{" "}
                  {roundReport.length} Begriffen fehlerfrei
                </h3>
              </div>
              <div className="text-right font-mono">
                <div className="text-xs aether-text-muted">PRÄZISION</div>
                <div className="text-lg font-semibold aether-text-ink">
                  {Math.round(
                    (roundReport.filter((r) => r.mistakes === 0).length /
                      Math.max(1, roundReport.length)) *
                      100
                  )}
                  %
                </div>
              </div>
            </div>

            <div className="max-h-[260px] overflow-y-auto divide-y aether-divide-subtle pr-1">
              {roundReport.map((item, idx) => (
                <div
                  key={`${item.la}-${idx}`}
                  className="py-2 flex items-center justify-between gap-3 text-xs"
                >
                  <div>
                    <div className="font-mono font-medium aether-text-ink">
                      {item.la}
                    </div>
                    <div className="aether-text-muted text-[11px]">
                      {item.de} · {item.en}
                    </div>
                    {(() => {
                      const k = getKnowledge(deck.key, item.la);
                      return k ? (
                        <div className="aether-text-muted text-[10px] font-mono">
                          {k.innervatio}
                          {k.segmenta ? ` (${k.segmenta})` : ""} ·{" "}
                          {reviewLabel(k)}
                        </div>
                      ) : null;
                    })()}
                  </div>
                  <div className="flex items-center gap-2 font-mono text-[11px]">
                    <span className="aether-text-muted">
                      {item.mistakes === 0
                        ? "FEHLERFREI"
                        : `${item.mistakes} KORR.`}
                    </span>
                    <span className="px-2 py-0.5 rounded aether-badge-pill">
                      BOX {item.boxAfter}/4
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  setRoundReport(null);
                  setDeckMenuOpen(true);
                }}
                className="aether-secondary-action px-3.5 py-2 rounded-lg text-xs font-mono uppercase tracking-wider"
              >
                DECK WECHSELN
              </button>

              {/* CTA #3 from brief inventory: RoundContinueKeyCta */}
              <button
                type="button"
                onClick={() => startNewRound(deck, persisted)}
                className="aether-round-continue-cta px-5 py-2.5 rounded-lg text-xs font-mono font-semibold uppercase tracking-widest transition-transform active:scale-95"
              >
                NÄCHSTE RUNDE [ENTER]
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
