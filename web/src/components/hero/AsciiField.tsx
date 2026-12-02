// A faint field of characters behind the headline, denser at the edges and clear in the middle.
// It is plain text built once from two sine waves, so it costs one text node and no script.

const RAMP = "  ..··:-=+*#%01";
const COLS = 170;
const ROWS = 46;

function build() {
  const lines: string[] = [];
  for (let y = 0; y < ROWS; y++) {
    let line = "";
    for (let x = 0; x < COLS; x++) {
      const v =
        Math.sin(x * 0.11 + y * 0.07) * 0.5 +
        Math.sin(x * 0.031 - y * 0.19 + 1.7) * 0.35 +
        Math.sin((x + y) * 0.053) * 0.25;
      const t = (v + 1.1) / 2.2;
      line += RAMP[Math.max(0, Math.min(RAMP.length - 1, Math.floor(t * RAMP.length)))];
    }
    lines.push(line);
  }
  return lines.join("\n");
}

const FIELD = build();

export function AsciiField() {
  return (
    <pre aria-hidden className="ascii-field">
      {FIELD}
    </pre>
  );
}
