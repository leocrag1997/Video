import React from "react";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  useCurrentFrame,
} from "remotion";
import { Caption } from "./Caption";
import "./font";
import { Nebula } from "./Nebula";
import { Orb, ORB_BASE_SIZE } from "./Orb";
import { Ripples } from "./Ripples";
import { Starfield } from "./Starfield";

export const FPS = 30;
export const DURATION_IN_FRAMES = 840;
export const WIDTH = 1080;
export const HEIGHT = 1920;

const SCENE_5_ORB_IN = 540;
const SCENE_5_ORB_OUT = 660;
const FADE_TO_BLACK_START = 660;
const FADE_TO_BLACK_END = 690;

export const ReelOneIdentity: React.FC = () => {
  const frame = useCurrentFrame();

  const orbScale = interpolate(
    frame,
    [0, 60, 90, 510, 540, 660, 690, 840],
    [2.27, 1.89, 0.45, 0.45, 1.1, 1.1, 0.55, 0.55],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const pulse = 1 + 0.035 * Math.sin(frame / 14);
  const orbOpacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const nebulaOpacity = interpolate(
    frame,
    [60, 90, FADE_TO_BLACK_START, FADE_TO_BLACK_END],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const starfieldOpacity = interpolate(
    frame,
    [0, 20, FADE_TO_BLACK_START, FADE_TO_BLACK_END],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const blackOverlayOpacity = interpolate(
    frame,
    [FADE_TO_BLACK_START, FADE_TO_BLACK_END],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {/* Layer 1: deep navy radial gradient background */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 100% 100% at 50% 50%, #131d46 0%, #070a1c 55%, #000 100%)",
        }}
      />

      {/* Layer 2: starfield */}
      <Starfield opacity={starfieldOpacity} />

      {/* Layer 3: nebula */}
      <Nebula opacity={nebulaOpacity} />

      {/* Layer 4: fade-to-black overlay (under orb + text, over background) */}
      <AbsoluteFill
        style={{ backgroundColor: "#000", opacity: blackOverlayOpacity }}
      />

      {/* Layer 5: orb */}
      <Orb scale={orbScale * pulse} opacity={orbOpacity} />

      {/* Layer 6: ripples (scene 5) */}
      <Ripples
        startFrame={SCENE_5_ORB_IN}
        endFrame={SCENE_5_ORB_OUT}
        baseSize={ORB_BASE_SIZE * 1.1}
      />

      {/* Layer 7: captions */}

      {/* Scene 1: "HALF RIGHT" — fades in at 0:01, below the big orb */}
      <Sequence from={30} durationInFrames={60}>
        <Caption
          text="HALF RIGHT"
          startFrame={30}
          durationInFrames={60}
          fontSize={72}
          letterSpacing={10}
          top="78%"
        />
      </Sequence>

      {/* Scene 3 (0:08–0:12): "A READER BEING BUILT" */}
      <Sequence from={240} durationInFrames={120}>
        <Caption
          text="A READER BEING BUILT"
          startFrame={240}
          durationInFrames={120}
          fontSize={96}
          letterSpacing={8}
          top="42%"
        />
      </Sequence>

      {/* Scene 4 (0:13–0:17): "THE SHAPE OF A RUNNER" */}
      <Sequence from={390} durationInFrames={120}>
        <Caption
          text="THE SHAPE OF A RUNNER"
          startFrame={390}
          durationInFrames={120}
          fontSize={88}
          letterSpacing={8}
          top="42%"
        />
      </Sequence>

      {/* Scene 5 (0:18–0:22): "WHO DOES THIS?" below orb */}
      <Sequence from={540} durationInFrames={120}>
        <Caption
          text="WHO DOES THIS?"
          startFrame={540}
          durationInFrames={120}
          fontSize={80}
          letterSpacing={10}
          top="70%"
        />
      </Sequence>

      {/* Scene 6 (0:23–0:28): TALON above, BUILT TO WIN below */}
      <Sequence from={690} durationInFrames={150}>
        <Caption
          text="TALON"
          startFrame={690}
          durationInFrames={150}
          fontSize={200}
          letterSpacing={24}
          fontWeight={700}
          top="30%"
        />
        <Caption
          text="BUILT TO WIN"
          startFrame={705}
          durationInFrames={135}
          fontSize={42}
          letterSpacing={22}
          fontWeight={400}
          top="62%"
        />
      </Sequence>
    </AbsoluteFill>
  );
};
