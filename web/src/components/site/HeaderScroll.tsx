"use client";

import { useEffect } from "react";

// Marks the page as scrolled once it leaves the top, so the header can fold into a floating pill.
// One passive listener, and the attribute is written only when it changes.
export default function HeaderScroll() {
  useEffect(() => {
    const root = document.documentElement;
    let on = false;
    const check = () => {
      const next = window.scrollY > 12;
      if (next !== on) {
        on = next;
        root.toggleAttribute("data-scrolled", on);
      }
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);
  return null;
}
