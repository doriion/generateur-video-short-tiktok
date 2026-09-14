import React from "react";
import { Composition } from "remotion";
import {
  FPS,
  ShortVideo,
  shortVideoDefaults,
  ShortVideoProps,
} from "./ShortVideo";

export const Root: React.FC = () => {
  return (
    <Composition
      id="ShortVideo"
      component={ShortVideo}
      width={1080}
      height={1920}
      fps={FPS}
      durationInFrames={Math.ceil(shortVideoDefaults.durationInSeconds * FPS)}
      defaultProps={shortVideoDefaults}
      calculateMetadata={({ props }: { props: ShortVideoProps }) => ({
        durationInFrames: Math.ceil(props.durationInSeconds * FPS),
      })}
    />
  );
};
