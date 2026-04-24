import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

export const Nebula: React.FC<{ opacity: number }> = ({ opacity }) => {
  const frame = useCurrentFrame();
  const d1x = 30 + 10 * Math.sin(frame / 120);
  const d1y = 40 + 10 * Math.cos(frame / 150);
  const d2x = 70 + 12 * Math.cos(frame / 180);
  const d2y = 60 + 12 * Math.sin(frame / 200);
  const d3x = 50 + 15 * Math.sin(frame / 90 + 1);
  const d3y = 30 + 15 * Math.cos(frame / 110 + 2);
  const d4x = 20 + 8 * Math.cos(frame / 220 + 3);
  const d4y = 80 + 8 * Math.sin(frame / 260 + 4);

  return (
    <AbsoluteFill
      style={{
        opacity,
        background: `
          radial-gradient(ellipse 60% 45% at ${d1x}% ${d1y}%, rgba(92, 42, 176, 0.55), transparent 65%),
          radial-gradient(ellipse 70% 50% at ${d2x}% ${d2y}%, rgba(34, 68, 186, 0.6), transparent 65%),
          radial-gradient(ellipse 55% 40% at ${d3x}% ${d3y}%, rgba(156, 58, 190, 0.4), transparent 60%),
          radial-gradient(ellipse 50% 40% at ${d4x}% ${d4y}%, rgba(18, 30, 90, 0.55), transparent 65%)
        `,
        filter: "blur(36px)",
        mixBlendMode: "screen",
      }}
    />
  );
};
