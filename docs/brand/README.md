# Moody

<p align="center"><img src="moody.png" alt="Moody: a hooded head with a timer on its forehead and glowing lens eyes, rising out of a carved glyph stone" width="320"></p>

Moody is our mascot and our logo: a replay spirit drawn in the style of Moody Blues, the Stand from *JoJo's Bizarre Adventure* Part 5 that replays exactly what happened in a place.

**On this page:** [why Moody Blues](#why-moody-blues) · [the design](#the-design) · [colour and background](#colour-and-background) · [how it got here](#how-it-got-here) · [how Moody works](#how-moody-works) · [design system](#design-system) · [the team crest](#the-team-crest)

## Why Moody Blues

- **It replays the truth.** Moody Blues re-enacts past events "with utmost precision", and its user can pause or fast-forward the replay like a tape. ([JoJo wiki](https://jojowiki.com/Moody_Blues))
- **It wears the time on its face.** A digital timer on its forehead shows the moment it is replaying.
- **Its last act was set in stone.** As its user died, it left the face and fingerprints of the man it was hunting pressed into a piece of stone, which is how the others learned who he was. ([JoJo wiki](https://jojowiki.com/Leone_Abbacchio))
- **A poneglyph is history nobody can rewrite.** In *One Piece*, poneglyphs are stone blocks that keep the true history. Put the two together and you get our line: **history, set in stone.**

## The design

- **The head:** the anime's long hooded head, seen a little from below, in glossy blue-grey vinyl.
- **The timer:** a seven-segment display set into the forehead. It shows the time now. Tap Moody and it rewinds to `00:03:28`, plays a few seconds there, then fast-forwards back to now, under VHS static.
- **The eyes:** two camera lenses that glow in the timer's colour. They follow your pointer around the page, and on a replay the iris tightens and the ring turns with the tape. The speaker grilles of Moody Blues are kept as the other option.
- **The stone:** below a jagged line the hood turns to stone and runs down into a carved block, so head and stone are one piece. The block carries a replay seal, three rows of glyphs and two cracks that glow in the timer's colour. On a replay the seal turns back, the glyphs light up from right to left, and the cracks flare.
- **The glyphs** are our own set of ten, not a real script.
- **No background.** Moody stands straight on the page with a soft shadow under the stone. A rounded tile is kept for app icons.

## Colour and background

![The final Moody without a background on a light and a dark page, then in ten colourways, each with its lockup](moody-colours.jpg)

The same drawing runs through every colourway: only two filters change (see [colourways](#colourways-without-new-drawings)), so there's one drawing to look after.

| Tried | What we saw |
|---|---|
| **No background, light page** | Reads as a character, not an app icon. **Chosen.** |
| No background, dark page | Just as clean, and ready for a dark theme. |
| Slate tile | Calm, but it sits back. |
| Royal violet, electric blue | The grey stone jumps out the most. |
| Deep teal | Matches the timer, so it pops less. |
| Ember, amber | The warmest and loudest; the timer turns gold on ember. |
| Paper | The light tile, for print. |
| Lavender | The Moody Blues colours. |
| Ocean, jade | The body itself takes the colour. |

**Chosen:** no background, stone blue-grey, lens eyes, on a light page.

## How it got here

![The final Moody first, then every version before it, from the first draft on](moody-versions.jpg)

1. **A stone creature.** The first drafts were our own small stone spirits with glyphs carved down the hood.
2. **The real look.** We went to Moody Blues itself, as head and shoulders, and a chibi version beside it.
3. **Anime-accurate.** The head was redrawn from a frame of the anime, measured on a grid, and then re-coloured in six schemes.
4. **Twenty-one kinds of eye**, from speakers and tape reels to blades, slits and a cassette window.
5. **Shoulders, neck and a full body** were tried and dropped. A floating body with hands looked like a cartoon, not the character.
6. **Head and hood only.** It looked unfinished, so we tried three ways to close it: a ghost tail, a closed hood, and a stone.
7. **The stone won**, and grew into one piece: the hood turns to stone and becomes the block it stands on.
8. **Colour and background.** Ten colourways and two pages without a background. The background went, and the lens eyes came back from step 4.

## How Moody works

Moody is one SVG drawing in a 512 × 512 box and a small engine, [`web/src/components/moody/engine.ts`](../../web/src/components/moody/engine.ts). The page renders the drawing on the server as plain SVG, so it shows before any script runs. The engine changes attributes only, from one `requestAnimationFrame` loop.

### The clock

The timer shows the time of day, in seconds since midnight:

$$t = 3600\,h + 60\,m + s + \frac{ms}{1000}$$

It is printed as `HH:MM:SS` from $t \bmod 86400$. Each digit has seven segments, $a$ to $g$. Digit $d$ lights the segments in its set $S(d)$, and the rest stay at 12% opacity so the unlit segments show faintly, like a real LCD.

| $d$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|---|
| $S(d)$ | abcdef | bc | abdeg | abcdg | bcfg | acdfg | acdefg | abc | abcdefg | abcdfg |

Only a digit that changes is rewritten, so at rest the page touches about one element per second.

### A replay, as one number

A tap at time $t_0$ starts a replay that lasts 4.2 s. Everything in it is a function of one number, its progress:

$$p = \frac{\text{now} - \text{tap}}{4200\ \text{ms}}, \qquad p \in [0, 1)$$

| Phase | $p$ | Timer shows |
|---|---|---|
| Rewind | $0 \to 0.38$ | $t = t_0 - \Delta \cdot E(k)$, with $k = p / 0.38$ |
| Playback | $0.38 \to 0.74$ | $t = T + (p - 0.38) \cdot 4.2\,\text{s} \cdot 8$ |
| Fast-forward | $0.74 \to 1$ | $t = t_e + \big((t_{\text{now}} - t_e) \bmod 86400\big) \cdot E(k)$, with $k = \frac{p - 0.74}{0.26}$ |

- **The target** is $T = 208$ s, which is `00:03:28`.
- **The rewind distance** is $\Delta = (t_0 - T) \bmod 86400$. If that is under ten minutes, a whole day is added, so a tap at `00:05:00` still rewinds a long way.
- **Playback** runs the tape at 8×: $0.36 \times 4.2 \times 8 \approx 12$ s of tape, from `00:03:28` to about `00:03:40`. It ends at $t_e$.
- **Easing** is cubic in and out, so the timer starts slowly, races, and settles:

$$E(k) = \begin{cases} 4k^3 & k < \tfrac12 \\ 1 - \tfrac{(2 - 2k)^3}{2} & k \ge \tfrac12 \end{cases}$$

- **One envelope** drives every glow: $\text{on}(p) = \sin(\pi p)$. It is 0 at the start and end of a replay and 1 in the middle.

### VHS static

The whole figure goes through two SVG filters. `feTurbulence` makes noise that is long and thin (base frequency $0.0008 \times 0.06$, so it forms horizontal bands), and `feDisplacementMap` shifts pixels sideways by that noise. The shift scale is the jitter:

| Phase | Jitter (SVG units) |
|---|---|
| Rewind | $10 \cdot \min(1, k / 0.15)$, ramping in over the first 15% |
| Playback | $2.5$, a steady wobble |
| Fast-forward | $8\,(1 - k)$, settling out |

The noise seed changes every 50 ms, so the tape shimmers at 20 patterns a second. The filter is only attached during a replay, so it costs nothing at rest.

### Eyes that follow you

Each lens has a centre on screen $(e, f)$, read from the socket's `getScreenCTM()`. With the pointer at $(x, y)$:

$$\vec d = (x - e,\ y - f)$$

The pupil's target offset points at the pointer, and grows with distance until 160 px, then stays at the rim:

$$\vec o^{\,*} = \hat d \cdot r_{\max} \cdot \min\!\left(1, \frac{|\vec d|}{160}\right), \qquad r_{\max} = 0.24\,r$$

where $r$ is the lens radius (about 23 to 26 SVG units, so the pupil moves at most about 6). Each frame the pupil moves part of the way there:

$$\vec o \leftarrow \vec o + (\vec o^{\,*} - \vec o)\left(1 - e^{-\Delta t / \tau}\right), \qquad \tau = 140\ \text{ms}$$

This is an exponential follow. It gets 63% of the way in 140 ms whatever the frame rate, and it never overshoots. When the pointer leaves the window, $\vec o^{\,*} = 0$ and the eyes drift back to centre.

During a replay:

- **The iris tightens** to $1 - 0.14\,\text{pulse}$, where $\text{pulse} = |\sin(7\pi\,t_s)|$ beats 7 times a second during playback.
- **The ring turns** by $\theta \mathrel{+}= s \cdot \Delta t \cdot (0.2 + 0.8\,\text{on})$ degrees, with $s = -1$ on rewind, $0.22$ on playback and $+1$ on fast-forward. At full speed that is $1°$ per ms, or about three turns a second backwards.

### The stone answers

The 27 glyphs sit in nine columns at $x \in \{0, \tfrac18, \dots, 1\}$. A "read head" at position $h$ lights a column by:

$$L(h, x) = \max\big(0,\ 1 - 4.5\,|x - h|\big)$$

That is a triangle about $\pm 0.22$ wide, so three or four columns glow at once.

| Phase | Read head | Glyph opacity |
|---|---|---|
| Rest | none | $0.78$ |
| Rewind | $h = 1 - k$, moving right to left | $0.25 + 0.75\,L$ |
| Playback | none | $0.82 + 0.18 \sin(7\pi\,t_s)$ |
| Fast-forward | $h = k$, moving left to right | $\max(0.78,\ L)$ |

The seal turns $-540° \cdot E(k)$ on the rewind (one and a half turns back), holds, then turns forward the same amount on the fast-forward. The cracks glow at $0.45 + 0.55\,\text{on}(p)$.

### Colourways without new drawings

Every colourway is the same drawing through two `feColorMatrix` filters: a hue rotation by $\theta$ and a saturation $s$. With $c = \cos\theta$ and $n = \sin\theta$, the hue rotation is:

$$
\begin{pmatrix} R' \\ G' \\ B' \end{pmatrix} =
\begin{pmatrix}
0.213 + 0.787c - 0.213n & 0.715 - 0.715c - 0.715n & 0.072 - 0.072c + 0.928n \\
0.213 - 0.213c + 0.143n & 0.715 + 0.285c + 0.140n & 0.072 - 0.072c - 0.283n \\
0.213 - 0.213c - 0.787n & 0.715 - 0.715c + 0.715n & 0.072 + 0.928c + 0.072n
\end{pmatrix}
\begin{pmatrix} R \\ G \\ B \end{pmatrix}
$$

and saturation $s$ is:

$$
\begin{pmatrix}
0.213 + 0.787s & 0.715 - 0.715s & 0.072 - 0.072s \\
0.213 - 0.213s & 0.715 + 0.285s & 0.072 - 0.072s \\
0.213 - 0.213s & 0.715 - 0.715s & 0.072 + 0.928s
\end{pmatrix}
$$

The weights $0.213, 0.715, 0.072$ are how bright red, green and blue look to the eye, so both filters keep each colour's lightness. The timer, eyes and glyph glow sit in their own group with their own filter, so they can keep teal while the body changes.

| Colourway | $\theta$ | $s$ |
|---|---|---|
| Stone (chosen) | $-48°$ | $0.5$ |
| Lavender | $0°$ | $1.38$ |
| Ocean | $-72°$ | $1.3$ |
| Jade | $-150°$ | $1.15$ |

### Doing little work

- **One loop.** A single `requestAnimationFrame` drives everything, and $\Delta t$ is capped at 64 ms, so a tab coming back from the background doesn't jump.
- **Write only on change.** Every attribute write goes through a small cache that skips a write when the value is the same as last time. At rest that is one clock digit a second, plus the eyes when the pointer moves.
- **The drawing ships as HTML** (about 48 KB of SVG), not JavaScript. The script is only the engine.
- **Reduced motion.** With `prefers-reduced-motion`, the eyes stay still, there is no static, and the timer jumps straight to `00:03:28` and back.

## Design system

The tokens live in [`web/src/app/globals.css`](../../web/src/app/globals.css).

**Page colours**

| Token | Value | Use |
|---|---|---|
| `--bg` | `#eceef3` | Page background |
| `--paper` | `#f6f7fa` | Footer, pills |
| `--ink` | `#1d2230` | Headings, body |
| `--ink-2` | `#444b5c` | Secondary text |
| `--mute` | `#767e8f` | Hints, labels |
| `--line` | `#d6dae3` | Borders |
| `--glow` | `#5fe0d0` | Replay glow, the timer's colour |
| `--glow-hot` | `#eafffb` | The white-hot centre of a glow |

**The drawings**

| Part | Value |
|---|---|
| Line colour | `#1a1026`, a violet-black rather than pure black |
| Line weights (in the 512 box) | Outline 1.9, line 1.6, fine 1.15 |
| Timer glass | `#a8ece4` to `#4fa5aa`, digits `#1d5560` |
| Lens glow | `#8ff5e6` |
| Footer stone | Granite: a height map from `feTurbulence`, lit by `feDiffuseLighting` from the top left (azimuth $235°$, elevation $50°$), with fine speckle on top. Worn bevels instead of outlines, and a sunken panel. Aged: darker weathered granite, rain streaks and grime, pits, broken chips, crusts of lichen, and moss along the top, the foot and the corners and in the cracks. The moss is shapes pushed out of true by low-frequency noise (`feDisplacementMap`, scale 26), then broken into tufts by high-frequency noise with light tips. |
| Footer scene | The stone is the subject; everything around it is quiet. A pale forest far behind in the mist, and up close only what grows on an old stone: moss and ivy on it, bracket fungi on its end, a trail of ants, shrubs and ferns at its foot. Every leaf, blade and twig comes from a seeded number sequence, so the scene is the same on every load. Four stacked layers, so only the two that change on a replay repaint. |
| Footer life | Everything alive runs on one clock, and that clock is the tape. At rest it runs forward: 18 ants walk a two-lane trail from their nest up the wall and along the top to a fallen leaf (carrying a piece home on the return lane), plants bend from their roots in a wind made of two sine waves, moths fly a figure of eight, motes drift. On a tap, time stops for the first 9% of the replay, then runs backwards at up to 10× (the ants walk back the way they came), crawls through the past at 0.45×, and fast-forwards home. Updated at most 30 times a second, and only while on screen. |
| Footer physics | One world: light from the top left, so every shadow falls down and to the right, and shadows sit close under things that lie against the stone. Things on the top face are squashed to 34% because we see it edge-on, and things on the side face are narrowed to 42%. Ivy roots in the soil and climbs, its rootlets gripping the wall and the stone darker and damp along it; bracket fungi grow level out of a crack with a stain of rot around it; berries hang; the spider web is tied only to twigs, fronds and the ground, and sways with them. |
| Time stop | A tap sends a wave out from the tap point that inverts every colour behind it (`backdrop-filter: invert(1) hue-rotate(180deg)` under a growing `clip-path` circle), with a ring on its edge, then rolls back. The sound is made live with the Web Audio API, no recordings: a deep hit and a struck bell as the world stops, a chord sliding down two octaves like a tape slowing, a rising whirr for the rewind, a clock ticking through the past, and a climbing whirr and a soft chime as time runs again. |
| Moody's voice | The header Moody is the narrator, and it doesn't chat: it replays moments that really happened. A line with a date makes the timer on its forehead spin back and hold that day (the top dot of each colon goes, so `HH:MM:SS` reads as `DD.MM.YY`) while a bubble types the line out under it. It says hello once, says a line for each part of the page you scroll into (only if that part has lines, once per visit, never over itself) and plays the next moment when tapped. Only sourced research facts, in a fixed order, nothing random. |
| Footer lettering | Each letter sits on a baseline with an x-height of 56, ascenders to 86 and descenders to 30, scaled by 1.29, with 22 between letters; cut as a groove with a lit lip, then inlaid with the glow |

**Type and words**

- System sans for everything, and system mono for hints and labels.
- The name in the footer stone isn't a font. It's our own lettering, drawn in the style of the glyphs: straight strokes, cut corners and small ticks, readable as "poneglyph".
- Lowercase in the interface ("tap Moody", "read"), sentence case in headings, and no all-caps.
- Very little text: one line under Moody and one short line about what we do.

**Motion**

| Constant | Value |
|---|---|
| Replay length | 4200 ms |
| Phases | Rewind to 0.38, playback to 0.74 |
| Target | `00:03:28`, played at 8× |
| Shortest rewind | 10 minutes |
| Eye follow | $\tau = 140$ ms, reach $0.24\,r$, full reach at 160 px |
| Seal | 540° |
| Glyph read head | width $1/4.5$ |
| Footer stone | The same replay as Moody, from the same engine: tap it and the static, the seal and the read head all run |

Nothing moves on its own. At rest the only motion is the clock and the eyes following you; everything else waits for a tap.

## The team crest

<p align="center"><img src="crest.png" alt="A shield split in four by stitched seams: a glyph stone, a needle and thread, a rewind clock and a cargo ship" width="300"></p>

The Speedwagon Foundation crest is a shield split in four, held together by a stitched seam with a button where the seams cross. Each quarter is one part of the problem:

- **The stone:** the record.
- **The needle and thread:** the garment trade.
- **The rewind clock:** replaying what happened.
- **The cargo ship:** the order that has to sail.

## Credits

Moody Blues is from *JoJo's Bizarre Adventure* by Hirohiko Araki. Poneglyphs are from *One Piece* by Eiichiro Oda. Moody is a fan tribute and isn't affiliated with either.
