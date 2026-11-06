/**
 * AETHER knowledge layer: curated facts (Origo, Insertio, Innervatio, Functio)
 * on top of the BodyParts3D deck manifests.
 *
 * Rules (see docs/konzept-5-saeulen.md):
 * - Every entry references an existing deck term by its Latin key.
 * - A fact counts as "verified" only with ≥1 registered source, a named
 *   reviewer and an ISO review date. Drafts are allowed but must be
 *   rendered visibly as unreviewed.
 * - Nothing here is generated at runtime; the UI only reads this data.
 */

export type ReviewStatus = "draft" | "verified" | "disputed";

export interface SourceRef {
  /** Stable id, referenced from entries (e.g. "ta2-2019"). */
  id: string;
  citation: string;
  url?: string;
  license?: string;
}

export interface FactReview {
  status: ReviewStatus;
  /** Name/role of the reviewing person. Required for "verified". */
  reviewedBy?: string;
  /** ISO date (YYYY-MM-DD). Required for "verified". */
  reviewedAt?: string;
  note?: string;
}

export interface MuscleKnowledge {
  deck: string;
  /** Must equal AetherTermMeta.la of the referenced deck term. */
  la: string;
  origo: string[];
  insertio: string[];
  innervatio: string;
  /** Spinal segments; sources differ, keep as reviewed text. */
  segmenta?: string;
  functio: string[];
  /** Ids into the source registry. */
  sources: string[];
  review: FactReview;
}

export interface KnowledgeIssue {
  entry: string;
  message: string;
}

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Validates entries against the deck manifests and the source registry.
 * Returns an empty array when everything is consistent.
 */
export function validateKnowledge(
  entries: MuscleKnowledge[],
  sources: SourceRef[],
  deckTerms: Record<string, string[]>
): KnowledgeIssue[] {
  const issues: KnowledgeIssue[] = [];
  const sourceIds = new Set(sources.map((s) => s.id));
  const seen = new Set<string>();

  for (const s of sources) {
    if (!s.id.trim() || !s.citation.trim()) {
      issues.push({ entry: `source:${s.id}`, message: "Quelle ohne id/Zitat" });
    }
  }

  for (const e of entries) {
    const key = `${e.deck}:${e.la}`;
    const add = (message: string) => issues.push({ entry: key, message });

    if (seen.has(key)) add("Doppelter Eintrag");
    seen.add(key);

    const terms = deckTerms[e.deck];
    if (!terms) add(`Unbekanntes Deck "${e.deck}"`);
    else if (!terms.includes(e.la)) add("Begriff existiert nicht im Deck");

    if (e.origo.length === 0 || e.origo.some((x) => !x.trim())) add("Origo leer");
    if (e.insertio.length === 0 || e.insertio.some((x) => !x.trim()))
      add("Insertio leer");
    if (!e.innervatio.trim()) add("Innervatio leer");
    if (e.functio.length === 0 || e.functio.some((x) => !x.trim()))
      add("Functio leer");

    for (const id of e.sources) {
      if (!sourceIds.has(id)) add(`Unbekannte Quelle "${id}"`);
    }

    if (e.review.status === "verified") {
      if (e.sources.length === 0) add("Geprüft, aber ohne Quelle");
      if (!e.review.reviewedBy?.trim()) add("Geprüft, aber ohne Reviewer");
      if (!e.review.reviewedAt || !ISO_DATE.test(e.review.reviewedAt))
        add("Geprüft, aber ohne gültiges Review-Datum");
    }
  }

  return issues;
}
