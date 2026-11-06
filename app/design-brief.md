# AETHER - Spatial Vocabulary & Visual Recall (Design Brief)

## Design read
An ultra-precise, nocturnal medical-radiology instrument for medical students, anatomists, and clinicians mastering Latin anatomical nomenclature through spatial 3D visualization and motor-memory recall.

## Concept spine
"The site is a radiological optical calibration instrument" - transitioning from a cinematic anatomical scan journey directly into an interactive 3D fluoroscopy workstation where ghosted anatomical structures reveal luminous ivory target osteology and organs.

## Delivery tier
`spectacle` - Scroll-scrub cinematic radiological journey (`ScrollScrub` A4) paired with an embedded, full-featured interactive Three.js WebGL Anatomy Trainer (5 BodyParts3D 4.0 decks, custom Fresnel X-Ray Ghost GLSL shader, 90-degree secondary orthographic viewport, Leitner spaced-repetition engine, and frosted glass QWERTY tactile keyboard).

## Locked palette
- Background Primary: `#070a0f` (Deep radiological obsidian slate)
- Background Elevated / Glass Surface: `#0d121b` (Fluoroscopy console dark slate)
- Text Primary (Ink): `#f3f6fa` (Pure osteological ivory white)
- Text Secondary (Muted): `#8494a8` (Clinical steel silver)
- Accent Primary: `#cbd5e1` (Sterile surgical silver-chrome, saturation < 25%, zero neon cyan, zero orange/amber, zero purple)
- Correct / Target Highlight: `#ffffff` (Pure radiographic target luminescence)
- Soft Error Feedback: `#d6c5b3` (Warm bone-sand pulse, strictly no harsh red per AETHER specification)

Defense: Honors the AETHER specification ("Röntgen/Ghost-Shader, Zielteil deckend weiß + Glow-Shell, sanftes Fehler-Feedback kein Rot") while avoiding every banned dark-mode neon/orange/purple cliche in favor of Cold Luxury radiological monochrome.

## Locked type
- Display & UI Sans: `Outfit` (geometric, high-legibility clinical precision)
- Technical & Nomenclature Mono: `IBM Plex Mono` (for Latin binomials, FMA IDs, progress counters, and keycap glyphs)
- Scale: Display `text-4xl md:text-6xl tracking-tighter leading-none`, Body `text-base leading-relaxed max-w-[65ch]`.

## Animation mode
Animation mode: animated-website

### Journey shape
`single-shot` - One continuous 15-second radiological camera orbit and push-in through a translucent human cranial and thoracic ghost scan on `#070a0f` obsidian black, revealing luminous white anatomical target structures in slow, steady motion without cuts.

### Journey (Chapters)
1. **01 / FLUOROSCOPY (`scene-01`)** - *Spatial Vocabulary & Visual Recall*: AETHER verbindet dreidimensionale Topographie aus BodyParts3D 4.0 mit aktivem motorischem Abruf lateinischer Fachterminologie.
   - Focal point: Translucent cranial and thoracic radiographic structure emerging from dark studio space.
   - Tags: `BodyParts3D 4.0`, `63 Strukturen`, `5 Decks`
2. **02 / DUAL-VIEWPORT (`scene-02`)** - *Raumgefühl durch Orthogonal-Projektion*: Der additive Fresnel-Röntgenshader isoliert das gesuchte Zielteil deckend weiß samt Glow-Shell, flankiert von einer synchronisierten 90-Grad-Zweitperspektive.
   - Focal point: Luminous white target structure inside the translucent ghost shell with 90-degree spatial clarity.
   - Tags: `Fresnel Ghost-Shader`, `90° Zweitperspektive`, `Auto-Ausrichtung`
3. **03 / LEITNER-RECALL (`scene-03`)** - *Vom geführten Tippen zum freien Abruf*: Wechsle nahtlos zwischen FÜHRUNG und ABRUF, trainiere in Runden zu je 8 Begriffen mit adaptiver Leitner-Gewichtung und sanftem Feedback ohne Straf-Rot.
   - Focal point: Close-up of the anatomical core transitioning into the interactive 3D trainer below.
   - Tags: `Modus Führung & Abruf`, `Leitner-Algorithmus`, `Glas-QWERTY`

### World grammar
Studio obsidian black background (`#070a0f`), translucent cool silver-white X-ray Fresnel ghost shell with soft vertical fade, pure ivory-white (`#f3f6fa`) highlighted internal anatomical target structure, slow steady orbital push-in, locked exposure, zero flicker, no cuts, no on-screen text.

### Mobile framing
Center-safe anatomical subject within the middle 50% of the frame, with lighter 720p mobile MP4 encode (`scene-01-mobile.mp4`) and exact first-frame poster (`scene-01-mobile-poster.png`).

### Delivery budget
Desktop clip <= 32 MiB, Mobile clip <= 16 MiB.

## Section plan
1. **Top Instrument Bar (Header)** - Single-line clinical navigation (`<= 72px`) with AETHER mark, direct jump to the 3D Trainer, Deck Atlas, and Methodik.
2. **Scroll-Scrub Journey (`<ScrollScrub />`)** - Full-viewport single-shot radiological journey with 3 semantic chapters over the continuous film.
3. **Interactive 3D Anatomy Trainer Workstation (`#trainer` - Core Application)** - Full-viewport (`h-dvh`) interactive Three.js 3-Zone trainer implementing every specification of the AETHER artifact:
   - **Zone 1 (3D Viewport)**: Custom Fresnel Ghost/X-Ray shader (additive blending, downward vertical fade), opaque white target part + additive Glow-Shell, drag rotation with inertia, automatic spherical camera alignment toward the active target part's centroid, and synchronized 90-degree secondary perspective viewport on the right edge. Plus Deck selector modal/drawer (Cranium 14, Cor 17, Thorax 11, Pulmo 8, Encephalon 13) with CC BY 4.0 BodyParts3D attribution and mode toggle (`FÜHRUNG` / `ABRUF`).
   - **Zone 2 (Micro-Status & Live Word)**: Round progress counter (`1 / 8`), Latin target word with live letter-by-letter luminescence (visible ghost letters in FÜHRUNG; Masked dots in ABRUF with automatic hint reveal after 2 errors), and German helper line (+ English anatomical subtitle & FMA ID inspect toggle).
   - **Zone 3 (Glass-QWERTY + Spacebar)**: Frosted glass QWERTY keyboard + Spacebar, target key outlined in luminous white in FÜHRUNG mode, gentle bone-sand error feedback (never red), physical keyboard synchronization, and end-of-round 8-term evaluation screen (`Rundenauswertung`) with Leitner box progression (`localStorage` key `aether.v1`).
4. **Anatomical Deck Atlas & Leitner Inspector (`#decks` - Bento / Asymmetric Matrix)** - Interactive overview of all 5 BodyParts3D 4.0 decks (63 Latin structures, FMA ontology mappings, live mastery progress read from `aether.v1`, and one-click launch into any deck or custom practice round).
5. **Radiological Pipeline & CC BY 4.0 Attribution Footer (`#pipeline` - Spec Strip & Attribution)** - Technical breakdown of the BodyParts3D 4.0 99%-reduced mesh quantization pipeline (`uint16` local coordinates, fast-simplification budgets) and mandatory CC BY 4.0 attribution ("BodyParts3D, © The Database Center for Life Science").

## Asset plan
- `refs/storyboard-journey.png` - 6-panel continuous move storyboard for the radiological scroll-scrub film.
- `app/public/assets/world/scene-01.mp4` & `scene-01-mobile.mp4` - Encoded scrub-ready H.264 clips.
- `app/public/assets/world/scene-01-poster.png` & `scene-01-mobile-poster.png` - Exact first-frame posters extracted after encoding.
- `app/public/models/{cranium,cor,thorax,pulmo,encephalon}.txt` (Base64 binary meshes, ~0.6-0.9 MB each) + `.bin` + `decks.json` - Real BodyParts3D 4.0 simplified and quantized anatomical 3D models generated by `decks.py` and `build.py`.
- Launch branding (`generate_app_branding` + `finalize_app_branding`) wired into `app/src/app-meta.json`.

## CTA inventory
1. **Nav Primary Action (`TrainerLaunchNavCta`)** - Crisp surgical-steel bordered pill with subtle internal luminance shift and coordinate bracket indicator (`[ TRAINER STARTEN ]`).
2. **Journey Chapter Action (`ScrubEnterWorkstationCta`)** - Frosted radiological glass bar with animated right-arrow vector reticle that scrolls smoothly into the `#trainer` 3D workstation.
3. **Trainer Round Action (`RoundContinueKeyCta`)** - Tactile backlit keycap action inside the round evaluation overlay (`NÄCHSTE RUNDE [ENTER]`) that triggers the next Leitner-weighted 8-term batch.
4. **Deck Atlas Direct Load (`DeckSelectMatrixCta`)** - Minimal top-bordered clinical dossier trigger inside each deck card (`DECK LADEN`) that switches the active 3D model and jumps into Zone 1.
