import { notFound } from "next/navigation";
import { OgPick } from "./OgPick";

// The link-preview card (1200×630). Only available in `next dev` (or with OG_LAB=1).
// scripts/render-og.mjs screenshots it into src/app/opengraph-image.png + twitter-image.png.
// ?look=night|paper|full picks one of the three looks (read in the browser: the site is a static export).
export default function OgLabPage() {
  if (process.env.NODE_ENV === "production" && process.env.OG_LAB !== "1") notFound();
  return <OgPick />;
}
