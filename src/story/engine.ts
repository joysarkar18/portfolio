// Pure maths for the scroll-driven phone. Page scroll progress goes in;
// which screen is showing, how far it has scrolled, how far its exit
// transition has run and where the thumb is come out. Nothing here touches
// the DOM, so it can be called every animation frame.

export type Exit = 'unlock' | 'open' | 'switch' | 'end';
export type Pt = { x: number; y: number };

export interface Timing {
  /** Length of the chapter in viewport heights × 100. */
  vh: number;
  /** Number of thumb swipes used to scroll the screen's content. */
  swipes: number;
  /** How the screen hands over to the next one. */
  exit: Exit;
}

export interface Frame {
  index: number;
  /** Content scroll of the current screen, 0–1. */
  scroll: number;
  /** Progress of the hand-over to the next screen, 0–1. */
  trans: number;
  exit: Exit;
  /** Thumb tip in screen-normalised coordinates. */
  thumb: Pt;
  /** 0 = hovering, 1 = touching the glass. */
  press: number;
}

const EXIT_VH: Record<Exit, number> = { unlock: 75, open: 85, switch: 60, end: 0 };
const LEAD_VH = 8;
const TAIL_VH = 18;

// Thumb targets are chosen inside the reach of a right thumb whose base sits
// just off the phone's lower-right edge: it rests along the right side,
// swipes in a natural arc and cannot reach the bottom-left corner.
export const REST: Pt = { x: 0.88, y: 0.42 };
const SWIPE_FROM: Pt = { x: 0.44, y: 0.74 };
const SWIPE_TO: Pt = { x: 0.62, y: 0.4 };

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerpPt = (a: Pt, b: Pt, t: number): Pt => ({ x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t) });
export const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

export function buildTimeline(chapters: Timing[]) {
  const total = chapters.reduce((s, c) => s + c.vh, 0);
  let acc = 0;
  const starts = chapters.map((c) => {
    const s = acc;
    acc += c.vh;
    return s;
  });
  return { total, starts };
}

export type Timeline = ReturnType<typeof buildTimeline>;

/** Scroll progress (0–1) at which a chapter sits idle, for nav jumps. */
export function chapterAnchor(tl: Timeline, i: number) {
  return (tl.starts[i] + LEAD_VH * 0.5) / tl.total;
}

type Pose = { pos: Pt; press: number; trans: number };

function swipeCycle(c: number): Pose & { gain: number } {
  if (c < 0.12) {
    const a = ease(c / 0.12);
    return { pos: lerpPt(REST, SWIPE_FROM, a), press: a, trans: 0, gain: 0 };
  }
  if (c < 0.72) {
    const v = ease((c - 0.12) / 0.6);
    return { pos: lerpPt(SWIPE_FROM, SWIPE_TO, v), press: 1, trans: 0, gain: 0.85 * v };
  }
  // Lift off and travel back while the content coasts (fling).
  const w = (c - 0.72) / 0.28;
  const p = lerpPt(SWIPE_TO, REST, ease(w));
  p.x += 0.05 * Math.sin(Math.PI * w);
  return { pos: p, press: 1 - clamp01(w / 0.22), trans: 0, gain: 0.85 + 0.15 * easeOut(w) };
}

function exitPose(exit: Exit, e: number, tap: Pt): Pose {
  if (exit === 'unlock') {
    const A = { x: 0.46, y: 0.8 };
    const B = { x: 0.6, y: 0.38 };
    if (e < 0.18) {
      const a = ease(e / 0.18);
      return { pos: lerpPt(REST, A, a), press: a, trans: 0 };
    }
    if (e < 0.8) {
      const v = ease((e - 0.18) / 0.62);
      return { pos: lerpPt(A, B, v), press: 1, trans: v };
    }
    const w = (e - 0.8) / 0.2;
    return { pos: lerpPt(B, REST, ease(w)), press: 1 - clamp01(w / 0.3), trans: 1 };
  }
  if (exit === 'open') {
    if (e < 0.4) {
      const a = ease(e / 0.4);
      const p = lerpPt(REST, tap, a);
      p.x += 0.05 * Math.sin(Math.PI * a);
      return { pos: p, press: 0, trans: 0 };
    }
    if (e < 0.56) {
      return { pos: tap, press: Math.sin((Math.PI * (e - 0.4)) / 0.16), trans: 0 };
    }
    const w = (e - 0.56) / 0.44;
    return { pos: lerpPt(tap, REST, ease(w)), press: 0, trans: ease(clamp01(w / 0.8)) };
  }
  if (exit === 'switch') {
    // Horizontal swipe across the middle of the screen to the next app.
    const A = { x: 0.88, y: 0.46 };
    const B = { x: 0.34, y: 0.52 };
    if (e < 0.2) {
      const a = ease(e / 0.2);
      return { pos: lerpPt(REST, A, a), press: a, trans: 0 };
    }
    if (e < 0.8) {
      const v = ease((e - 0.2) / 0.6);
      return { pos: lerpPt(A, B, v), press: 1, trans: v };
    }
    const w = (e - 0.8) / 0.2;
    return { pos: lerpPt(B, REST, ease(w)), press: 1 - clamp01(w / 0.3), trans: 1 };
  }
  return { pos: REST, press: 0, trans: 0 };
}

export function frameAt(p: number, tl: Timeline, chapters: Timing[], tap: Pt): Frame {
  const at = clamp01(p) * tl.total;
  let index = chapters.length - 1;
  for (let i = 0; i < chapters.length; i++) {
    if (at < tl.starts[i] + chapters[i].vh) {
      index = i;
      break;
    }
  }
  const ch = chapters[index];
  const pos = at - tl.starts[index];
  const exitVh = EXIT_VH[ch.exit];
  const exitStart = ch.exit === 'end' ? ch.vh - TAIL_VH : ch.vh - exitVh;

  if (ch.exit !== 'end' && pos >= exitStart) {
    const e = clamp01((pos - exitStart) / exitVh);
    const pose = exitPose(ch.exit, e, tap);
    return { index, scroll: ch.swipes ? 1 : 0, trans: pose.trans, exit: ch.exit, thumb: pose.pos, press: pose.press };
  }

  if (!ch.swipes) {
    return { index, scroll: 0, trans: 0, exit: ch.exit, thumb: REST, press: 0 };
  }

  const u = clamp01((pos - LEAD_VH) / (exitStart - LEAD_VH)) * ch.swipes;
  const k = Math.min(Math.floor(u), ch.swipes - 1);
  const cyc = swipeCycle(u - k);
  return {
    index,
    scroll: (k + cyc.gain) / ch.swipes,
    trans: 0,
    exit: ch.exit,
    thumb: cyc.pos,
    press: cyc.press,
  };
}
