# Datenherkunft & Lizenzen

Stand: 2026-11-06. Grundlage war eine Websuche. Die Primärseiten (dbarchive.biosciencedbc.jp, cdn.dal.ca, bioregistry.io) waren aus der Arbeitsumgebung nicht abrufbar. Deshalb vor einem Release jede Lizenz direkt an der Primärquelle gegenlesen.

| Quelle | Verwendung in AETHER | Lizenz (Rechercheergebnis) | Status |
|---|---|---|---|
| BodyParts3D (DBCLS) | 3D-Meshes, FMA-Zuordnung (`scripts/decks.py`, `app/public/models/*`) | **CC BY 4.0** laut DBCLS-Lizenzseite (aktualisiert 2025-02-27). Ältere Releases und Kopien (z. B. Wikimedia, GitHub-Mirrors): CC BY-SA 2.1 JP | Attribution in der App passt: „BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International“. Zu prüfen: Stammen die verwendeten Dateien aus einem Release nach der Umstellung? |
| FMA (Univ. of Washington) | FMA-IDs in den Decks | CC BY 3.0 laut Registern (SciCrunch, Bioregistry) | Primärseite prüfen, Attribution ergänzen |
| Terminologia Anatomica 2 (FIPAT 2019) | Lateinische Nomenklatur | Publikation CC BY-ND 4.0; die Einzelbegriffe sind laut FIPAT gemeinfrei | Begriffe nutzbar, Publikationstext nicht bearbeiten oder verbreiten |
| Z-Anatomy | derzeit nicht genutzt | CC BY-SA 4.0 (Sekundärquelle) | Bei Nutzung greift Share-Alike |

## Regeln für Inhalte
- Keine Texte, Tabellen oder Abbildungen aus Lehrbüchern wie Sobotta oder Prometheus übernehmen. Fakten eigenständig formulieren und die Quelle angeben.
- Jede neue Quelle in `app/src/components/aether/knowledge/sources.ts` registrieren.
- Ein Eintrag gilt erst mit Quelle, namentlichem Reviewer und Datum als `verified`. Das erzwingt `app/tests/knowledge.test.ts`.

## Rechercheergebnisse (Websuche)
- [DBCLS – License to Use This Database (BodyParts3D)](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html)
- [BodyParts3D README (LATEST)](https://dbarchive.biosciencedbc.jp/data/bodyparts3d/LATEST/README_e.html)
- [FIPAT – Terminologia Anatomica 2](https://fipat.library.dal.ca/TA2)
- [FIPAT TA2 Front Matter (PDF)](https://cdn.dal.ca/content/dam/dalhousie/pdf/library/FIPAT/TA2/FIPAT-TA2-Front-Matter.pdf)
- [Bioregistry – FMA](https://bioregistry.io/fma)
- [SciCrunch – FMA (RRID:SCR_003379)](https://scicrunch.org/scicrunch/data/record/nlx_144509-1/SCR_003379/resolver/pdf&i=rrid:scr_003379)
- [SPI – Z-Anatomy](https://www.spi-inc.org/projects/z-anatomy)
