"use client";

import { useEffect } from "react";
import { type MoodyOptions, mountMoody } from "./engine";

export default function MoodyEngine({ targetId, replay, reach, listen }: { targetId: string; replay?: boolean; reach?: number; listen?: boolean }) {
  useEffect(() => {
    const el = document.getElementById(targetId);
    const opts: MoodyOptions = { replay, reach, listen };
    return el ? mountMoody(el, opts) : undefined;
  }, [targetId, replay, reach, listen]);

  return null;
}
