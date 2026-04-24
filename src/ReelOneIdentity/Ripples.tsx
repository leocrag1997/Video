import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

const RIPPLE_SPAWN_INTERVAL = 24;
const RIPPLE_LIFE = 90;

export const Ripples: React.FC<{
  startFrame: number;
  endFrame: number;
  baseSize: number;
}> = ({ startFrame, endFrame, baseSize }) => {
  const frame = useCurrentFrame();
  if (frame < startFrame || frame > endFrame + RIPPLE_LIFE) {
    return null;
  }

  const ripples: { age: number; index: number }[] = [];
  for (
    let t = startFrame;
    t <= Math.min(frame, endFrame);
    t += RIPPLE_SPAWN_INTERVAL
  ) {
    const age = frame - t;
    if (age >= 0 && age < RIPPLE_LIFE) {
      ripples.push({ age, index: t });
    }
  }

  return (
    <AbsoluteFill
      style={{ justifyContent: "center", alignItems: "center" }}
    >
      {ripples.map((r) => {
        const progress = r.age / RIPPLE_LIFE;
        const scale = interpolate(progress, [0, 1], [0.4, 3.6]);
        const opacity = interpolate(progress, [0, 0.25, 1], [0, 0.75, 0]);
        const thickness = interpolate(progress, [0, 1], [3, 1]);
        return (
          <div
            key={r.index}
            style={{
              position: "absolute",
              width: baseSize,
              height: baseSize,
              borderRadius: "50%",
              border: `${thickness}px solid rgba(180, 220, 255, 1)`,
              opacity,
              transform: `scale(${scale})`,
              boxShadow: "0 0 60px 12px rgba(130, 190, 255, 0.35)",
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
