import { notFound } from "next/navigation";
import GlassLab from "./GlassLab";

// Only available in `next dev` (or with GLASS_LAB=1). Used by scripts/render-glass.mjs.
export default function GlassLabPage() {
  if (process.env.NODE_ENV === "production" && process.env.GLASS_LAB !== "1") notFound();
  return <GlassLab />;
}
