# AETHER – Anatomy, compressed.

Origin, insertion, innervation, zero panic. 🫀

3D-Anatomietrainer für Medizinstudierende: lateinische Nomenklatur per Tippen (Modi FÜHRUNG und ABRUF), Leitner-Wiederholung, Fresnel-Röntgen-Ansicht auf Basis von BodyParts3D.

- Live: https://aether-anatomie.higgsfield.app
- Konzept (5 Säulen): [`docs/konzept-5-saeulen.md`](docs/konzept-5-saeulen.md)
- Datenherkunft & Lizenzen: [`docs/datenherkunft-lizenzen.md`](docs/datenherkunft-lizenzen.md)

## Struktur
- `app/`: TanStack-Start-App (Higgsfield-Export)
- `app/src/components/aether/knowledge/`: kuratierte Fakten (Ursprung, Ansatz, Innervation, Funktion) mit Quellen- und Review-Status
- `scripts/`: Deck- und Mesh-Pipeline (BodyParts3D → `decks-manifest.ts`)

## Tests
```bash
cd app && bun test tests/knowledge.test.ts
```

Zweckbestimmung: ausschließlich Aus- und Weiterbildung. Kein Medizinprodukt, nicht zur Diagnose oder Therapie bestimmt.
