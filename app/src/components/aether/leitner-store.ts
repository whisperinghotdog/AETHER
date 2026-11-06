import { AETHER_DECKS, type AetherDeckManifest } from "./decks-manifest";

export const AETHER_STORAGE_KEY = "aether.v1";
export const ROUND_SIZE = 8;

export interface TermStats {
  /** Leitner box 0..4 (0 = new/unmastered, 4 = deeply consolidated) */
  box: number;
  seen: number;
  clean: number;
  errors: number;
  lastSeen: number;
}

export interface AetherPersistenceState {
  version: 1;
  activeDeck: string;
  mode: "fuehrung" | "abruf";
  roundsCompleted: number;
  terms: Record<string, TermStats>;
}

const DEFAULT_STATE: AetherPersistenceState = {
  version: 1,
  activeDeck: "cranium",
  mode: "fuehrung",
  roundsCompleted: 0,
  terms: {},
};

export function termStorageId(deckKey: string, latinTerm: string): string {
  return `${deckKey}:${latinTerm}`;
}

export function loadAetherState(): AetherPersistenceState {
  if (typeof window === "undefined") {
    return DEFAULT_STATE;
  }
  try {
    const raw = window.localStorage.getItem(AETHER_STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<AetherPersistenceState>;
    return {
      version: 1,
      activeDeck:
        typeof parsed.activeDeck === "string" && AETHER_DECKS[parsed.activeDeck]
          ? parsed.activeDeck
          : "cranium",
      mode: parsed.mode === "abruf" ? "abruf" : "fuehrung",
      roundsCompleted:
        typeof parsed.roundsCompleted === "number" ? parsed.roundsCompleted : 0,
      terms:
        parsed.terms && typeof parsed.terms === "object" ? parsed.terms : {},
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function saveAetherState(state: AetherPersistenceState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(AETHER_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors
  }
}

export function getTermStats(
  state: AetherPersistenceState,
  deckKey: string,
  latinTerm: string
): TermStats {
  const id = termStorageId(deckKey, latinTerm);
  return (
    state.terms[id] ?? {
      box: 0,
      seen: 0,
      clean: 0,
      errors: 0,
      lastSeen: 0,
    }
  );
}

/**
 * Leitner-style weighted round selection of 8 terms from the deck.
 * Lower Leitner boxes and less recently seen terms get higher sampling weight.
 */
export function selectLeitnerRound(
  deck: AetherDeckManifest,
  state: AetherPersistenceState,
  count: number = ROUND_SIZE
): number[] {
  const totalTerms = deck.terms.length;
  const targetCount = Math.min(count, totalTerms);
  const now = Date.now();

  const pool = deck.terms.map((term, index) => {
    const st = getTermStats(state, deck.key, term.la);
    // Box weights: Box 0 = 16, Box 1 = 8, Box 2 = 4, Box 3 = 2, Box 4 = 1
    const boxWeight = Math.pow(2, Math.max(0, 4 - st.box));
    // Recency bonus so recently asked terms don't immediately repeat unless deck has <=8 terms
    const minutesSince =
      st.lastSeen > 0 ? Math.min(60, (now - st.lastSeen) / 60000) : 60;
    const recencyFactor = st.seen === 0 ? 1.4 : 0.4 + (minutesSince / 60) * 0.8;
    const errorBoost = st.errors > st.clean ? 1.35 : 1.0;
    return {
      index,
      weight: boxWeight * recencyFactor * errorBoost,
    };
  });

  const chosen: number[] = [];
  const remaining = [...pool];

  while (chosen.length < targetCount && remaining.length > 0) {
    const sum = remaining.reduce((acc, item) => acc + item.weight, 0);
    let r = Math.random() * sum;
    let pickedIdx = 0;
    for (let i = 0; i < remaining.length; i++) {
      r -= remaining[i].weight;
      if (r <= 0) {
        pickedIdx = i;
        break;
      }
    }
    chosen.push(remaining[pickedIdx].index);
    remaining.splice(pickedIdx, 1);
  }

  return chosen;
}

export function recordTermResult(
  state: AetherPersistenceState,
  deckKey: string,
  latinTerm: string,
  mistakesInWord: number
): AetherPersistenceState {
  const id = termStorageId(deckKey, latinTerm);
  const prev = getTermStats(state, deckKey, latinTerm);
  const isClean = mistakesInWord === 0;
  const nextBox = isClean
    ? Math.min(4, prev.box + 1)
    : mistakesInWord >= 2
      ? Math.max(0, prev.box - 1)
      : prev.box;

  const updated: TermStats = {
    box: nextBox,
    seen: prev.seen + 1,
    clean: prev.clean + (isClean ? 1 : 0),
    errors: prev.errors + mistakesInWord,
    lastSeen: Date.now(),
  };

  const nextState: AetherPersistenceState = {
    ...state,
    terms: {
      ...state.terms,
      [id]: updated,
    },
  };
  saveAetherState(nextState);
  return nextState;
}

export function getDeckMasterySummary(
  deck: AetherDeckManifest,
  state: AetherPersistenceState
) {
  let mastered = 0;
  let learning = 0;
  let untouched = 0;
  let boxSum = 0;

  for (const term of deck.terms) {
    const st = getTermStats(state, deck.key, term.la);
    boxSum += st.box;
    if (st.seen === 0) {
      untouched++;
    } else if (st.box >= 3) {
      mastered++;
    } else {
      learning++;
    }
  }

  const maxBoxSum = deck.terms.length * 4;
  const percentage = maxBoxSum > 0 ? Math.round((boxSum / maxBoxSum) * 100) : 0;

  return {
    total: deck.terms.length,
    mastered,
    learning,
    untouched,
    percentage,
  };
}
