import { describe, expect, test } from "bun:test";
import { AETHER_DECKS } from "../src/components/aether/decks-manifest";
import {
  AETHER_KNOWLEDGE,
  AETHER_SOURCES,
} from "../src/components/aether/knowledge";
import {
  validateKnowledge,
  type MuscleKnowledge,
} from "../src/components/aether/knowledge/schema";

const deckTerms = Object.fromEntries(
  Object.entries(AETHER_DECKS).map(([k, d]) => [k, d.terms.map((t) => t.la)])
);

const base: MuscleKnowledge = {
  deck: "corpus",
  la: "musculus biceps brachii",
  origo: ["x"],
  insertio: ["x"],
  innervatio: "x",
  functio: ["x"],
  sources: [],
  review: { status: "draft" },
};

describe("knowledge layer integrity", () => {
  test("all curated entries are consistent with decks and sources", () => {
    expect(validateKnowledge(AETHER_KNOWLEDGE, AETHER_SOURCES, deckTerms)).toEqual([]);
  });

  test("rejects structures that do not exist in the deck", () => {
    const issues = validateKnowledge(
      [{ ...base, la: "musculus inventus fictus" }],
      AETHER_SOURCES,
      deckTerms
    );
    expect(issues.map((i) => i.message)).toContain("Begriff existiert nicht im Deck");
  });

  test("rejects verified entries without source, reviewer or date", () => {
    const issues = validateKnowledge(
      [{ ...base, review: { status: "verified" } }],
      AETHER_SOURCES,
      deckTerms
    ).map((i) => i.message);
    expect(issues).toContain("Geprüft, aber ohne Quelle");
    expect(issues).toContain("Geprüft, aber ohne Reviewer");
    expect(issues).toContain("Geprüft, aber ohne gültiges Review-Datum");
  });

  test("rejects unknown source ids", () => {
    const issues = validateKnowledge(
      [{ ...base, sources: ["sobotta-copied"] }],
      AETHER_SOURCES,
      deckTerms
    );
    expect(issues.map((i) => i.message)).toContain('Unbekannte Quelle "sobotta-copied"');
  });

  test("accepts a fully verified entry", () => {
    const issues = validateKnowledge(
      [
        {
          ...base,
          sources: ["ta2-2019"],
          review: { status: "verified", reviewedBy: "Dr. Test", reviewedAt: "2026-11-06" },
        },
      ],
      AETHER_SOURCES,
      deckTerms
    );
    expect(issues).toEqual([]);
  });
});
