import { DISTRICTS, DIVISIONS, LAND, PLACES } from "@/content/hero-map";
import { BELT_PINS, NEAR, SCREEN, type Status } from "@/content/hero";

// The buyer's screen: your 40 factories on the map, a gas shock in
// Gazipur, and which of the factories near it are running. All server-rendered; the only motion is
// CSS, which plays the one moment the page is about: a factory that hadn't answered checks in, and
// "32 of your 40" becomes "33".

const VIEW = { x: -10, y: 190, w: 640, h: 540 }; // the Dhaka belts; Chattogram sits off the map, bottom right
const GOLDEN = Math.PI * (3 - Math.sqrt(5));

type Pin = { x: number; y: number; status: Status; flips?: boolean };

function pins(): Pin[] {
  const out: Pin[] = [];
  for (const belt of BELT_PINS) {
    const [cx, cy] = PLACES[belt.key];
    for (let i = 0; i < belt.n; i++) {
      const r = belt.r * Math.sqrt((i + 0.5) / belt.n);
      const a = i * GOLDEN + 0.6;
      const near = belt.key === "gazipur" && i < NEAR.length ? NEAR[i] : null;
      out.push({
        x: Math.round(cx + r * Math.cos(a)),
        y: Math.round(cy + r * Math.sin(a)),
        status: near ? near.status : "run",
        flips: near?.flips,
      });
    }
  }
  return out;
}

const PINS = pins();
const DIV_KEYS = Object.keys(DIVISIONS);

function Chip({ status }: { status: Status }) {
  return (
    <span className={`chip chip-${status}`}>
      <i />
      {SCREEN.labels[status]}
    </span>
  );
}

export default function SituationRoom() {
  const [gx, gy] = PLACES.gazipur;

  return (
    <div className="sr-wrap">
      <div className="sr" role="img" aria-label="Sample screen: a buyer's 40 factories on a map of Bangladesh. A gas shock hits Gazipur; 33 of the 40 are running, 5 near the shock are exposed with a plan ready, and 2 haven't answered.">
        <div className="sr-bar" aria-hidden="true">
          <span className="sr-dots">
            <i />
            <i />
            <i />
          </span>
          <b>{SCREEN.title}</b>
          <span className="sr-when">{SCREEN.when}</span>
          <span className="sr-replay">
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M7.5 4 2 8l5.5 4V4Zm7 0L9 8l5.5 4V4Z" fill="currentColor" />
            </svg>
            {SCREEN.replay}
          </span>
          <span className="sr-sample">{SCREEN.sample}</span>
        </div>

        <div className="sr-kpi" aria-hidden="true">
          <p className="sr-count">
            <span className="flip">
              <b className="was">32</b>
              <b className="now">33</b>
            </span>{" "}
            of your 40 running
          </p>
          <span className="chip chip-exp">
            <i />5 exposed · plan ready
          </span>
          <span className="chip chip-none">
            <i />
            <span className="flip">
              <span className="was">3</span>
              <span className="now">2</span>
            </span>{" "}
            no response
          </span>
        </div>

        <div className="sr-body" aria-hidden="true">
          <div className="sr-map">
            <svg viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`} preserveAspectRatio="xMidYMid slice">
              <defs>
                <radialGradient id="sr-shock">
                  <stop offset="0" stopColor="#ff6a2b" stopOpacity="0.42" />
                  <stop offset="1" stopColor="#ff6a2b" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect x={VIEW.x} y={VIEW.y} width={VIEW.w} height={VIEW.h} className="m-sea" />
              <path d={LAND} className="m-land" />
              {DIV_KEYS.map((k, i) => (
                <path key={k} d={DIVISIONS[k]} className={`m-div m-div-${i % 4}`} />
              ))}
              <path d={DISTRICTS} className="m-dist" />

              <circle cx={gx} cy={gy} r="120" fill="url(#sr-shock)" />
              <circle cx={gx} cy={gy} r="78" className="m-ring" />

              {PINS.map((p, i) => (
                <g key={i} className={`pin pin-${p.status}${p.flips ? " pin-flips" : ""}`} transform={`translate(${p.x} ${p.y})`}>
                  {p.flips ? <circle r="11" className="pin-ping" /> : null}
                  <circle r="8.5" />
                </g>
              ))}

              {BELT_PINS.filter((b) => b.key !== "chattogram").map((b) => {
                const [x, y] = PLACES[b.key];
                const right = b.key === "narayanganj" || b.key === "dhaka";
                return (
                  <text
                    key={b.key}
                    x={right ? x + b.r + 16 : x - b.r - 16}
                    y={y + 9}
                    textAnchor={right ? "start" : "end"}
                    className="m-label"
                  >
                    {b.label}
                  </text>
                );
              })}
            </svg>
            <span className="sr-off">
              Chattogram · 5 running
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M4 4l8 8M12 5.5V12H5.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </span>
            <span className="sr-credit">geoBoundaries · Natural Earth</span>
          </div>

          <div className="sr-list">
            <div className="sr-alert">
              <span className="sr-alert-dot" />
              <b>{SCREEN.alert}</b>
              <span>· {SCREEN.where}</span>
              <em>{SCREEN.nearby}</em>
            </div>
            <ul>
              {NEAR.map((f) => (
                <li key={f.code} className={f.flips ? "row-flips" : ""}>
                  <span className="sr-code">{f.code}</span>
                  <span className="sr-type">{f.type}</span>
                  {f.flips ? (
                    <span className="flip flip-chip">
                      <span className="was">
                        <Chip status="none" />
                      </span>
                      <span className="now">
                        <Chip status="run" />
                      </span>
                    </span>
                  ) : (
                    <Chip status={f.status} />
                  )}
                  {f.flips ? (
                    <span className="sr-time flip">
                      <span className="was">—</span>
                      <span className="now">{SCREEN.checkin.time}</span>
                    </span>
                  ) : (
                    <span className="sr-time">{f.time}</span>
                  )}
                </li>
              ))}
            </ul>
            <p className="sr-rest">{SCREEN.rest}</p>
          </div>
        </div>
      </div>

      <div className="checkin" aria-hidden="true">
        <div className="checkin-top">
          <span className="checkin-icon">
            <svg viewBox="0 0 20 20">
              <path d="M2 17V9l4 2.5V9l4 2.5V9l4 2.5V4h3v13H2Z" fill="currentColor" />
            </svg>
          </span>
          <b>{SCREEN.checkin.code}</b>
          <span>{SCREEN.checkin.what}</span>
          <time>{SCREEN.checkin.time}</time>
        </div>
        <p className="checkin-bn" lang="bn">
          {SCREEN.checkin.bangla}
        </p>
        <p className="checkin-en">{SCREEN.checkin.english}</p>
        <Chip status="run" />
      </div>
    </div>
  );
}
