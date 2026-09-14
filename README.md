# Faceless Pipeline — Phase 1 (MVP local)

Pipeline en ligne de commande qui génère une vidéo courte complète (TikTok / Shorts / Reels) à partir d'un simple sujet :

**Sujet → Script (Claude) → Voix off (TTS) → Sous-titres mot à mot (Whisper) → MP4 1080×1920 (Remotion)**

## Démarrage

```bash
npm install
cp .env.example .env   # puis renseigner les deux clés API
npm run generate -- "3 faits insolites sur l'espace"
```

La vidéo est écrite dans `out/`. Le premier rendu télécharge un Chrome headless (utilisé par Remotion), c'est normal.

## Prévisualiser et modifier le template

```bash
npm run studio
```

Remotion Studio ouvre le template dans le navigateur avec rechargement à chaud. Le template est du React pur :

- `src/remotion/ShortVideo.tsx` — structure de la vidéo (fond, titre, audio)
- `src/remotion/Subtitles.tsx` — style des sous-titres (couleur, taille, animation)

## Structure

```
generate.mjs                    CLI : orchestre les 4 étapes
src/pipeline/generate-script.mjs  API Claude → {title, script}
src/pipeline/tts.mjs              OpenAI TTS → public/voiceover.mp3
src/pipeline/transcribe.mjs       Whisper → timestamps mot à mot
src/pipeline/render.mjs           Remotion → out/*.mp4
src/remotion/                     Template vidéo (React)
```

## Prochaines étapes (vers le SaaS)

1. **Fond vidéo** : remplacer `AnimatedBackground` par un `<OffthreadVideo>` alimenté par l'API Pexels (clips libres de droits) ou du gameplay que tu possèdes.
2. **Voix premium** : remplacer `tts.mjs` par ElevenLabs (même signature de fonction, voix françaises bien meilleures).
3. **Web** : transformer `generate.mjs` en job BullMQ déclenché par une route Next.js.
4. **Échelle** : remplacer `render.mjs` par Remotion Lambda (même logique, rendu sur AWS).

## Coût approximatif par vidéo (~50 s)

- Script (Claude Sonnet) : moins de 0,01 €
- TTS OpenAI (`tts-1`) : ~0,01 € (ElevenLabs : 0,10–0,30 €)
- Whisper : moins de 0,01 €
- Rendu local : gratuit (Lambda : quelques centimes)

Vérifie les tarifs à jour sur les consoles respectives — c'est LA variable de marge du futur SaaS.
