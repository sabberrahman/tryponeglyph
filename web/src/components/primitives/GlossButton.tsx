import type { ReactNode } from "react";

/** the page's buttons: ink (primary), white (secondary), orange (one action per card). */
export function GlossButton({
  href,
  children,
  variant = "green",
  icon,
}: {
  href: string;
  children: ReactNode;
  variant?: "green" | "cotton" | "accent";
  icon?: ReactNode;
}) {
  return (
    <a href={href} className={`gloss gloss-${variant}`}>
      {icon}
      <span>{children}</span>
    </a>
  );
}
