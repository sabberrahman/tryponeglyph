"use client";

import { useEffect, useState } from "react";
import { OgCard, type OgLook } from "./OgCard";

export function OgPick() {
  const [look, setLook] = useState<OgLook | null>(null);
  useEffect(() => {
    const v = new URLSearchParams(window.location.search).get("look");
    setLook(v === "paper" || v === "full" ? v : "night");
  }, []);
  return (
    <>
      {/* no dev badge in the picture */}
      <style>{"nextjs-portal{display:none!important}"}</style>
      {look ? <OgCard look={look} /> : null}
    </>
  );
}
