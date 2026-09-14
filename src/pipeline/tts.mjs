import OpenAI from "openai";
import { writeFile } from "node:fs/promises";

const openai = new OpenAI(); // lit OPENAI_API_KEY automatiquement

/**
 * Génère la voix off en MP3 à partir du script.
 * Pour passer à ElevenLabs plus tard, il suffit de remplacer ce module
 * en gardant la même signature (script -> fichier mp3).
 *
 * @param {string} script - texte à lire
 * @param {string} outPath - chemin du mp3 de sortie
 */
export async function synthesizeVoice(script, outPath) {
  const response = await openai.audio.speech.create({
    model: "tts-1",       // "tts-1-hd" pour une meilleure qualité (~2x le prix)
    voice: "onyx",        // voix grave ; essayer "nova" ou "alloy" selon la niche
    input: script,
    speed: 1.05,          // légèrement accéléré, standard sur TikTok
  });

  const buffer = Buffer.from(await response.arrayBuffer());
  await writeFile(outPath, buffer);
  return outPath;
}
