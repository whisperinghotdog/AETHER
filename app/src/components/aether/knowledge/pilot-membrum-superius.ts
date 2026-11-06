import type { MuscleKnowledge } from "./schema";

/**
 * Pilot deck: muscles of the upper limb from the "corpus" deck.
 *
 * STATUS: All entries are DRAFTS written by an AI assistant from general
 * anatomical knowledge. They have NOT been checked against a cited source
 * and NOT been reviewed by a physician/anatomist. Segment levels in
 * particular vary between textbooks. Do not mark as "verified" before a
 * named reviewer has checked each field against a registered source.
 */
const DRAFT_NOTE =
  "KI-Entwurf. Quellenzuordnung und fachliche Prüfung ausstehend.";

export const PILOT_MEMBRUM_SUPERIUS: MuscleKnowledge[] = [
  {
    deck: "corpus",
    la: "musculus deltoideus",
    origo: [
      "Pars clavicularis: laterales Drittel der Clavicula",
      "Pars acromialis: Acromion",
      "Pars spinalis: Spina scapulae",
    ],
    insertio: ["Tuberositas deltoidea humeri"],
    innervatio: "N. axillaris",
    segmenta: "C5–C6",
    functio: [
      "Abduktion im Schultergelenk (v. a. Pars acromialis)",
      "Anteversion (Pars clavicularis)",
      "Retroversion (Pars spinalis)",
    ],
    sources: [],
    review: { status: "draft", note: DRAFT_NOTE },
  },
  {
    deck: "corpus",
    la: "musculus biceps brachii",
    origo: [
      "Caput longum: Tuberculum supraglenoidale scapulae",
      "Caput breve: Processus coracoideus",
    ],
    insertio: [
      "Tuberositas radii",
      "Aponeurosis musculi bicipitis brachii (in die Fascia antebrachii)",
    ],
    innervatio: "N. musculocutaneus",
    segmenta: "C5–C6",
    functio: [
      "Flexion im Ellenbogengelenk",
      "Supination des Unterarms",
      "Anteversion im Schultergelenk",
    ],
    sources: [],
    review: { status: "draft", note: DRAFT_NOTE },
  },
  {
    deck: "corpus",
    la: "musculus triceps brachii",
    origo: [
      "Caput longum: Tuberculum infraglenoidale scapulae",
      "Caput laterale: Facies posterior humeri, proximal-lateral des Sulcus nervi radialis",
      "Caput mediale: Facies posterior humeri, distal-medial des Sulcus nervi radialis",
    ],
    insertio: ["Olecranon ulnae"],
    innervatio: "N. radialis",
    segmenta: "C6–C8",
    functio: [
      "Extension im Ellenbogengelenk",
      "Caput longum: Retroversion und Adduktion im Schultergelenk",
    ],
    sources: [],
    review: { status: "draft", note: DRAFT_NOTE },
  },
  {
    deck: "corpus",
    la: "musculus brachioradialis",
    origo: [
      "Crista supracondylaris lateralis humeri",
      "Septum intermusculare brachii laterale",
    ],
    insertio: ["Processus styloideus radii"],
    innervatio: "N. radialis",
    segmenta: "C5–C6",
    functio: [
      "Flexion im Ellenbogengelenk (v. a. in Neutralstellung)",
      "Führt den Unterarm in Mittelstellung zwischen Pro- und Supination",
    ],
    sources: [],
    review: { status: "draft", note: DRAFT_NOTE },
  },
];
