import MoodyHead from "@/components/moody/MoodyHead";
import MoodySpeech from "@/components/moody/MoodySpeech";
import HeaderScroll from "./HeaderScroll";
import { LINKS } from "./links";

// the page's parts, numbered in the order they come
const NAV = [
  { label: "Problem", href: "#problem" },
  { label: "How it works", href: "#how" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export default function Header() {
  return (
    <header className="top">
      <HeaderScroll />
      <div className="top-in">
        <div className="brand">
          <MoodyHead height={44} />
          <a className="brand-name" href="/" aria-label="poneglyph, home">
            poneglyph
          </a>
          <MoodySpeech headId="moody-head" />
        </div>
        <nav className="nav" aria-label="Sections">
          {NAV.map((n, i) => (
            <a key={n.href} href={n.href}>
              {n.label}
              <sup>0{i + 1}</sup>
            </a>
          ))}
        </nav>
        <div className="top-cta">
          <a className="top-link" href={LINKS.research}>
            Research
          </a>
          <a className="pill" href={LINKS.repo}>
            <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
              <path
                fill="currentColor"
                d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38v-1.33c-2.23.48-2.7-1.07-2.7-1.07-.36-.92-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.23.83 1.23.83.72 1.22 1.88.87 2.34.66.07-.52.28-.87.5-1.07-1.78-.2-3.65-.89-3.65-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.66 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 8 0Z"
              />
            </svg>
            GitHub
          </a>
        </div>
      </div>
    </header>
  );
}
