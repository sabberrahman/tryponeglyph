import { Brackets } from "./Brackets";

/** CTA: an ink square with an arrow + label, framed by corner brackets. */
export function BracketCTA({ href, label, className = "" }: { href: string; label: string; className?: string }) {
  return (
    <a href={href} className={`group relative inline-flex items-center p-[5px] text-ink ${className}`}>
      <Brackets size={9} />
      <span className="flex items-center gap-3 rounded-[3px] bg-paper-2 py-1 pl-1 pr-4 transition-colors group-hover:bg-[#e4e3df]">
        <span className="grid size-9 place-items-center rounded-[3px] bg-ink text-white transition-colors group-hover:bg-accent">
          <svg viewBox="0 0 16 16" className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" fill="none">
            <path d="M3 8h9m0 0L8.5 4.5M12 8l-3.5 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span className="whitespace-nowrap text-[15px] font-medium tracking-[-0.01em]">{label}</span>
      </span>
    </a>
  );
}
