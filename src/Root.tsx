import "./index.css";
import { Composition } from "remotion";
import {
  DURATION_IN_FRAMES,
  FPS,
  HEIGHT,
  ReelOneIdentity,
  WIDTH,
} from "./ReelOneIdentity";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ReelOneIdentity"
        component={ReelOneIdentity}
        durationInFrames={DURATION_IN_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
    </>
  );
};
