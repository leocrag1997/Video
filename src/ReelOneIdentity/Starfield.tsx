import React, { useMemo } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

const STAR_COUNT = 140;

const rand = (seed: number, offset: number) => {
  const x = Math.sin(seed * 9301.13 + offset * 7853.57) * 43758.5453;
  return x - Math.floor(x);
};

type Star = {
  x: number;
  y: number;
  size: number;
  baseOpacity: number;
  phase: number;
  speed: number;
};

export const Starfield: React.FC<{ opacity: number }> = ({ opacity }) => {
  const frame = useCurrentFrame();
  const stars = useMemo<Star[]>(
    () =>
      Array.from({ length: STAR_COUNT }, (_, i) => ({
        x: rand(i, 1),
        y: rand(i, 2),
        size: 1 + rand(i, 3) * 2.2,
        baseOpacity: 0.35 + rand(i, 4) * 0.55,
        phase: rand(i, 5) * Math.PI * 2,
        speed: 0.6 + rand(i, 6) * 1.6,
      })),
    [],
  );

  return (
    <AbsoluteFill style={{ opacity }}>
      {stars.map((s, i) => {
        const twinkle = 0.5 + 0.5 * Math.sin((frame / 30) * s.speed + s.phase);
        const starOpacity = s.baseOpacity * (0.45 + 0.55 * twinkle);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${s.x * 100}%`,
              top: `${s.y * 100}%`,
              width: s.size,
              height: s.size,
              borderRadius: "50%",
              background: "white",
              opacity: starOpacity,
              boxShadow: `0 0 ${s.size * 2.5}px rgba(255,255,255,${starOpacity * 0.9})`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
