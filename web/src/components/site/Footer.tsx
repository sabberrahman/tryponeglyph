import { LINKS } from "./links";
import StoneWordmark from "./StoneWordmark";
import TeamRow from "./TeamRow";

const COLUMNS = [
  {
    title: "read",
    links: [
      { label: "the problem", href: LINKS.problem },
      { label: "research", href: LINKS.research },
      { label: "glossary", href: LINKS.glossary },
      { label: "every source", href: LINKS.sources },
    ],
  },
  {
    title: "more",
    links: [
      { label: "sdg 9.3", href: LINKS.sdg },
      { label: "meet Moody", href: LINKS.moody },
      { label: "github", href: LINKS.repo },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="foot" data-moody-section="footer">
      <div className="foot-grid">
        <div className="team">
          <img src="/crest.png" alt="The Speedwagon Foundation crest" width={92} height={104} />
          <div className="team-id">
            <p className="team-name">Speedwagon Foundation</p>
            <TeamRow />
          </div>
        </div>

        {COLUMNS.map((col) => (
          <nav key={col.title} className="foot-col" aria-label={col.title}>
            <h2>{col.title}</h2>
            <ul>
              {col.links.map((l) => (
                <li key={l.label}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="foot-col">
          <h2>poneglyph</h2>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-bare.png" alt="" width={56} height={56} className="foot-logo" />
          <p className="foot-tag">History, set in stone.</p>
          <a className="to-top" href="#">
            back to top
          </a>
        </div>
      </div>

      <StoneWordmark />
    </footer>
  );
}
