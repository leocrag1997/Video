import { loadFont } from "@remotion/google-fonts/SpaceMono";

const { fontFamily } = loadFont("normal", { weights: ["400", "700"] });

export const FONT_FAMILY = fontFamily;
