import fs from "node:fs";
import path from "node:path";
import { ValimaExperience } from "@/components/ValimaExperience";

export default function HomePage() {
  const publicDir = path.join(process.cwd(), "public");
  const hasChandelierPng = fs.existsSync(
    path.join(publicDir, "decor", "chandelier.png")
  );
  const hasCandlesFoliagePng = fs.existsSync(
    path.join(publicDir, "decor", "candles-foliage.png")
  );
  const hasMusic = fs.existsSync(path.join(publicDir, "music.mp3"));

  return (
    <ValimaExperience
      hasChandelierPng={hasChandelierPng}
      hasCandlesFoliagePng={hasCandlesFoliagePng}
      hasMusic={hasMusic}
    />
  );
}
