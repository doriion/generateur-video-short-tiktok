import OpenAI from "openai";
import { createReadStream } from "node:fs";

const openai = new OpenAI();

/**
 * Transcrit le mp3 de la voix off et renvoie les timestamps mot à mot,
 * indispensables pour les sous-titres animés synchronisés.
 *
 * @param {string} audioPath - chemin du mp3
 * @returns {Promise<{duration: number, words: Array<{word: string, start: number, end: number}>}>}
 */
export async function transcribeWords(audioPath) {
  const result = await openai.audio.transcriptions.create({
    file: createReadStream(audioPath),
    model: "whisper-1",
    response_format: "verbose_json",
    timestamp_granularities: ["word"],
    language: "fr",
  });

  return {
    duration: result.duration,
    words: (result.words ?? []).map((w) => ({
      word: w.word,
      start: w.start,
      end: w.end,
    })),
  };
}
