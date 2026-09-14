import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";
import path from "node:path";

/**
 * Rend la vidéo finale en MP4 1080x1920.
 * En production SaaS, cette fonction sera remplacée par un appel
 * à Remotion Lambda (même API, rendu sur AWS).
 *
 * @param {object} inputProps - { title, words, audioFile, durationInSeconds }
 * @param {string} outPath - chemin du mp4 de sortie
 */
export async function renderVideo(inputProps, outPath) {
  console.log("  Bundling du projet Remotion...");
  const bundleLocation = await bundle({
    entryPoint: path.resolve("src/remotion/index.ts"),
    publicDir: path.resolve("public"),
  });

  const composition = await selectComposition({
    serveUrl: bundleLocation,
    id: "ShortVideo",
    inputProps,
  });

  console.log(`  Rendu de ${composition.durationInFrames} frames...`);
  await renderMedia({
    composition,
    serveUrl: bundleLocation,
    codec: "h264",
    outputLocation: outPath,
    inputProps,
    onProgress: ({ progress }) => {
      process.stdout.write(`\r  Progression : ${Math.round(progress * 100)}%`);
    },
  });
  process.stdout.write("\n");
  return outPath;
}
