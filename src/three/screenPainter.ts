// Paints a crisp, modern mobile UI into a 2D canvas used as the 3D phone's screen texture.
// Three screens cycle smoothly: CabsWale Partner trip dispatch, Raahi AI live voice assistant, and Border Tax digital pass.

export const SCREEN_W = 512;
export const SCREEN_H = 1024;
const CORNER = 68;
const SCREEN_SECONDS = 4.5;
const FADE = 0.5;

type Ctx = CanvasRenderingContext2D;

function roundRect(ctx: Ctx, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function fillRR(ctx: Ctx, x: number, y: number, w: number, h: number, r: number, fill: string) {
  roundRect(ctx, x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
}

function strokeRR(ctx: Ctx, x: number, y: number, w: number, h: number, r: number, stroke: string, lw = 1) {
  roundRect(ctx, x, y, w, h, r);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = lw;
  ctx.stroke();
}

function text(
  ctx: Ctx,
  s: string,
  x: number,
  y: number,
  size: number,
  color: string,
  weight = '500',
  align: CanvasTextAlign = 'left',
  family = 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
) {
  ctx.font = `${weight} ${size}px ${family}`;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(s, x, y);
}

function statusBar(ctx: Ctx) {
  text(ctx, '9:41', 48, 42, 24, '#f8fafc', '600');
  // Signal bars
  for (let i = 0; i < 4; i++) {
    fillRR(ctx, 376 + i * 11, 48 - i * 4, 6, 8 + i * 4, 2, '#f8fafc');
  }
  // 5G icon
  text(ctx, '5G', 428, 42, 16, '#94a3b8', '600');
  // Battery
  strokeRR(ctx, 448, 32, 38, 20, 5, '#94a3b8', 2);
  fillRR(ctx, 451, 35, 26, 14, 3, '#34d399');
  fillRR(ctx, 487, 38, 3, 8, 1, '#94a3b8');
}

function appHeader(ctx: Ctx, title: string, category: string, dotColor: string) {
  ctx.beginPath();
  ctx.arc(56, 108, 16, 0, Math.PI * 2);
  ctx.fillStyle = dotColor;
  ctx.fill();

  text(ctx, title, 86, 100, 26, '#f8fafc', '700', 'left', 'Sora, Inter, sans-serif');
  text(ctx, category, 86, 124, 15, '#94a3b8', '500');
}

function bottomNav(ctx: Ctx, active: number) {
  fillRR(ctx, 0, SCREEN_H - 100, SCREEN_W, 100, 0, '#0a0f1d');
  strokeRR(ctx, 0, SCREEN_H - 100, SCREEN_W, 1, 0, 'rgba(255,255,255,0.08)');
  
  const labels = ['Trips', 'Raahi AI', 'Earnings', 'Profile'];
  labels.forEach((l, i) => {
    const x = 64 + i * 128;
    const isAct = i === active;
    fillRR(ctx, x - 18, SCREEN_H - 78, 36, 32, 10, isAct ? 'rgba(56,189,248,0.2)' : 'transparent');
    text(ctx, isAct ? '●' : '○', x, SCREEN_H - 62, 18, isAct ? '#38bdf8' : '#64748b', '700', 'center');
    text(ctx, l, x, SCREEN_H - 30, 16, isAct ? '#38bdf8' : '#94a3b8', isAct ? '600' : '500', 'center');
  });
}

/** Screen 1 — CabsWale Partner: incoming trip request. */
function paintTrip(ctx: Ctx, t: number) {
  appHeader(ctx, 'CabsWale Partner', '500,000+ Drivers Active', '#38bdf8');

  // Map route preview container
  fillRR(ctx, 28, 154, 456, 310, 24, '#0c1427');
  strokeRR(ctx, 28, 154, 456, 310, 24, 'rgba(56,189,248,0.2)', 1.5);

  ctx.save();
  roundRect(ctx, 28, 154, 456, 310, 24);
  ctx.clip();

  // Subtle map grid
  ctx.strokeStyle = 'rgba(56,189,248,0.08)';
  ctx.lineWidth = 1;
  for (let x = 28; x < 484; x += 36) {
    ctx.beginPath();
    ctx.moveTo(x, 154);
    ctx.lineTo(x, 464);
    ctx.stroke();
  }
  for (let y = 154; y < 464; y += 36) {
    ctx.beginPath();
    ctx.moveTo(28, y);
    ctx.lineTo(484, y);
    ctx.stroke();
  }

  // Route path
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(70, 390);
  ctx.bezierCurveTo(160, 310, 240, 420, 310, 290);
  ctx.bezierCurveTo(360, 210, 400, 230, 420, 190);
  ctx.stroke();

  // Origin point
  ctx.beginPath();
  ctx.arc(70, 390, 8, 0, Math.PI * 2);
  ctx.fillStyle = '#38bdf8';
  ctx.fill();

  // Destination point
  ctx.beginPath();
  ctx.arc(420, 190, 8, 0, Math.PI * 2);
  ctx.fillStyle = '#f43f5e';
  ctx.fill();

  // Moving driver dot with pulse
  const p = (Math.sin(t * 1.1) + 1) / 2;
  const cx = 70 + p * 350;
  const cy = 390 - Math.sin(p * Math.PI) * 160 - p * 40;

  // Driver pulse ring
  ctx.beginPath();
  ctx.arc(cx, cy, 18, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(52,211,153,0.3)';
  ctx.fill();

  ctx.beginPath();
  ctx.arc(cx, cy, 9, 0, Math.PI * 2);
  ctx.fillStyle = '#34d399';
  ctx.fill();

  ctx.restore();

  // New trip incoming card
  fillRR(ctx, 28, 484, 456, 280, 24, '#101a30');
  strokeRR(ctx, 28, 484, 456, 280, 24, 'rgba(255,255,255,0.1)', 1);

  // Badge
  fillRR(ctx, 52, 510, 150, 28, 14, 'rgba(56,189,248,0.18)');
  text(ctx, 'NEW TRIP DISPATCH', 127, 524, 13, '#38bdf8', '700', 'center');

  text(ctx, 'Gurugram → Jaipur', 52, 566, 30, '#f8fafc', '700', 'left', 'Sora, Inter, sans-serif');
  text(ctx, 'Pickup: Tomorrow 6:00 AM · SUV', 52, 606, 18, '#94a3b8');
  text(ctx, '₹ 4,800', 448, 566, 30, '#34d399', '700', 'right', 'Sora, Inter, sans-serif');
  text(ctx, 'Guaranteed fare', 448, 606, 15, '#64748b', '500', 'right');

  // Accept button
  fillRR(ctx, 52, 650, 200, 68, 18, '#34d399');
  text(ctx, 'Accept Trip ✓', 152, 684, 22, '#080c14', '700', 'center');

  // Decline button
  fillRR(ctx, 268, 650, 180, 68, 18, '#1e293b');
  strokeRR(ctx, 268, 650, 180, 68, 18, 'rgba(255,255,255,0.08)');
  text(ctx, 'Pass', 358, 684, 22, '#cbd5e1', '600', 'center');

  // Driver metrics widget
  fillRR(ctx, 28, 784, 218, 92, 20, '#0c1427');
  strokeRR(ctx, 28, 784, 218, 92, 20, 'rgba(255,255,255,0.06)');
  text(ctx, "Today's Earnings", 48, 814, 16, '#94a3b8');
  text(ctx, '₹ 6,340', 48, 846, 26, '#f8fafc', '700');

  fillRR(ctx, 266, 784, 218, 92, 20, '#0c1427');
  strokeRR(ctx, 266, 784, 218, 92, 20, 'rgba(255,255,255,0.06)');
  text(ctx, 'Driver Rating', 286, 814, 16, '#94a3b8');
  text(ctx, '4.95 ★ (Top Tier)', 286, 846, 22, '#fbbf24', '700');

  bottomNav(ctx, 0);
}

/** Screen 2 — Raahi AI Voice Assistant. */
function paintRaahi(ctx: Ctx, t: number) {
  appHeader(ctx, 'Raahi AI', 'LiveKit Voice Engine Active', '#a78bfa');

  // Glowing voice AI orb
  const cx = SCREEN_W / 2;
  const cy = 300;
  const grd = ctx.createRadialGradient(cx, cy, 10, cx, cy, 150);
  grd.addColorStop(0, 'rgba(167,139,250,0.8)');
  grd.addColorStop(0.5, 'rgba(56,189,248,0.3)');
  grd.addColorStop(1, 'rgba(8,12,20,0)');
  ctx.fillStyle = grd;
  ctx.beginPath();
  ctx.arc(cx, cy, 150, 0, Math.PI * 2);
  ctx.fill();

  const pulse = 1 + Math.sin(t * 3.5) * 0.08;
  ctx.beginPath();
  ctx.arc(cx, cy, 60 * pulse, 0, Math.PI * 2);
  ctx.fillStyle = '#f8fafc';
  ctx.fill();

  // Waveform bars
  const bars = 22;
  for (let i = 0; i < bars; i++) {
    const h = 18 + Math.abs(Math.sin(t * 4.5 + i * 0.55)) * 65 * Math.sin((i / bars) * Math.PI);
    const x = 78 + i * 16;
    fillRR(ctx, x, 490 - h / 2, 7, h, 3.5, i % 2 === 0 ? '#a78bfa' : '#38bdf8');
  }

  fillRR(ctx, cx - 80, 535, 160, 30, 15, 'rgba(167,139,250,0.18)');
  text(ctx, 'LIVE SPEECH STREAM', cx, 550, 13, '#a78bfa', '700', 'center');

  // Driver voice query card
  fillRR(ctx, 80, 585, 390, 84, 20, '#16223d');
  strokeRR(ctx, 80, 585, 390, 84, 20, 'rgba(255,255,255,0.08)');
  text(ctx, 'Driver:', 102, 608, 14, '#94a3b8', '600');
  text(ctx, '"Raahi, find nearest trip to Jaipur"', 102, 638, 20, '#f8fafc', '500');

  // AI Voice Response card
  fillRR(ctx, 38, 690, 436, 160, 22, '#20163b');
  strokeRR(ctx, 38, 690, 436, 160, 22, 'rgba(167,139,250,0.4)', 1.5);
  text(ctx, 'Raahi (Spoken via WebRTC / TTS):', 62, 720, 15, '#a78bfa', '700');
  text(ctx, 'Found customer Rajesh 2.3 km away.', 62, 755, 20, '#f8fafc', '500');
  text(ctx, 'SUV fare is ₹4,800. Connecting call...', 62, 788, 20, '#34d399', '600');

  fillRR(ctx, 62, 816, 160, 24, 12, 'rgba(52,211,153,0.2)');
  text(ctx, '⚡ Sub-second TTS latency', 142, 828, 12, '#34d399', '600', 'center');

  bottomNav(ctx, 1);
}

/** Screen 3 — Border Tax Online receipt. */
function paintTax(ctx: Ctx, t: number) {
  appHeader(ctx, 'Border Tax Online', '11 Indian Languages · Commercial Passes', '#fbbf24');

  // Pass card
  fillRR(ctx, 28, 154, 456, 380, 24, '#101a30');
  strokeRR(ctx, 28, 154, 456, 380, 24, 'rgba(251,191,36,0.25)', 1.5);

  fillRR(ctx, 52, 180, 160, 26, 13, 'rgba(251,191,36,0.18)');
  text(ctx, 'OFFICIAL BORDER PASS', 132, 193, 12, '#fbbf24', '700', 'center');

  text(ctx, 'Rajasthan State Permit', 52, 238, 28, '#f8fafc', '700', 'left', 'Sora, Inter, sans-serif');
  text(ctx, 'HR 26 DK 4521 · Toyota Innova (7-Seater)', 52, 276, 18, '#94a3b8');

  text(ctx, '₹ 1,200', 52, 336, 42, '#fbbf24', '700', 'left', 'Sora, Inter, sans-serif');
  fillRR(ctx, 330, 314, 128, 44, 12, 'rgba(52,211,153,0.2)');
  text(ctx, 'Paid ✓', 394, 336, 20, '#34d399', '700', 'center');

  text(ctx, 'Validity: 7 Days · Immediate Clearance', 52, 396, 18, '#94a3b8');

  // Simulated QR Code block
  const seed = Math.floor(t / 4);
  fillRR(ctx, 330, 380, 120, 120, 12, '#0c1427');
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 5; c++) {
      if ((r * 5 + c * 3 + seed) % 2 === 0) {
        fillRR(ctx, 342 + c * 19, 392 + r * 19, 15, 15, 3, '#f8fafc');
      }
    }
  }

  // Multi-step progress tracker
  const steps = ['Vehicle', 'State', 'Payment', 'Pass'];
  steps.forEach((s, i) => {
    const x = 68 + i * 125;
    ctx.beginPath();
    ctx.arc(x, 580, 16, 0, Math.PI * 2);
    ctx.fillStyle = '#34d399';
    ctx.fill();
    text(ctx, '✓', x, 580, 18, '#080c14', '700', 'center');
    if (i < steps.length - 1) {
      fillRR(ctx, x + 16, 578, 93, 4, 2, '#34d399');
    }
    text(ctx, s, x, 616, 17, '#94a3b8', '500', 'center');
  });

  // Multilingual badge
  fillRR(ctx, 28, 664, 456, 86, 20, '#0c1427');
  strokeRR(ctx, 28, 664, 456, 86, 20, 'rgba(255,255,255,0.08)');
  text(ctx, 'Supported in 11 Indian Languages', 256, 696, 19, '#f8fafc', '600', 'center');
  text(ctx, 'Hindi · Bengali · Punjabi · Gujarati · Marathi +6 more', 256, 724, 15, '#94a3b8', '500', 'center');

  // Download pass button
  fillRR(ctx, 28, 776, 456, 68, 18, '#38bdf8');
  text(ctx, 'Download Official Pass (PDF)', 256, 810, 22, '#080c14', '700', 'center');

  bottomNav(ctx, 2);
}

const painters = [paintTrip, paintRaahi, paintTax];

/** Draws the full screen for time `t` (seconds) into `ctx`. */
export function drawScreen(ctx: Ctx, t: number) {
  ctx.clearRect(0, 0, SCREEN_W, SCREEN_H);
  ctx.save();
  roundRect(ctx, 0, 0, SCREEN_W, SCREEN_H, CORNER);
  ctx.clip();

  // Screen background gradient
  const bg = ctx.createLinearGradient(0, 0, 0, SCREEN_H);
  bg.addColorStop(0, '#080e1b');
  bg.addColorStop(1, '#050811');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);

  const cycle = t / SCREEN_SECONDS;
  const index = Math.floor(cycle) % painters.length;
  const frac = cycle - Math.floor(cycle);
  const fadeIn = Math.min(1, frac * (SCREEN_SECONDS / FADE));

  ctx.globalAlpha = fadeIn;
  painters[index](ctx, t);
  ctx.globalAlpha = 1;

  statusBar(ctx);

  // iOS Home Indicator
  fillRR(ctx, SCREEN_W / 2 - 75, SCREEN_H - 16, 150, 6, 3, 'rgba(248,250,252,0.6)');
  ctx.restore();
}
