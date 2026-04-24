import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT_FAMILY } from "./font";

export const Caption: React.FC<{
  text: string;
  startFrame: number;
  durationInFrames: number;
  fontSize: number;
  letterSpacing: number;
  fontWeight?: number;
  top?: string | number;
  bottom?: string | number;
  fadeFrames?: number;
}> = ({
  text,
  startFrame,
  durationInFrames,
  fontSize,
  letterSpacing,
  fontWeight = 700,
  top,
  bottom,
  fadeFrames = 15,
}) => {
  const frame = useCurrentFrame();
  const local = frame - startFrame;

  const fadeIn = interpolate(local, [0, fadeFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(
    local,
    [durationInFrames - fadeFrames, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const opacity = Math.min(fadeIn, fadeOut);
  const translateY = interpolate(fadeIn, [0, 1], [20, 0]);

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top,
        bottom,
        textAlign: "center",
        color: "white",
        fontFamily: FONT_FAMILY,
        fontSize,
        fontWeight,
        textTransform: "uppercase",
        letterSpacing,
        textShadow:
          "0 0 20px rgba(180, 220, 255, 0.85), 0 0 48px rgba(100, 150, 255, 0.55), 0 0 96px rgba(60, 100, 220, 0.35)",
        opacity,
        transform: `translateY(${translateY}px)`,
        paddingLeft: 48,
        paddingRight: 48,
      }}
    >
      {text}
    </div>
  );
};
