// The four of us: black-and-white portraits, like stills from the film, with our names under them.
// Point at one and the viewfinder corners close in on it.

const TEAM = [
  { first: "Sabbir", last: "Rahman", photo: "/team/1.jpg" },
  { first: "Kaniz", last: "Fatema", photo: "/team/2.jpg" },
  { first: "Mugdha", last: "Farheen", photo: "/team/3.jpg" },
  { first: "Sreeja", last: "Ghosh", photo: "/team/4.jpg" },
];

export default function TeamRow() {
  return (
    <ul className="team-row" aria-label="the team">
      {TEAM.map((m) => (
        <li key={m.first} className="mate">
          <span className="mate-photo">
            <img src={m.photo} alt={`${m.first} ${m.last}`} width={120} height={136} loading="lazy" decoding="async" />
          </span>
          <span className="mate-name">
            <b>{m.first}</b>
            <span>{m.last}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
