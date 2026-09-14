import React from "react";
import { AbsoluteFill, useCurrentFrame, spring, useVideoConfig } from "remotion";

export type Word = { word: string; start: number; end: number };

const GROUP_SIZE = 3; // nombre de mots affichés simultanément

/**
 * Sous-titres style TikTok : groupes de 3 mots, le mot en cours de
 * prononciation est surligné et "pop" avec une animation spring.
 */
export const Subtitles: React.FC<{ words: Word[]; fps: number }> = ({
  words,
  fps,
}) => {
  const frame = useCurrentFrame();
  const { fps: configFps } = useVideoConfig();
  const t = frame / fps;

  // Découpe en groupes de GROUP_SIZE mots
  const groups: Word[][] = [];
  for (let i = 0; i < words.length; i += GROUP_SIZE) {
    groups.push(words.slice(i, i + GROUP_SIZE));
  }

  const activeGroup = groups.find(
    (g) => t >= g[0].start && t <= g[g.length - 1].end + 0.15
  );
  if (!activeGroup) return null;

  return (
    <AbsoluteFill
      style={{ justifyContent: "center", alignItems: "center", paddingTop: 300 }}
    >
      <div
        style={{
          display: "flex",
          gap: 24,
          flexWrap: "wrap",
          justifyContent: "center",
          maxWidth: 950,
        }}
      >
        {activeGroup.map((w, i) => {
          const isActive = t >= w.start && t <= w.end;
          const startFrame = Math.floor(w.start * fps);
          const pop = spring({
            frame: frame - startFrame,
            fps: configFps,
            config: { damping: 12, stiffness: 200 },
          });
          return (
            <span
              key={`${w.start}-${i}`}
              style={{
                fontSize: 78,
                fontWeight: 900,
                textTransform: "uppercase",
                color: isActive ? "#FFD700" : "white",
                transform: isActive ? `scale(${0.9 + pop * 0.2})` : "scale(1)",
                textShadow:
                  "0 0 12px rgba(0,0,0,0.9), 3px 3px 0 rgba(0,0,0,0.85)",
                WebkitTextStroke: "2px black",
              }}
            >
              {w.word}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
