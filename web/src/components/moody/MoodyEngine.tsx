"use client";

import { useEffect } from "react";
import { mountMoody } from "./engine";

export default function MoodyEngine({ targetId }: { targetId: string }) {
  useEffect(() => {
    const el = document.getElementById(targetId);
    return el ? mountMoody(el) : undefined;
  }, [targetId]);

  return null;
}
