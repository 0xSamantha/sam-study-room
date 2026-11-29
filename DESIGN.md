# The Reading Room
A quiet digital reading desk, with no audio, video, or ornamental activity.
Typography: Georgia for literary headings and the large tabular timer; system sans for controls and small labels. Palette: ivory paper #f5f2e9, ink #293e34, muted forest #536d58, pale sage #e4e9dd, warm gray #817f73. Layout: a narrow library masthead, generous central timer card, initials on bookplate-like member tiles, and a compact optional correspondence panel. Mobile stacks into one column with generous touch targets. Imagery: CSS linework and a small open-book mark; no stock photos. Motion: subtle state transitions only, honoring reduced motion. Diagnostics and usage belong in an owner-only drawer. Timer and presence are deliberate interaction feedback.

## Trader Samz’ Study Room — table and schedule
Preserve the warm paper, ink, green accent and Georgia typography. Replace bookplate tiles with a literal round wooden reading table, subtle concentric grain and twelve numbered seats on its circumference. Occupied seats glow as steady LED dots, with readable names and owner labels so color is never the only signal. The owner LED is fixed pink (#ff5ca8); guests choose from blue, green, amber, violet, cyan and orange. Seats are buttons with clear selected/focus states; no flashing or pulsing. At phone widths keep the circle intact with compact labels and a text seat list for clarity. The schedule is a paper card beside the shared clock, showing dated sessions in each viewer’s local time with an explicit timezone. Owner-only scheduling uses labeled date/time inputs and a publish/remove workflow. No photography or generated assets; CSS/SVG supports crisp, accessible rendering without adding network overhead. Respect reduced motion and avoid continuous animation.

## Optional video queue and adjustable clock
Remove the decorative table and fixed-duration footer captions. Keep focus/break labels tied to actual owner-configured durations. Use a compact, owner-only duration form with a clear notice that saving resets and pauses the active clock. Add a full-width paper video card below the table: shared ordered queue, labeled YouTube URL/title inputs, and a responsive embedded player that loads only on an explicit Watch action. Playback is personal, never autoplayed or forcibly synchronized; the room still never requests camera or microphone permissions. Preserve the existing typography, palette, LED seating and reduced-motion behavior.

## GitHub Pages delivery
Keep the same visual identity and layout. Static asset links and invites must work beneath `/sam-study-room/`. A tiny preflight can show a script-free paused page before opening a live room. Private owner controls use the Supabase server; no backend credentials or deployment mechanics appear in the main room experience.

## Trader Samz desktop theme

Give the study room the retro desktop style of the Trader Samz website. Use VT323 throughout, a teal desktop, silver panels, navy title strips, black text, and raised buttons with recessed fields. Keep the shared clock prominent beside the schedule and stack the panels on narrow screens. Retain the wooden table, the colored seat LEDs, and the existing book mark for imagery. Use static bevels and subtle control-state changes, honoring reduced motion. The paused page uses the same desktop palette and typography.

*Superseded in colour by “The console theme” below; the structure described here still governs.*

## The console theme

The room is still a desktop, but the screen is now a phosphor console. Keep the
Trader Samz structure exactly — masthead title strip, raised panels, recessed
fields, VT323, twelve LED seats around one shared table, one quiet action per
panel — and move the palette onto near-black glass: desktop #05080a, panel
#0a1713, recessed #030b08, phosphor #8cffae, dim #6ba585, signal green #2fe07a,
amber #ffb454, instrument magenta #ff2d92, radar cyan #5ce1e6. Title strips become
deep console green-black with a magenta hairline; bevels become thin green-on-black
insets instead of silver-on-grey.

Two static overlays carry the CRT read: 1px scanlines at low opacity, and a magenta
instrument frame inset from the viewport. Both are pointer-transparent and nothing
in the theme animates. The shared table reads as a radar platter — concentric range
rings, one frozen sweep wedge, a soft green bloom — so the twelve numbered seats
still read as people around a circle rather than as a chart. Occupied LEDs keep
their chosen colour and glow; empty seats are dashed dim rings, and the chosen seat
takes a cyan focus ring. Colour is never the only signal: names, the owner label and
the text roster all remain.

Amber is reserved for eyebrows and secondary labels, cyan for focus outlines, so
focus stays findable on a dark field. Body text is phosphor on near-black, well above
7:1. The only movement in the theme is the ambient wall described below, which is
opt-out through reduced motion. Never request
microphone or camera permission; usage diagnostics stay owner-only, and quota or room
changes stay serialized server-side.

### The window

The room carries Sam's own ASCII artworks. Two rules matter:

**The mark.** `devault-ascii-dither-u-yxkfcwjs.jpg` is the main icon (the styling
note says so). It ships as `assets/icon-64.png` and `assets/icon-180.png`, and the
same mark replaces the old `▤` glyph in the masthead at 26px with
`image-rendering: pixelated` so the dither stays crisp.

**The wall.** The devault clips are the window in the room: a single dithered
subject on pure black, drifting. They sit in a fixed `.ambient` layer at `z-index:
-1`, masked by a soft radial so glyphs never reach the text columns, 62% opacity,
`pointer-events: none`, and behind the scanline and frame overlays. Landscape
screens get the goldfish tiles, portrait screens the lilac bloom; both are
composited with `screen` over Sam's console-room wall, so their pure black drops
out and only the dithered subject glows on the room. Panels are 88% glass and
`.members-section` stays transparent, so the wall reads in the open field and
around the table without touching a single contrast ratio. Recessed fields, title
strips and the masthead stay opaque so no input text ever sits on artwork.

`ambient.js` owns the behaviour, and it is deliberately conservative:

- reduced motion or `navigator.connection.saveData` → no `<video>` is created at
  all; the poster frame in CSS carries the room, so the wall is never blank;
- the clip pauses in a hidden tab and resumes on return;
- the aspect-ratio clip swap is a source change on one element, never two downloads;
- the video is muted, looping, `playsinline`, `aria-hidden`, no controls, not
  focusable — it can never steal a seat click.

The paused page stays script-free: it gets the poster through `paused.css` only.
Print hides the wall, the scanlines and the frame.

Assets live in `public/assets/` and are copied to `docs/assets/` by
`scripts/build.mjs`. That copy is explicit — the build uses a filename allowlist,
so **a new asset must be added there and to `scripts/smoke.mjs`** or it will 404 in
production. `.inspo` is a symlink into `~/Downloads` and is gitignored: nothing may
be referenced from it directly, which is why the clips were re-encoded
(1280px landscape / 720px portrait, 15fps, CRF 32, no audio) into `public/assets/`
instead of linking the 3–7MB originals.

## The compact frame

The room is the point, so the chrome above it is a strip, not a card. The masthead
is 60px, the intro is one line, and joining is a single row — eyebrow, name field,
button — about 48px tall, roughly half the old padded entry block. Everything
below it keeps its structure and order; only the space in front of the room
shrinks. On phones the eyebrow drops entirely and the field and button stay on one
line, so the wall starts near the top of the screen and the join button can no
longer overflow the viewport.

Sam's console-room artwork (`console-wall.jpg`, the first image in the styling
note) is the wall the whole room sits in. It is drawn behind the devault still and
clip, which are composited with `screen`, so their pure black drops out and only
the dithered subject glows on the room. A 45% near-black veil and the radial mask
keep the wall below the copy: it fades before the text columns and never carries a
contrast ratio on its own. Panels are 88% glass rather than solid, so the room
reads around the clock, the table and the cards while body text stays above 7:1.

`console-wall.jpg` is kept at the note's original 474×627, so it is deliberately
soft when it fills a desktop: it reads as depth behind the scanlines, not as a
photograph that competes with the clock. It ships through the same explicit build
path as the clips and `scripts/smoke.mjs` asserts it, so it cannot 404 in
production.


