import React from "react";
import { AbsoluteFill } from "remotion";

export const ORB_BASE_SIZE = 400;

export const Orb: React.FC<{ scale: number; opacity: number }> = ({
  scale,
  opacity,
}) => {
  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        opacity,
      }}
    >
      <div
        style={{
          width: ORB_BASE_SIZE,
          height: ORB_BASE_SIZE,
          borderRadius: "50%",
          transform: `scale(${scale})`,
          background:
            "radial-gradient(circle at 50% 50%, #ffffff 0%, #e6f3ff 12%, #9ccaff 32%, #4d7fd1 58%, #1c3a78 78%, rgba(10, 20, 50, 0) 92%)",
          boxShadow:
            "0 0 120px 40px rgba(140, 195, 255, 0.55), 0 0 260px 90px rgba(70, 120, 220, 0.35), 0 0 520px 180px rgba(30, 60, 160, 0.2)",
        }}
      />
    </AbsoluteFill>
  );
};
