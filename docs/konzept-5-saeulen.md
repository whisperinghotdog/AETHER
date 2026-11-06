# AETHER – Ausarbeitung nach 5 Säulen (CMO/Architekt-Sicht)

## Kontext
- **Eingaben:** Zielgruppe = Medizinstudierende (Lernen) · Kernfunktion = offen · Plattform = Web/PWA, Android, Windows, macOS · Markt = DE + Mitteleuropa.
- **Ist-Stand (aus dem ZIP geprüft):** Term-Datensatz hat nur `la`, `de`, `en`, `fma[]` + Mesh-Zuordnung (`decks-manifest.ts`, aus BodyParts3D generiert). **Keine** Felder für Ursprung/Ansatz/Innervation, keine Quellen-/Review-Metadaten. Leitner-Stand liegt lokal (`localStorage` `aether.v1`).
- **Kernbefund:** Für eine reine Lern-App ist AETHER voraussichtlich **kein Medizinprodukt** und **keine DiGA**. Qualität kommt hier aus Datenherkunft + fachlicher Prüfung, nicht aus MDR-Zertifizierung.
- **Empfehlung Kernfunktion:** *Lernen + klinische Korrelate, rein edukativ.* Keine Symptombewertung (sonst MDR, s. Säule 3).
- Kennzeichnung: **[sicher]** = belastbares Wissen · **[prüfen]** = muss vor Nutzung an der Primärquelle/Fachperson verifiziert werden.

---

## 1. Anatomische Präzision & Daten-Integrität

**Datenquellen**
| Quelle | Zweck | Anmerkung |
|---|---|---|
| BodyParts3D (DBCLS) | 3D-Meshes, FMA-Zuordnung | Recherche: **CC BY 4.0 seit 02/2025** (vorher CC BY-SA 2.1 JP) → App-Attribution korrekt; siehe `datenherkunft-lizenzen.md` |
| FMA (Foundational Model of Anatomy) | IDs, Teil-von/Ist-ein-Relationen | Recherche: CC BY 3.0 (Register) – Primärseite **[prüfen]** |
| Terminologia Anatomica 2 (FIPAT, 2019) | Latein-Nomenklatur | Online frei einsehbar **[prüfen]**; Nutzungsrechte für Redistribution klären |
| Z-Anatomy | Alternative/Ergänzung (baut auf BodyParts3D) | Lizenz **[prüfen]** |
| ICD-11 / SNOMED CT | Nur für klinische Korrelate | SNOMED ist lizenzpflichtig (DE-Mitgliedschaft **[prüfen]**). Für reines Lernen zunächst verzichtbar. |
| NKLM 2.0, IMPP-Gegenstandskataloge | Lernziel-Mapping | **[sicher]** existieren; Nutzungsbedingungen **[prüfen]** |

**Lücke:** Ursprung/Ansatz/Innervation/Funktion sind in BodyParts3D m. W. nicht enthalten **[prüfen]** → eigener kuratierter Datensatz mit Quellenangabe pro Fakt. Lehrbuchtexte nicht übernehmen (Urheberrecht); eigene Formulierung + Zitat.

**Anti-Halluzinations-Architektur (MCP/API)**
- Single Source of Truth: versionierter Wissensgraph (Knoten = Strukturen mit FMA-/TA2-ID; Kanten = origin, insertion, innervation, blood_supply, part_of).
- Jeder Fakt trägt: `source`, `reviewed_by`, `reviewed_at`, `status` (draft | verified | disputed), `dataset_version`.
- **Read-only MCP-Server** mit Tools: `search_structure(term)→IDs`, `get_structure(id)`, `get_relations(id, type)`, `get_mesh(id)`. Kein Schreibzugriff für die KI.
- **Output-Schema erzwingen:** KI antwortet nur mit IDs + Template-Slots; Validator verwirft jede Struktur/ID/Relation, die nicht im Tool-Ergebnis stand. Bei fehlenden Daten: „Keine verifizierten Daten“ statt Raten.
- Golden-Set-Tests (bekannte Fragen/Fallen, links/rechts, ähnliche Namen) in CI; Dataset-Releases mit Hash und Changelog.

**Terminologie**
- Korrektur: Aktuell ist **Terminologia Anatomica (TA2)**, nicht „Nomina Anatomica“ (historisch) **[sicher]**.
- Regeln: Latein = kanonisch gespeichert; Deutsch als Anzeige-Äquivalent (Quelle klären); Eponyme nur als Zweitbezeichnung; Lateralität explizit; ID in Mono-Schrift; keine freien Synonyme im Backend.

## 2. Evidenzbasierung & Validität
- **Passende Evidenz** (Lern-App, nicht Therapie): Lernforschung zu *Retrieval Practice/Testing-Effekt*, *Spacing*, *Interleaving* **[sicher als Konzepte]**; Studien zu 3D-Visualisierung in der Anatomie-Lehre (Befundlage gemischt **[prüfen]**); Algorithmen für Wiederholung (z. B. FSRS) **[prüfen]**.
- **Konkrete Zitate nicht aus dem Gedächtnis:** nächster Schritt = systematische PubMed-Suche (PubMed-Tool ist verfügbar), Treffer einzeln verifizieren.
- **AWMF/Cochrane** nur relevant, sobald klinische Korrelate Behandlungsaussagen enthalten.
- **Tipp-/TypeMonkey-Gamification:** mir ist keine belastbare Evidenz bekannt → als Hypothese führen, im Pilot testen.
- **Beirat:** Anatomie (Lehrende/Präparatoren), Medizindidaktik/Lernpsychologie, Radiologie, Chirurgie, Neurologie, Medizininformatik (Ontologien), Studierendenvertretung, Biostatistik; bei Medizinprodukt-Pfad zusätzlich Regulatory/QM.
- **Outcomes (Lern- statt klinische Outcomes):** verzögerter Wissenstest (2–4 Wochen), Prüfungsleistung (Testat/Physikum), Retention D7/D30, Zeit-pro-Item, Fehlerraten, Leitner-Fortschritt, SUS (Usability). Design: kontrollierte/crossover-Studie mit Kohorten, Protokoll vorab registrieren.

## 3. Regulatorik & Sicherheit
- **MDR-Einschätzung (nicht rechtsverbindlich):** Entscheidend ist die *Zweckbestimmung* (Art. 2 MDR). Reine Ausbildung ohne Diagnose/Therapie → **kein Medizinprodukt** **[sicher als Prinzip, Einzelfall prüfen]**. Hilfsmittel: MDCG 2019-11 (Software-Qualifikation), Regel 11 Anhang VIII (Entscheidungsunterstützung → i. d. R. ≥ IIa).
- **Symptom-Validierung = Medizinprodukt-Pfad:** ISO 13485, IEC 62304, IEC 62366, klinische Bewertung, ggf. Benannte Stelle. Deshalb für v1 **ausschließen**.
- **DiGA** richtet sich an Patienten (BfArM-Fast-Track, § 139e SGB V) → für Studierende **nicht anwendbar**.
- **EU AI Act:** Einordnung der KI-Komponente **[prüfen]** (Transparenzpflichten).
- **Risiken (ISO 14971 als freiwilliger Standard):** falsche Anatomie → falsches Wissen → indirekter Patientenschaden; Nutzung als klinische Referenz; KI-Erfindungen; Datenfehler im Release; Links/Rechts-Verwechslung; veraltete Inhalte. Maßnahmen: Provenienz + Review, Versionierung, Fehlermelde-Button, klare Zweckbestimmung/Disclaimer, kein Klinik-Claim.
- **Datenschutz:** Lernfortschritt ist m. E. keine Art.-9-Gesundheitsdaten **[prüfen mit DSB]**; HIPAA greift ohne PHI/US-Covered-Entities nicht **[sicher als Prinzip]**. Architektur: local-first (IndexedDB/localStorage), optionales Konto + Sync in EU-Region, keine personenbezogenen Analytics, AVV mit Hoster. **Hosting-Standort/AVV von Higgsfield ist mir unbekannt → klären.**

## 4. Konkurrenz & USP
- **Wettbewerb (Wissen aus dem Gedächtnis, Featurestand aktuell prüfen):** AMBOSS, Kenhub, Complete Anatomy, Visible Body, Anki, Sketchy/Meditricks.
- **USP:** Motorischer Abruf lateinischer Begriffe (Tippen) + Fresnel-Röntgen-Ghost + 90°-Zweitansicht + Leitner/ABRUF, ergänzt um den „Spicker“: komprimierte Ursprung/Ansatz/Innervation-Karten.
- **Abgrenzung zu Lifestyle:** Quellen und Review-Status an jeder Karte, TA2/FMA-IDs, NKLM-Mapping, Changelog, Studienprotokoll – keine Belohnungs-Spielereien.
- **Feature-Priorität:** P0 Datenmodell + Pilot-Deck mit Provenienz · P1 Spicker-PDF-Export (Ein-Seiter), Fehlermeldung, Offline-PWA · P2 Algorithmus-Upgrade (FSRS), klinische Korrelate · P3 grounded KI-Tutor über MCP · **Nicht in v1:** Symptom-Checker.

## 5. Professionalität & Vertrauen
- **Design:** nüchtern-radiologisch (bereits vorhanden: Obsidian/Silber, kein Rot, kein Neon); Vertrauen durch Information, nicht Dekoration: Quelle, Review-Datum, Version, ID auf jeder Karte; Barrierefreiheit WCAG 2.2 AA; BFSG-Anwendbarkeit **[prüfen]**.
- **Transparenz:** öffentliche Methodik-Seite, Dataset-Changelog, Whitepaper (Datenherkunft, Algorithmus-Parameter, KI-Guardrails, Studienprotokoll), Vorab-Registrierung (z. B. OSF), Lizenz-/Attributionsseite korrekt zur tatsächlichen Quelllizenz.

---

## Nächste Schritte (nach Freigabe)
1. Lizenzen von BodyParts3D/FMA/TA2/Z-Anatomy an den Primärquellen prüfen; Attribution in `aether-atlas-section.tsx` und `aether-trainer-workstation.tsx` ggf. korrigieren (derzeit „CC BY 4.0“).
2. Datenmodell erweitern: `AetherTermMeta` (`decks-manifest.ts`) um `origin`, `insertion`, `innervation`, `function`, `sources[]`, `review{by,at,status}`; Generator (`decks.py`) analog.
3. Pilot-Deck (z. B. Oberarmmuskulatur) quellenbasiert befüllen; fachliche Prüfung durch dich/Mediziner.
4. UI: Quellen-/Review-Anzeige + Fehlermelde-Button; Spicker-Export.
5. Evidenz-Recherche via PubMed, Zitate einzeln verifizieren.
6. Pilotstudie-Protokoll entwerfen.

## Verifikation
- Lizenztexte der Primärquellen gelesen und dokumentiert.
- Jeder Fakt im Pilot-Deck hat Quelle + Reviewer; automatisierter Test schlägt bei fehlender Quelle fehl.
- KI-Validator: Test mit erfundenen Strukturen muss abgelehnt werden.
- `npm run build` und Trainer-Smoke-Test lokal durchlaufen.
