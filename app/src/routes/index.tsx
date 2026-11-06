import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useMemo, useState } from "react";

import {
  AetherDeckAtlasSection,
  AetherPipelineFooter,
} from "@/components/aether/aether-atlas-section";
import { AetherTrainerWorkstation } from "@/components/aether/aether-trainer-workstation";
import {
  loadAetherState,
  type AetherPersistenceState,
} from "@/components/aether/leitner-store";
import { ScrollScrub } from "@/components/scroll-scrub/scroll-scrub";
import { scrollScrubScenes, scrollScrubTheme } from "@/scroll-scrub-scenes";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const [persistedState, setPersistedState] = useState<AetherPersistenceState>(
    () => loadAetherState()
  );
  const [externalDeckRequest, setExternalDeckRequest] = useState<{
    deckKey: string;
    timestamp: number;
  } | null>(null);

  const scrollToElement = useCallback((id: string) => {
    if (typeof window === "undefined") return;
    const el = document.getElementById(id);
    if (!el) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  }, []);

  const handleLaunchDeckFromAtlas = useCallback(
    (deckKey: string) => {
      setExternalDeckRequest({ deckKey, timestamp: Date.now() });
      scrollToElement("trainer");
    },
    [scrollToElement]
  );

  // Attach bespoke chapter CTA action inside the scroll-scrub journey while preserving a stable scene array reference
  const scenesWithActions = useMemo(
    () =>
      scrollScrubScenes.map((scene, idx) =>
        idx === scrollScrubScenes.length - 1 || idx === 0
          ? {
              ...scene,
              actions: (
                <button
                  type="button"
                  onClick={() => scrollToElement("trainer")}
                  className="aether-scrub-enter-cta px-5 py-2.5 rounded-xl text-xs font-mono uppercase tracking-widest inline-flex items-center gap-2.5 transition-transform active:scale-95"
                >
                  <span>3D-WORKSTATION ÖFFNEN</span>
                  <span aria-hidden="true">↓</span>
                </button>
              ),
            }
          : scene
      ),
    [scrollToElement]
  );

  return (
    <div className="aether-page-shell min-h-dvh flex flex-col">
      {/* Top Clinical Navigation Bar (height <= 80px per design-recipe §4) */}
      <header className="aether-top-nav fixed top-0 inset-x-0 z-40 h-16 px-4 sm:px-8 lg:px-14 flex items-center justify-between">
        <a
          href="#top"
          className="flex items-center gap-3 group focus:outline-none"
        >
          {/* Invented inline-SVG radiographic monogram per design-recipe §8 */}
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            aria-hidden="true"
            className="aether-brand-mark transition-transform duration-300 group-hover:scale-105"
          >
            <rect
              x="1.5"
              y="1.5"
              width="25"
              height="25"
              rx="6.5"
              stroke="currentColor"
              strokeOpacity="0.35"
              strokeWidth="1.2"
            />
            <circle
              cx="14"
              cy="14"
              r="7.5"
              stroke="currentColor"
              strokeOpacity="0.55"
              strokeWidth="1.2"
              strokeDasharray="3 2"
            />
            <path
              d="M10.2 19L14 8.5L17.8 19M11.6 15.6H16.4"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div className="flex items-baseline gap-2.5">
            <span className="text-base font-semibold tracking-widest font-mono aether-text-ink">
              AETHER
            </span>
            <span className="hidden md:inline-block text-xs font-mono tracking-wider uppercase aether-text-muted">
              ANATOMIE-TRAINER · BP3D 4.0
            </span>
          </div>
        </a>

        <nav
          aria-label="Hauptnavigation"
          className="flex items-center gap-4 sm:gap-7"
        >
          <a
            href="#decks"
            className="hidden sm:inline-block text-xs font-mono uppercase tracking-wider aether-nav-link"
          >
            DECK-ATLAS (12)
          </a>
          <a
            href="#pipeline"
            className="hidden md:inline-block text-xs font-mono uppercase tracking-wider aether-nav-link"
          >
            PIPELINE & CC BY 4.0
          </a>

          {/* CTA #1 from brief inventory: TrainerLaunchNavCta */}
          <button
            type="button"
            onClick={() => scrollToElement("trainer")}
            className="aether-nav-launch-cta px-3.5 py-1.5 rounded-lg text-xs font-mono uppercase tracking-widest transition-transform active:scale-95"
          >
            [ TRAINER STARTEN ]
          </button>
        </nav>
      </header>

      <main id="top" className="flex-1">
        {/* Phase 3 & 4: Scroll-scrub animated journey */}
        <ScrollScrub scenes={scenesWithActions} theme={scrollScrubTheme} />

        {/* Core Interactive 3-Zone 3D Anatomy Trainer Workstation */}
        <AetherTrainerWorkstation
          externalDeckRequest={externalDeckRequest}
          onStateUpdated={setPersistedState}
        />

        {/* 5-Deck BodyParts3D 4.0 Atlas & Leitner Inspector */}
        <AetherDeckAtlasSection
          persisted={persistedState}
          onLaunchDeck={handleLaunchDeckFromAtlas}
        />
      </main>

      {/* Radiological Mesh Pipeline & CC BY 4.0 License Attribution */}
      <AetherPipelineFooter />
    </div>
  );
}
