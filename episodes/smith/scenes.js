// Episode: Steve Smith's greatest moments (as attempted by Gary).
'use strict';
const COUNTER_LABEL = 'TIMES GARY FAILED';
const DURATION = NARRATION_END;
const REL = { x: 359, y: GY - 372 };

const keeperIdle = t => breathe(P.keeper, t, 1.2);
const celebrate = t => breathe(mix(P.stand, { bat: { a: 176 }, grip: { x: 18, y: -350 }, eF: 1, eB: 1, hip: { x: 0, y: -164 }, lean: -4, head: 8, face: { mouth: 'grin', eye: 'happy' } }, 1), t, 2);
// fidget cycle: pad tap, glove adjust, helmet touch, shuffle
function fidget(t, rate = 1) {
  const ph = ((t * rate) % 4 + 4) % 4, k = ph % 1, i = Math.floor(ph);
  const base = mix(P.stance, { fF: { x: 10 + (i === 3 ? k * 30 : 0), y: -8 }, fB: { x: -36 + (i === 3 ? k * 30 : 0), y: -8 }, face: { mouth: 'flat', eye: 'open', brow: 0.6, look: 0.6 } }, 1);
  const pulse = Math.sin(k * Math.PI);
  if (i === 0) return mix(base, { bat: { a: 20 }, grip: { x: 20, y: -100 + pulse * 20 } }, 1);
  if (i === 1) return mix(base, { bat: null, hF: { x: 20, y: -170 }, hB: { x: 30 + pulse * 10, y: -160 } }, 1);
  if (i === 2) return mix(base, { bat: { a: -10 }, grip: { x: 14, y: -138 }, hF: { x: 30, y: -300 + pulse * 20 }, eF: 1 }, 1);
  return base;
}
const leave = { hip: { x: -6, y: -158 }, lean: -4, head: 10, fF: { x: 40, y: -8 }, fB: { x: -30, y: -8 }, bat: { a: 175 }, grip: { x: 6, y: -350 }, eF: 1, eB: 1, face: { mouth: 'smirk', eye: 'open', brow: 0.8, look: 0.8 } };
const block = mix(P.block, { face: { mouth: 'flat', eye: 'open', brow: 0.9, look: 0.6, lookY: 0.4 } }, 1);
const big = { hip: { x: -6, y: -148 }, lean: 8, head: -6, fF: { x: 40, y: -8 }, fB: { x: -30, y: -8 }, bat: { a: 228 }, grip: { x: -16, y: -232 }, face: { mouth: 'flat', eye: 'open', brow: 0.8, look: 0.6 } };
const drive = { hip: { x: 18, y: -138 }, lean: 22, head: -20, fF: { x: 62, y: -8 }, fB: { x: -28, y: -8 }, bat: { a: 10 }, grip: { x: 48, y: -158 }, face: { mouth: 'flat', eye: 'open', brow: 0.7, look: 0.6, lookY: 0.4 } };
const follow = { hip: { x: 18, y: -142 }, lean: 14, head: -10, fF: { x: 62, y: -8 }, fB: { x: -28, y: -16 }, bat: { a: 168 }, grip: { x: 40, y: -300 }, eF: 1, eB: 1, face: { mouth: 'smile', eye: 'open', brow: 0.2, look: 0.8 } };

function scene(ctx, t, o) {
  fieldBase(ctx, t, o.cheer ?? 0.1);
  drawStumps(ctx, STUMP_B);
  drawPerson(ctx, UMP_X, GY, 1, o.ump ? o.ump(t) : breathe(P.umpire, t), 'umpire');
  if (o.bowl) {
    let bx = -400, bp = null;
    if (t < o.bowl.tStride + 0.95) { const r = bowlerAt(t, o.bowl); bx = r.x; bp = r.pose; }
    else { bx = 430; bp = o.after ? o.after(t) : breathe(mix(P.stand, { face: { mouth: 'flat', look: 0.8 } }, 1), t); }
    if (bx > -200) drawPerson(ctx, bx, GY, 1, bp, o.bowlerLook || 'fielder');
  }
  drawStumps(ctx, STUMP_G, o.stumps || {});
  drawPerson(ctx, GARY_X, o.batY ?? GY, -1, o.batter || fidget(t), o.batLook || 'smith', 1, { groundY: GY });
  drawPerson(ctx, 1776, GY, -1, o.keeper || keeperIdle(t), o.keepLook || 'england');
  if (o.ball) drawBallPath(ctx, t, o.ball, { trail: 10 });
}
function bowledStumps(t, Tb) {
  return { s: [flyingPart(t, Tb, { x: 160, y: -620 }, 420, 80), flyingPart(t, Tb, { x: 300, y: -860 }, -700, -95), flyingPart(t, Tb, { x: 420, y: -560 }, 900, 92)], b: [flyingPart(t, Tb, { x: 200, y: -1000 }, 1500, 20), flyingPart(t, Tb, { x: 450, y: -900 }, -1300, -30)] };
}

// =============== TITLE ===============
function sTitle(ctx, t) {
  drawBackdrop(ctx, t, { cheer: 0.4 });
  const k = prog(0.2, 1.0, t);
  ctx.save(); ctx.translate(960, 210); ctx.scale(lerp(0.3, 1, Ease.back(k)), lerp(0.3, 1, Ease.back(k)));
  ctx.textAlign = 'center';
  ctx.font = font(900, 180, F_TITLE); ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillText('STEVE SMITH', 8, 48);
  textOutlined(ctx, 'STEVE SMITH', 0, 40, COL.red, '#fff', 18);
  const kk = Ease.back(prog(T.smudge, T.smudge + 0.4, t));
  if (kk > 0) { ctx.save(); ctx.translate(0, 112); ctx.scale(kk, kk); ctx.font = font(900, 70, F_TITLE); textOutlined(ctx, '"SMUDGE"', 0, 24, '#0b5a31', '#fff', 12); ctx.restore(); }
  ctx.restore();
  const sk = prog(T.today, T.today + 0.9, t);
  if (sk > 0) {
    ctx.save(); ctx.font = font(400, 50, F_HAND); ctx.textAlign = 'center';
    const tw = ctx.measureText('greatest moments, as attempted by Gary').width;
    ctx.beginPath(); ctx.rect(960 - tw / 2 - 10, 355, (tw + 20) * sk, 80); ctx.clip();
    textOutlined(ctx, 'greatest moments, as attempted by Gary', 960, 405, '#2b4a8a', '#fff', 8);
    ctx.restore();
  }
  drawPerson(ctx, 1480, GY, -1, fidget(t, 1.6), 'smith');
  nameTag(ctx, t, T.title + 0.4, T.n5, 1680, GY - 330, 'STEVE SMITH');
  if (t > 3.3) label(ctx, t, 3.3, T.today, 1480, GY + 70, 'STRANGE TECHNIQUE · BRILLIANT BATTER', '#0b5a31', 32);
  if (t > T.today - 0.3) {
    const walkEnd = T.today + 1.4;
    const x = lerp(-120, 560, Ease.out(prog(T.today - 0.3, walkEnd, t)));
    const g = t < walkEnd ? withBat(cyclePose(x + 120, { A: 26, lift: 16, lean: 3, hipY: -158, arm: 14 }), 70) : fidget(t, 3.5);
    drawPerson(ctx, x, GY, 1, g, 'gary');
    if (t > T.fidget) label(ctx, t, T.fidget, 999, x, GY + 70, 'FIDGETING: COMPULSORY', COL.red, 34);
  }
}

// =============== #5 THE FIDGET ===============
const S5 = { Tc: 23.0 }; S5.Tr = S5.Tc - 0.55; S5.bowl = mkBowler(S5.Tr - 0.3, 290, 560);
const s5Ball = pathOf([[S5.Tr, REL.x, REL.y], [S5.Tc - 0.15, 1300, GY - 6], [S5.Tc, 1440, GY - 40], [S5.Tc + 1.0, -120, GY - 4, 6]]);
function s5A(ctx, t) {
  const Tc = S5.Tc;
  const b = t < Tc - 0.35 ? fidget(t, 1.2) : track(t, [[Tc - 0.35, P.stance], [Tc, drive, 'out'], [Tc + 0.35, follow, 'out']]);
  scene(ctx, t, { bowl: S5.bowl, batter: b, ball: s5Ball, cheer: t > Tc ? 0.7 : 0.1, ump: t > Tc + 1.2 ? P_UMP_FOUR : null });
  [['TAP PADS', 18.29], ['ADJUST GLOVES', 19.32], ['TOUCH HELMET', 20.58], ['SHUFFLE', 21.84]].forEach(([txt, t0], i) => label(ctx, t, t0, Tc, 1100 + (i % 2) * 300, 300 + Math.floor(i / 2) * 60, txt, COL.yellow, 34));
  nameTag(ctx, t, T.n5 + 0.3, 18.0, GARY_X - 20, GY - 440, 'STEVE SMITH');
  hud(ctx, t, '#5', 'THE FIDGET', T.n5);
}
const G5 = { Tb: 27.8 }; G5.Tr = G5.Tb - 0.6; G5.bowl = mkBowler(G5.Tr - 0.3, 290, 560);
const g5Ball = pathOf([[G5.Tr, REL.x, REL.y], [G5.Tb - 0.15, 1360, GY - 6], [G5.Tb + 0.2, 1716, GY - 140, 10]]);
function s5B(ctx, t) {
  const b = mix(fidget(t, 4), { face: { mouth: 'flat', eye: 'open', brow: 0.4, look: 0.2, lookY: 0.6 } }, 1);
  const kp = t > G5.Tb + 0.2 ? mix(P.keeper, { hip: { x: 2, y: -116 }, lean: 30, hF: { x: 62, y: -152 }, hB: { x: 54, y: -146 }, ball: 'F', face: { mouth: 'smirk', look: -0.8 } }, 1) : null;
  scene(ctx, t, { bowl: G5.bowl, batter: b, batLook: 'gary', ball: g5Ball, keeper: kp });
  if (t > G5.Tb) label(ctx, t, G5.Tb, 999, 1300, 300, 'STILL FIDGETING...', COL.red, 54);
  if (t > G5.Tb + 0.4) label(ctx, t, G5.Tb + 0.4, 999, 1776, GY - 300, 'BALL: GONE PAST', COL.ink, 30);
  turnBanner(ctx, t, T.n5gary);
  hud(ctx, t, '#5', 'THE FIDGET', T.n5);
}

// =============== #4 THE LEAVE ===============
const S4 = { Ta: 35.0 }; S4.Tr = S4.Ta - 0.55; S4.bowl = mkBowler(S4.Tr - 0.3, 290, 600);
const s4Ball = pathOf([[S4.Tr, REL.x, REL.y], [S4.Tr + 0.3, 1100, GY - 6], [S4.Ta + 0.15, 1716, GY - 150, 10]]);
function s4A(ctx, t) {
  let b = t < S4.Ta - 0.3 ? fidget(t, 1.2) : track(t, [[S4.Ta - 0.3, P.stance], [S4.Ta - 0.05, leave, 'out']]);
  if (t > 35.62 && t < 36.7) { const s = Math.sin((t - 35.62) * 14); b = mix(leave, { hip: { x: -6 + s * 10, y: -158 }, fF: { x: 40 + s * 12, y: -8 - Math.max(0, s) * 18 }, fB: { x: -30 + s * 12, y: -8 - Math.max(0, -s) * 18 } }, 1); }
  if (t > 36.75) b = mix(leave, { head: 0, bat: { a: 140 }, grip: { x: 20, y: -300 }, face: { mouth: 'flat', eye: 'open', brow: 1, look: 1 } }, 1);
  scene(ctx, t, { bowl: S4.bowl, after: t2 => breathe(mix(P.stand, { face: { mouth: 'frown', brow: 0.8, look: 0.8 } }, 1), t2), batter: b, ball: s4Ball, keeper: t > S4.Ta + 0.15 ? mix(P.keeper, { hip: { x: 2, y: -116 }, lean: 30, hF: { x: 62, y: -152 }, hB: { x: 54, y: -146 }, ball: 'F' }, 1) : null, cheer: 0.4 });
  label(ctx, t, 35.1, 37.0, 1500, GY - 470, 'BAT HIGH', COL.yellow, 34);
  label(ctx, t, 35.62, 37.0, 1500, GY + 70, 'LITTLE DANCE', COL.yellow, 34);
  if (t > 36.75) { ctx.strokeStyle = COL.red; ctx.lineWidth = 4; ctx.setLineDash([14, 10]); ctx.beginPath(); ctx.moveTo(GARY_X - 60, GY - 330); ctx.lineTo(470, GY - 330); ctx.stroke(); ctx.setLineDash([]); label(ctx, t, 36.75, T.n4gary + 0.2, 960, GY - 350, 'THE STARE', COL.red, 44); }
  nameTag(ctx, t, T.n4 + 0.3, 34.4, GARY_X - 20, GY - 440, 'STEVE SMITH');
  hud(ctx, t, '#4', 'THE LEAVE', T.n4);
}
const G4 = { Tb: 41.3 }; G4.Tr = G4.Tb - 0.6; G4.bowl = mkBowler(G4.Tr - 0.3, 290, 600);
const g4Ball = pathOf([[G4.Tr, REL.x, REL.y], [G4.Tb - 0.15, 1360, GY - 6], [G4.Tb, STUMP_G - 6, GY - 70], [G4.Tb + 0.6, 1880, GY - 8, 40]], true);
function s4B(ctx, t) {
  let b = t < G4.Tb - 0.3 ? fidget(t, 1.2) : track(t, [[G4.Tb - 0.3, P.stance], [G4.Tb - 0.05, leave, 'out']]);
  if (t > T.n4stare) b = mix(leave, { head: 0, bat: { a: 140 }, grip: { x: 20, y: -300 }, face: { mouth: 'flat', eye: 'open', brow: 1, look: 1 } }, 1);
  scene(ctx, t, { bowl: G4.bowl, after: t2 => t2 > G4.Tb + 0.2 ? mix(P.celebrate, {}, 1) : P.stand, batter: b, batLook: 'gary', ball: g4Ball, stumps: bowledStumps(t, G4.Tb), ump: t > G4.Tb + 0.4 ? () => P.umpireOut : null });
  impactBurst(ctx, t, G4.Tb, STUMP_G, GY - 70, 1.2);
  bigWord(ctx, t, G4.Tb + 0.05, 999, 860, 380, 'BOWLED!');
  if (t > T.n4stare) label(ctx, t, T.n4stare, 999, 960, GY - 330, '(STARING ANYWAY)', COL.ink, 38);
  turnBanner(ctx, t, T.n4gary);
  hud(ctx, t, '#4', 'THE LEAVE', T.n4);
}

// =============== #3 THE CONCENTRATION ===============
function s3A(ctx, t) {
  fieldBase(ctx, t, 0.3);
  drawStumps(ctx, STUMP_B); drawPerson(ctx, UMP_X, GY, 1, breathe(P.umpire, t), 'umpire'); drawStumps(ctx, STUMP_G);
  // the sun races across the sky and a clock spins as he keeps blocking
  const hrs = clamp(prog(48.8, 53.4, t)) * 6;
  const sx = 200 + (hrs / 6) * 1500, sy = 320 - Math.sin((hrs / 6) * Math.PI) * 200;
  ctx.fillStyle = '#ffd93b'; ctx.beginPath(); ctx.arc(sx, sy, 50, 0, 7); ctx.fill();
  const per = 0.5, u = ((t - T.n3) / per) % 1;
  drawPerson(ctx, GARY_X, GY, -1, mix(P.stance, block, Math.sin(u * Math.PI)), 'smith');
  drawPerson(ctx, 1776, GY, -1, keeperIdle(t), 'england');
  ctx.save(); ctx.translate(380, 260); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, 80, 0, 7); ctx.fill(); ctx.strokeStyle = COL.ink; ctx.lineWidth = 6; ctx.stroke();
  const a = hrs / 12 * Math.PI * 2 - Math.PI / 2, m = hrs * Math.PI * 2 - Math.PI / 2;
  ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 44, Math.sin(a) * 44); ctx.stroke(); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(m) * 66, Math.sin(m) * 66); ctx.stroke();
  ctx.restore();
  if (t > 48.8) label(ctx, t, 48.8, T.n3gary + 0.2, 380, 400, `${Math.floor(hrs)} HOURS`, '#0b5a31', 46);
  if (t > 51.4) label(ctx, t, 51.4, T.n3gary + 0.2, 1000, 300, 'NEVER LOSES FOCUS', '#0b5a31', 50);
  nameTag(ctx, t, T.n3 + 0.3, T.n3gary + 0.2, GARY_X - 20, GY - 440, 'STEVE SMITH');
  hud(ctx, t, '#3', 'THE CONCENTRATION', T.n3);
}
function pigeon(ctx, t, x, y, flap) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = '#8f98a6'; ctx.strokeStyle = COL.ink; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.ellipse(0, 0, 22, 14, 0, 0, 7); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(18, -12, 9, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#f08a3c'; ctx.beginPath(); ctx.moveTo(26, -12); ctx.lineTo(33, -9); ctx.lineTo(26, -7); ctx.fill();
  ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(20, -14, 1.8, 0, 7); ctx.fill();
  ctx.fillStyle = '#6f7886'; ctx.beginPath(); ctx.moveTo(-4, -4); ctx.lineTo(-30, -4 - Math.sin(flap) * 26); ctx.lineTo(-14, 6); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#f08a3c'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-4, 12); ctx.lineTo(-4, 20 + Math.sin(t * 12) * 3); ctx.moveTo(4, 12); ctx.lineTo(4, 20 - Math.sin(t * 12) * 3); ctx.stroke();
  ctx.restore();
}
const G3 = { Tb: 58.6 }; G3.Tr = G3.Tb - 0.6; G3.bowl = mkBowler(G3.Tr - 0.3, 290, 1400);
const g3Ball = pathOf([[G3.Tr, REL.x, REL.y], [G3.Tb - 0.15, 1360, GY - 6], [G3.Tb, STUMP_G - 6, GY - 70], [G3.Tb + 0.6, 1880, GY - 8, 40]], true);
function s3B(ctx, t) {
  const px = lerp(900, 1300, prog(56.3, 59.5, t));
  let b = mix(P.stance, { face: { mouth: 'flat', eye: 'open', brow: 1, look: 0.6 } }, 1);
  if (t > 56.4) b = mix(P.stance, { head: 26, face: { mouth: 'smile', eye: 'open', brow: -0.2, look: 0.8, lookY: 1 } }, 1);
  scene(ctx, t, { bowl: G3.bowl, after: t2 => t2 > G3.Tb + 0.2 ? mix(P.celebrate, {}, 1) : P.stand, batter: b, batLook: 'gary', ball: g3Ball, stumps: bowledStumps(t, G3.Tb), ump: t > G3.Tb + 0.4 ? () => P.umpireOut : null });
  if (t > 56.2) pigeon(ctx, t, px, GY - 20, 0.3);
  if (t > 56.4 && t < G3.Tb) label(ctx, t, 56.4, G3.Tb, GARY_X - 20, GY - 420, 'ooh, a pigeon', COL.ink, 38);
  impactBurst(ctx, t, G3.Tb, STUMP_G, GY - 70, 1.2);
  bigWord(ctx, t, G3.Tb + 0.05, 999, 860, 380, 'GONE.', COL.red, 120);
  turnBanner(ctx, t, T.n3gary);
  hud(ctx, t, '#3', 'THE CONCENTRATION', T.n3);
}

// =============== #2 TEN THOUSAND ===============
function s2A(ctx, t) {
  const Tr = 70.2, Tc = 70.75; const bowl = mkBowler(Tr - 0.3, 290, 560);
  const ball = pathOf([[Tr, REL.x, REL.y], [Tc - 0.15, 1300, GY - 6], [Tc, 1440, GY - 40], [Tc + 1.0, 900, GY - 4, 6]]);
  const b = t < Tc - 0.3 ? fidget(t, 1.2) : t < 71.6 ? track(t, [[Tc - 0.3, P.stance], [Tc, block, 'out']]) : celebrate(t);
  scene(ctx, t, { bowl, bowlerLook: 'slBowler', batter: b, ball, keepLook: 'slKeeper', cheer: t > 71.6 ? 1 : 0.3 });
  const n = t < 71.0 ? 9999 : 10000;
  scoreboard(ctx, t, 65.8, T.n2gary + 0.1, 640, 150, 'STEVE SMITH · TEST RUNS', [['', n.toLocaleString('en-US'), n >= 10000 ? COL.yellow : '#fff']], { w: 560, rh: 100 });
  if (t > 71.6) { bigWord(ctx, t, 71.6, T.n2gary + 0.3, 1100, 400, '10,000!', COL.red, 130); for (let i = 0; i < 50; i++) { const r = rng(i + 3); const y = ((t - 71.6) * (90 + r() * 140) + r() * 1100) % 1150 - 60; ctx.fillStyle = ['#f6c531', '#0b5a31', '#ffffff'][i % 3]; ctx.save(); ctx.translate(r() * W, y); ctx.rotate(t * 3 + i); ctx.fillRect(-6, -3, 12, 6); ctx.restore(); } }
  if (t > 69.9 && t < 71.6) label(ctx, t, 69.9, 71.6, GARY_X - 20, GY - 440, 'FIRST BALL...', COL.ink, 40);
  famousCard(ctx, t, 63.2, 65.7, 'GALLE, 2025', 'reaches 10,000 Test runs');
  hud(ctx, t, '#2', '10,000', T.n2);
}
function s2B(ctx, t) {
  drawBackdrop(ctx, t, { cheer: 0.05 });
  const steps = Math.round(9999 * Ease.out3(prog(T.n2gary + 0.3, 77.6, t)));
  ctx.save(); ctx.translate(640, 200);
  ctx.fillStyle = '#14223f'; rrect(ctx, -260, 0, 520, 190, 20); ctx.fill(); ctx.strokeStyle = COL.yellow; ctx.lineWidth = 5; ctx.stroke();
  ctx.font = font(900, 28, F_TITLE); ctx.fillStyle = COL.yellow; ctx.textAlign = 'center'; ctx.fillText(t > T.n2steps ? '👟 STEPS TODAY' : 'GARY IS ON...', 0, 44);
  ctx.font = font(900, 104, F_TITLE); ctx.fillStyle = '#fff'; ctx.fillText(steps.toLocaleString('en-US'), 0, 160);
  ctx.restore();
  let g, x = lerp(1700, 1300, Ease.out(prog(T.n2gary, 77.4, t)));
  if (t < 77.4) { g = cyclePose((1700 - x) * 1.5, { A: 26, lift: 16, lean: 4, hipY: -158, arm: 14 }); g.face = { mouth: 'smile', look: -0.8 }; }
  else if (t < T.n2sit) g = breathe(mix(P.stand, { face: { mouth: 'smile', look: -0.8 } }, 1), t, 1.5);
  else g = mix(P.stand, { hip: { x: -30, y: -62 }, lean: -26, head: 14, fF: { x: 70, y: -8 }, fB: { x: 50, y: -8 }, hF: { x: 40, y: -110 }, hB: { x: -30, y: -90 }, face: { mouth: 'smile', eye: 'closed', brow: -0.3 } }, Ease.in(prog(T.n2sit, T.n2sit + 0.4, t)));
  drawPerson(ctx, x, GY, -1, g, 'garyField');
  if (t > T.n2sit + 0.4) label(ctx, t, T.n2sit + 0.4, 999, 640, 480, '1 STEP SHORT. SAT DOWN.', COL.red, 46);
  turnBanner(ctx, t, T.n2gary);
  hud(ctx, t, '#2', '10,000', T.n2);
}

// =============== #1 THE ASHES ===============
function s1A(ctx, t) {
  const s = 87.4, e = 94.9;
  fieldBase(ctx, t, t > s ? 0.9 : 0.4);
  drawStumps(ctx, STUMP_B); drawPerson(ctx, UMP_X, GY, 1, breathe(P.umpire, t), 'umpire'); drawStumps(ctx, STUMP_G);
  const per = (e - s) / 16, inM = t > s && t < e;
  let b = fidget(t, 1.2);
  if (inM) { const u = ((t - s) / per) % 1, i = Math.floor((t - s) / per), t0 = s + i * per; b = i % 3 === 2 ? track(u, [[0, P.stance], [0.4, P.stance], [0.6, leave, 'out'], [1, P.stance]]) : track(u, [[0, P.stance], [0.35, big, 'out'], [0.5, drive, 'in'], [0.75, follow, 'out'], [1, P.stance]]); if (i % 3 !== 2) drawBallPath(ctx, t, pathOf([[t0 - per * 0.2, 300, GY - 300], [t0 + 0.5 * per, 1440, GY - 40, 40], [t0 + 1.3 * per, -100, GY - 10, 10]]), { trail: 8 }); }
  else if (t >= e) b = celebrate(t);
  drawPerson(ctx, GARY_X, GY, -1, b, 'smith');
  drawPerson(ctx, 1776, GY, -1, keeperIdle(t), 'england');
  if (inM) pill(ctx, t, s, e, 960, 150, '⏩  FAST FORWARD');
  const rows = [];
  if (t > 87.47) rows.push(['1st TEST, 1st INNS', 144, COL.yellow]);
  if (t > 89.32) rows.push(['1st TEST, 2nd INNS', 142, COL.yellow]);
  if (t > 92.46) rows.push(['SERIES TOTAL', Math.round(774 * Ease.out3(prog(92.46, 94.2, t))), COL.red]);
  if (rows.length) scoreboard(ctx, t, 87.3, T.n1gary + 0.1, 1540, 150, 'STEVE SMITH', rows, { w: 500, rh: 56 });
  famousCard(ctx, t, 85.0, 87.3, 'THE ASHES, 2019', 'in England · 774 runs in the series');
  nameTag(ctx, t, T.n1 + 0.3, 87.3, GARY_X - 20, GY - 440, 'STEVE SMITH');
  hud(ctx, t, '#1', 'THE ASHES', T.n1);
}
function s1B(ctx, t) {
  // drizzle the whole time; the covers come on; Gary sits under an umbrella
  drawBackdrop(ctx, t, { cheer: 0.02, noStand: false });
  ctx.fillStyle = 'rgba(80,90,110,0.35)'; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 120; i++) { const r = rng(i + 77); const x = (r() * W + t * 60) % W, y = ((t * (500 + r() * 300) + r() * H) % H); ctx.strokeStyle = 'rgba(200,220,255,0.6)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 6, y + 22); ctx.stroke(); }
  // pitch covers
  ctx.fillStyle = '#d7dde6'; ctx.strokeStyle = COL.ink; ctx.lineWidth = 3; rrect(ctx, 200, GY - 40, 1500, 60, 14); ctx.fill(); ctx.stroke();
  ctx.font = font(900, 30, F_TITLE); ctx.fillStyle = '#5b6170'; ctx.textAlign = 'center'; ctx.fillText('COVERS ON', 950, GY + 2);
  const g = breathe(mix(P.stand, { hip: { x: -30, y: -62 }, lean: -20, head: 10, fF: { x: 70, y: -8 }, fB: { x: 50, y: -8 }, hF: { x: 40, y: -330 }, hB: { x: 20, y: -200 }, eF: 1, face: { mouth: 'frown', eye: 'half', brow: -0.8, look: 0.4, lookY: -1 } }, 1), t, 1);
  drawPerson(ctx, 1450, GY - 60, -1, g, 'gary', 1, { groundY: GY - 60 });
  const hp = personPoint(1450, GY - 60, -1, 1, g, 'hF');
  ctx.strokeStyle = COL.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(hp.x, hp.y); ctx.lineTo(hp.x, hp.y - 120); ctx.stroke();
  ctx.fillStyle = COL.red; ctx.beginPath(); ctx.moveTo(hp.x - 110, hp.y - 110); ctx.quadraticCurveTo(hp.x, hp.y - 230, hp.x + 110, hp.y - 110); ctx.closePath(); ctx.fill(); ctx.stroke();
  if (t > T.n1rain) label(ctx, t, T.n1rain, 999, 640, 300, 'RAIN STOPS PLAY', '#2b4a8a', 60);
  if (t > T.n1whole) label(ctx, t, T.n1whole, 999, 640, 380, '(ALL TOUR)', COL.ink, 44);
  turnBanner(ctx, t, T.n1gary);
  hud(ctx, t, '#1', 'THE ASHES', T.n1);
}

// =============== OUTRO ===============
function sOutro(ctx, t) {
  drawBackdrop(ctx, t, { cheer: 0.3 });
  drawPerson(ctx, 600, GY, 1, t % 3 < 1.5 ? fidget(t, 1.6) : celebrate(t), 'smith');
  nameTag(ctx, t, T.outro + 0.2, 999, 600, GY - 520, 'UNORTHODOX + BRILLIANT');
  // Gary in a hopelessly tangled stance
  const g = breathe(mix(P.stand, { bat: { a: 120 }, grip: { x: -40, y: -240 }, lean: -14, head: 20, fF: { x: -20, y: -8 }, fB: { x: 40, y: -60 }, eF: 1, eB: -1, face: { mouth: 'o', eye: 'wide', brow: -0.6, look: -0.4 } }, 1), t, 1.5);
  drawPerson(ctx, 1320, GY, -1, g, 'gary');
  if (t > T.gary2 + 0.5) nameTag(ctx, t, T.gary2 + 0.5, 999, 1320, GY - 430, 'JUST UNORTHODOX', '#cfd6e4');
  drawCounter(ctx, t, 1 - prog(T.outro, T.outro + 0.4, t));
}

const OUT_TIMES = [G5.Tb + 0.2, G4.Tb, G3.Tb, T.n2sit, T.n1rain];
const SCENES = [
  { t0: 0, t1: T.n5, fn: sTitle },
  { t0: T.n5, t1: T.n5gary, fn: s5A, wipe: '#5' },
  { t0: T.n5gary, t1: T.n4, fn: s5B, fade: 0.3 },
  { t0: T.n4, t1: T.n4gary, fn: s4A, wipe: '#4' },
  { t0: T.n4gary, t1: T.n3, fn: s4B, fade: 0.3 },
  { t0: T.n3, t1: T.n3gary, fn: s3A, wipe: '#3' },
  { t0: T.n3gary, t1: T.n2, fn: s3B, fade: 0.3 },
  { t0: T.n2, t1: T.n2gary, fn: s2A, wipe: '#2' },
  { t0: T.n2gary, t1: T.n1, fn: s2B, fade: 0.3 },
  { t0: T.n1, t1: T.n1gary, fn: s1A, wipe: '#1' },
  { t0: T.n1gary, t1: T.outro, fn: s1B, fade: 0.3 },
  { t0: T.outro, t1: 999, fn: sOutro, fade: 0.4 },
];
