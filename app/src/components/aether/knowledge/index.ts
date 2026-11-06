import { PILOT_MEMBRUM_SUPERIUS } from "./pilot-membrum-superius";
import type { MuscleKnowledge } from "./schema";

export { AETHER_SOURCES } from "./sources";
export type { MuscleKnowledge, ReviewStatus, SourceRef } from "./schema";

export const AETHER_KNOWLEDGE: MuscleKnowledge[] = [...PILOT_MEMBRUM_SUPERIUS];

const INDEX = new Map(AETHER_KNOWLEDGE.map((e) => [`${e.deck}:${e.la}`, e]));

export function getKnowledge(
  deckKey: string,
  latinTerm: string
): MuscleKnowledge | undefined {
  return INDEX.get(`${deckKey}:${latinTerm}`);
}

export function reviewLabel(entry: MuscleKnowledge): string {
  const r = entry.review;
  if (r.status === "verified") {
    return `GEPRÜFT · ${r.reviewedBy ?? ""} · ${r.reviewedAt ?? ""}`;
  }
  if (r.status === "disputed") return "STRITTIG · IN KLÄRUNG";
  return "ENTWURF · UNGEPRÜFT";
}
