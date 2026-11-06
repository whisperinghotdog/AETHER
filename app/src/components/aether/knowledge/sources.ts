import type { SourceRef } from "./schema";

/**
 * Source registry. Only add sources that were actually consulted.
 * Textbook wording must not be copied; cite and paraphrase.
 */
export const AETHER_SOURCES: SourceRef[] = [
  {
    id: "ta2-2019",
    citation:
      "FIPAT. Terminologia Anatomica, 2nd ed. Federative International Programme for Anatomical Terminology, 2019.",
    url: "https://fipat.library.dal.ca/TA2",
    license: "Publikation CC BY-ND 4.0; Einzelbegriffe gemeinfrei (lt. FIPAT)",
  },
  {
    id: "bodyparts3d",
    citation:
      "BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International.",
    url: "https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html",
    license: "CC BY 4.0 (seit 2025-02; ältere Releases CC BY-SA 2.1 JP)",
  },
];
