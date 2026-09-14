import "dotenv/config";
import path from "node:path";
import { mkdir } from "node:fs/promises";
import { generateScript } from "./src/pipeline/generate-script.mjs";
import { synthesizeVoice } from "./src/pipeline/tts.mjs";
import { transcribeWords } from "./src/pipeline/transcribe.mjs";
import { renderVideo } from "./src/pipeline/render.mjs";

const topic = process.argv.slice(2).join(" ");
if (!topic) {
  console.error('Usage : npm run generate -- "3 faits insolites sur l\'espace"');
  process.exit(1);
}

const run = async () => {
  const started = Date.now();
  await mkdir("out", { recursive: true });

  console.log(`\n[1/4] Génération du script — sujet : "${topic}"`);
  const { title, script } = await generateScript(topic);
  console.log(`  Titre : ${title}`);
  console.log(`  Script : ${script.split(" ").length} mots`);

  console.log("\n[2/4] Synthèse de la voix off (TTS)...");
  const audioPath = path.resolve("public/voiceover.mp3");
  await synthesizeVoice(script, audioPath);

  console.log("\n[3/4] Transcription Whisper (timestamps mot à mot)...");
  const { duration, words } = await transcribeWords(audioPath);
  console.log(`  Durée audio : ${duration.toFixed(1)}s — ${words.length} mots synchronisés`);

  console.log("\n[4/4] Rendu vidéo Remotion (1080x1920)...");
  const outPath = path.resolve(
    `out/${title.toLowerCase().replace(/[^a-z0-9à-ÿ]+/gi, "-").slice(0, 60)}.mp4`
  );
  await renderVideo(
    { title, audioFile: "voiceover.mp3", durationInSeconds: duration, words },
    outPath
  );

  const elapsed = ((Date.now() - started) / 1000).toFixed(0);
  console.log(`\nVidéo générée en ${elapsed}s : ${outPath}\n`);
};

run().catch((err) => {
  console.error("\nErreur dans le pipeline :", err.message);
  process.exit(1);
});
