import type {
  ScrollScrubScene,
  ScrollScrubTheme,
} from "@/components/scroll-scrub/scroll-scrub";

/** Brand tokens for the journey layer from app/design-brief.md */
export const scrollScrubTheme: ScrollScrubTheme = {
  accent: "#cbd5e1",
  background: "#070a0f",
  ink: "#f3f6fa",
  muted: "#8494a8",
};

export const scrollScrubScenes: ScrollScrubScene[] = [
  {
    align: "left",
    body: "AETHER verbindet die dreidimensionale Topographie aus BodyParts3D 4.0 mit aktivem motorischem Abruf lateinischer Fachterminologie.",
    clip: "/assets/world/scene-01.mp4",
    id: "scene-01",
    kicker: "SPATIAL VOCABULARY & VISUAL RECALL",
    label: "01 · Fluoroskopie",
    linger: 0.25,
    mobileClip: "/assets/world/scene-01-mobile.mp4",
    mobilePoster: "/assets/world/scene-01-mobile-poster.png",
    poster: "/assets/world/scene-01-poster.png",
    scroll: 1.45,
    tags: ["BodyParts3D 4.0", "189 Leitstrukturen", "12 Decks (Ganzkörper · ♀ · ♂)"],
    title: "Räumliches Sehen trifft aktiven Wortabruf",
  },
  {
    align: "right",
    body: "Der additive Fresnel-Röntgenshader isoliert das gesuchte Zielteil deckend weiß samt Glow-Shell, flankiert von einer synchronisierten 90-Grad-Zweitperspektive am rechten Rand.",
    clip: "/assets/world/scene-01.mp4",
    id: "scene-02",
    label: "02 · 90°-Projektion",
    linger: 0.2,
    mobileClip: "/assets/world/scene-01-mobile.mp4",
    mobilePoster: "/assets/world/scene-01-mobile-poster.png",
    poster: "/assets/world/scene-01-poster.png",
    scroll: 1.35,
    tags: ["Fresnel Ghost-Shader", "90° Zweitperspektive", "Auto-Ausrichtung"],
    title: "Tiefenschärfe durch orthogonale Zweitperspektive",
  },
  {
    align: "left",
    body: "Wechsle nahtlos zwischen FÜHRUNG und ABRUF, trainiere in Runden zu je acht Begriffen mit adaptiver Leitner-Gewichtung und sanftem Feedback ohne Straf-Rot.",
    clip: "/assets/world/scene-01.mp4",
    id: "scene-03",
    label: "03 · Leitner-Abruf",
    linger: 0.2,
    mobileClip: "/assets/world/scene-01-mobile.mp4",
    mobilePoster: "/assets/world/scene-01-mobile-poster.png",
    poster: "/assets/world/scene-01-poster.png",
    scroll: 1.35,
    tags: ["Modus Führung & Abruf", "Leitner-Algorithmus", "Glas-QWERTY"],
    title: "Vom geführten Tippen zum freien Gedächtnisabruf",
  },
];
