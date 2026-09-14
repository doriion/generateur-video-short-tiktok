import React from "react";
import {
  AbsoluteFill,
  Audio,
  staticFile,
  useCurrentFrame,
  interpolate,
} from "remotion";
import { Subtitles, Word } from "./Subtitles";

export const FPS = 30;

export type ShortVideoProps = {
  title: string;
  audioFile: string; // nom du fichier dans public/
  durationInSeconds: number;
  words: Word[];
};

export const shortVideoDefaults: ShortVideoProps = {
  title: "Titre de démo",
  audioFile: "voiceover.mp3",
  durationInSeconds: 10,
  words: [
    { word: "Ceci", start: 0.2, end: 0.5 },
    { word: "est", start: 0.5, end: 0.7 },
    { word: "une", start: 0.7, end: 0.9 },
    { word: "démo", start: 0.9, end: 1.4 },
  ],
};

/**
 * Fond animé de substitution : dégradé sombre qui dérive lentement.
 * À remplacer plus tard par un <OffthreadVideo> de gameplay ou de stock
 * (Pexels API) — c'est le seul composant à changer.
 */
const AnimatedBackground: React.FC = () => {
  const frame = useCurrentFrame();
  const shift = interpolate(frame, [0, 900], [0, 60], {
    extrapolateRight: "extend",
  });
  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(${160 + shift * 0.2}deg, #0f0c29 0%, #302b63 ${
          40 + Math.sin(frame / 60) * 8
        }%, #24243e 100%)`,
      }}
    />
  );
};

export const ShortVideo: React.FC<ShortVideoProps> = ({
  title,
  audioFile,
  words,
}) => {
  const frame = useCurrentFrame();
  const titleOpacity = interpolate(frame, [0, 15, 75, 95], [0, 1, 1, 0], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ fontFamily: "Arial, Helvetica, sans-serif" }}>
      <AnimatedBackground />
      <Audio src={staticFile(audioFile)} />

      {/* Titre affiché les 3 premières secondes */}
      <AbsoluteFill
        style={{
          justifyContent: "flex-start",
          alignItems: "center",
          paddingTop: 340,
          opacity: titleOpacity,
        }}
      >
        <div
          style={{
            maxWidth: 880,
            textAlign: "center",
            color: "white",
            fontSize: 64,
            fontWeight: 800,
            lineHeight: 1.2,
            textShadow: "0 4px 24px rgba(0,0,0,0.6)",
          }}
        >
          {title}
        </div>
      </AbsoluteFill>

      <Subtitles words={words} fps={FPS} />
    </AbsoluteFill>
  );
};
