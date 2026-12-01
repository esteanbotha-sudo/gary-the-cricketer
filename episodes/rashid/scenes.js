// Episode: Rashid Khan's greatest moments (as attempted by Gary).
'use strict';
const COUNTER_LABEL = 'TIMES GARY FAILED';
const DURATION = NARRATION_END;
const REL = { x: 359, y: GY - 372 };

const stanceIdle = t => breathe(P.stance, t, 1.2);
const keeperIdle = t => breathe(P.keeper, t, 1.2);
const slipIdle = t => breathe(mix(P.keeper, { hip: { x: 0, y: -122 }, lean: 30, head: -20, hF: { x: 50, y: -150 }, hB: { x: 44, y: -146 } }, 1), t, 1.2, 1);
const celebrate = t => breathe(mix(P.celebrate, { face: { mouth: 'grin', eye: 'happy' } }, 1), t, 2);
const sitDown = mix(P.stand, { hip: { x: -30, y: -62 }, lean: -26, head: 14, fF: { x: 70, y: -8 }, fB: { x: 50, y: -8 }, hF: { x: 40, y: -110 }, hB: { x: -30, y: -90 }, face: { mouth: 'o', eye: 'half', brow: -0.8 } }, 1);
const spinIdle = t => breathe(mix(P.stand, { hF: { x: 34, y: -170 }, hB: { x: 30, y: -166 }, eF: -1, eB: -1, ball: 'F', face: { mouth: 'smile', eye: 'open', brow: 0.3, look: 0.8 } }, 1), t, 1.2);
const bowledStumps = (t, Tb) => ({ s: [flyingPart(t, Tb, { x: 160, y: -620 }, 420, 80), flyingPart(t, Tb, { x: 300, y: -860 }, -700, -95), flyingPart(t, Tb, { x: 420, y: -560 }, 900, 92)], b: [flyingPart(t, Tb, { x: 200, y: -1000 }, 1500, 20), flyingPart(t, Tb, { x: 450, y: -900 }, -1300, -30)] });

// o: {bowl, after, afterDir, afterX, bowlerLook, batter, batLook, keepLook, slipLook, keeper, slip, ball, stumps, cheer, ump, umpY}
function scene(ctx, t, o) {
  fieldBase(ctx, t, o.cheer ?? 0.1);
  drawStumps(ctx, STUMP_B);
  drawPerson(ctx, UMP_X, GY, 1, o.ump ? o.ump(t) : breathe(P.umpire, t), 'umpire');
  if (o.bowl) {
    let bx = -400, bp = null, dir = 1;
    if (t < o.bowl.tStride + 0.95) { const r = bowlerAt(t, o.bowl); bx = r.x; bp = r.pose; if (o.holdBall) bp.ball = 'B'; }
    else { bx = o.afterX ?? 430; bp = o.after ? o.after(t) : breathe(mix(P.stand, { face: { mouth: 'flat', look: 0.8 } }, 1), t); dir = o.afterDir ? o.afterDir(t) : 1; }
    if (bx > -200) drawPerson(ctx, bx, GY, dir, bp, o.bowlerLook || 'rashid');
  }
  drawStumps(ctx, STUMP_G, o.stumps || {});
  drawPerson(ctx, GARY_X, GY, -1, o.batter || stanceIdle(t), o.batLook || 'testBat');
  drawPerson(ctx, 1776, GY, -1, o.keeper || keeperIdle(t), o.keepLook || 'afgKeeper');
  drawPerson(ctx, 1872, GY, -1, o.slip || slipIdle(t), o.slipLook || 'afgSlip');
  if (o.ball) drawBallPath(ctx, t, o.ball, { trail: 10 });
}
function panel(ctx, t, t0, t1, x, y, w, h, title) {
  const s = popScale(t, t0, t1, 0.35, 0.2); if (s <= 0) return 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.2)'; rrect(ctx, -w / 2 + 6, 8, w, h, 18); ctx.fill();
  ctx.fillStyle = '#1d3260'; rrect(ctx, -w / 2, 0, w, h, 18); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.3)'; ctx.lineWidth = 3; ctx.stroke();
  ctx.font = font(900, 20, F_TITLE); ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.textAlign = 'center'; ctx.fillText(title, 0, 28);
  return s;
}
// top view: dashed "expected" path, solid actual path
function turnInset(ctx, t, t0, t1, x, y, u, txt) {
  const w = 300, h = 380;
  if (!panel(ctx, t, t0, t1, x, y, w, h, 'FROM ABOVE')) return;
  ctx.fillStyle = '#d9bf84'; ctx.fillRect(-40, 44, 80, h - 60);
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-60, 80); ctx.lineTo(60, 80); ctx.moveTo(-60, h - 40); ctx.lineTo(60, h - 40); ctx.stroke();
  ctx.fillStyle = '#f6e7c4'; for (const dx of [-8, 0, 8]) { ctx.beginPath(); ctx.arc(dx, 62, 4, 0, 7); ctx.fill(); }
  const P2 = q => ({ x: (q.x - 0.5) * w, y: h - 30 - q.y * (h - 90) });
  const exp = v => ({ x: 0.5 + (v > 0.6 ? (v - 0.6) * 0.5 : 0) - 0.08 * (1 - v), y: v });
  const act = v => ({ x: 0.5 - (v > 0.6 ? (v - 0.6) * 0.2 : 0) + 0.08 * (1 - v) * 0, y: v });
  ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 4; ctx.setLineDash([10, 8]); ctx.beginPath();
  for (let i = 0; i <= 30; i++) { const q = P2(exp(i / 30)); i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y); } ctx.stroke(); ctx.setLineDash([]);
  ctx.font = font(900, 18, F_TITLE); ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.fillText('EXPECTED', 96, 110);
  if (u > 0) {
    const act2 = v => ({ x: 0.42 + 0.08 * Math.pow(v, 2), y: v });
    ctx.strokeStyle = COL.red; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath();
    for (let i = 0; i <= 40; i++) { const q = P2(act2((i / 40) * u)); i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y); } ctx.stroke();
    const q = P2(act2(u)); drawBall(ctx, q.x, q.y, 10, t * 12);
  }
  if (txt) { ctx.font = font(900, 34, F_TITLE); textOutlined(ctx, txt, 0, h + 44, COL.yellow, COL.ink, 7); }
  ctx.restore();
}
function crown(ctx, x, y, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#f6c531'; ctx.strokeStyle = COL.ink; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-40, 0); ctx.lineTo(-44, -44); ctx.lineTo(-20, -20); ctx.lineTo(0, -54); ctx.lineTo(20, -20); ctx.lineTo(44, -44); ctx.lineTo(40, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = COL.red; for (const dx of [-22, 0, 22]) { ctx.beginPath(); ctx.arc(dx, -10, 5, 0, 7); ctx.fill(); }
  ctx.restore();
}

// =============== TITLE ===============
function sTitle(ctx, t) {
  drawBackdrop(ctx, t, { cheer: 0.4 });
  const k = prog(0.2, 1.0, t);
  ctx.save(); ctx.translate(960, 210); ctx.scale(lerp(0.3, 1, Ease.back(k)), lerp(0.3, 1, Ease.back(k)));
  ctx.textAlign = 'center';
  ctx.font = font(900, 180, F_TITLE); ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillText('RASHID KHAN', 8, 48);
  textOutlined(ctx, 'RASHID KHAN', 0, 40, COL.red, '#fff', 18);
  const kk = Ease.back(prog(T.afg, T.afg + 0.4, t));
  if (kk > 0) { ctx.save(); ctx.translate(0, 112); ctx.scale(kk, kk); ctx.font = font(900, 64, F_TITLE); textOutlined(ctx, "AFGHANISTAN'S SUPERSTAR", 0, 24, '#1f4fa8', '#fff', 12); ctx.restore(); }
  ctx.restore();
  const sk = prog(T.today, T.today + 0.9, t);
  if (sk > 0) {
    ctx.save(); ctx.font = font(400, 50, F_HAND); ctx.textAlign = 'center';
    const tw = ctx.measureText('greatest moments, as attempted by Gary').width;
    ctx.beginPath(); ctx.rect(960 - tw / 2 - 10, 355, (tw + 20) * sk, 80); ctx.clip();
    textOutlined(ctx, 'greatest moments, as attempted by Gary', 960, 405, '#2b4a8a', '#fff', 8);
    ctx.restore();
  }
  drawPerson(ctx, 1600, GY, -1, spinIdle(t), 'rashid');
  nameTag(ctx, t, T.title + 0.4, T.n5, 1600, GY - 440, 'RASHID KHAN');
  [[T.spin, 'LEG-SPIN'], [5.61, 'GOOGLY'], [6.99, 'BATS TOO']].forEach(([t0, txt], i) => label(ctx, t, t0, T.today, 1300 + i * 230, GY + 70, txt, '#1f4fa8', 32));
  if (t > T.today - 0.3) {
    const walkEnd = T.today + 1.4;
    const x = lerp(-120, 560, Ease.out(prog(T.today - 0.3, walkEnd, t)));
    let g;
    if (t < walkEnd) g = cyclePose(x + 120, { A: 26, lift: 16, lean: 3, hipY: -158, arm: 14 });
    else if (t < T.wrist) g = breathe(mix(P.stand, { hF: { x: 40, y: -250 }, eF: 1, ball: 'F' }, 1), t, 1.5);
    else g = breathe(mix(P.stand, { hF: { x: 30, y: -170 }, hB: { x: 40, y: -180 }, eF: -1, eB: -1, lean: 8 }, 1), t, 1.5);
    g.face = t > T.wrist ? { mouth: 'frown', eye: 'half', brow: -0.8, look: 0.4, lookY: 0.6 } : { mouth: 'smile', eye: 'open', brow: 0.2, look: 0.8 };
    drawPerson(ctx, x, GY, 1, g, 'garyField');
    if (t > T.wrist + 0.4) label(ctx, t, T.wrist + 0.4, 999, x, GY + 70, 'WRIST: SPRAINED', COL.red, 34);
  }
}

// =============== #5 THE GOOGLY ===============
const S5 = { Tr: 19.9, Tb: 22.6 }; S5.bowl = mkBowler(S5.Tr - 0.3, 290, 560);
const s5Ball = pathOf([[S5.Tr, REL.x, REL.y], [21.0, 1150, GY - 6], [S5.Tb, STUMP_G - 6, GY - 80], [S5.Tb + 0.6, 1880, GY - 8, 40]], true);
const playTurn = mix(P.block, { hip: { x: 14, y: -136 }, lean: 30, bat: { a: 26 }, grip: { x: 54, y: -150 }, face: { mouth: 'flat', eye: 'open', brow: 0.6, look: 0.6, lookY: 0.4 } }, 1);
function s5A(ctx, t) {
  let bat = t < 20.6 ? stanceIdle(t) : t < S5.Tb ? track(t, [[20.6, P.stance], [21.3, playTurn, 'out']]) : mix(playTurn, { head: 20, face: { mouth: 'o', eye: 'wide', brow: -0.8, look: -0.8 } }, 1);
  scene(ctx, t, {
    bowl: S5.bowl, batter: bat, ball: s5Ball, stumps: bowledStumps(t, S5.Tb),
    after: t2 => t2 > S5.Tb + 0.2 ? celebrate(t2) : breathe(mix(P.stand, { face: { mouth: 'smirk', look: 0.8 } }, 1), t2), cheer: t > S5.Tb ? 0.9 : 0.2,
    ump: t > S5.Tb + 0.5 ? () => P.umpireOut : null,
  });
  if (t > S5.Tr && t < S5.Tb + 0.3) pill(ctx, t, S5.Tr, S5.Tb + 0.3, 960, 690, '🐢  SLOW-MO');
  turnInset(ctx, t, 17.0, T.n5gary, 960, 150, clamp((t - S5.Tr) / (S5.Tb - S5.Tr)), t > 20.79 ? 'THE OTHER WAY!' : t > 16.9 ? 'LOOKS LIKE A LEG-BREAK' : '');
  impactBurst(ctx, t, S5.Tb, STUMP_G, GY - 80, 1.2);
  if (t > S5.Tb) bigWord(ctx, t, S5.Tb + 0.05, T.n5gary + 0.2, 560, 420, 'BOWLED!', COL.red, 100);
  nameTag(ctx, t, T.n5 + 0.3, 16.9, 430, GY - 430, 'RASHID KHAN');
  hud(ctx, t, '#5', 'THE GOOGLY', T.n5);
}
const G5 = { Tr: 25.3, Th: 29.5 }; G5.bowl = mkBowler(G5.Tr - 0.3, 290, 560);
const g5Ball = pathOf([[G5.Tr, REL.x, REL.y], [26.8, 760, GY - 560], [28.2, 620, GY - 620], [G5.Th, UMP_X + 14, GY - 340], [G5.Th + 0.7, UMP_X - 140, GY - 6, 40]], true);
function s5B(ctx, t) {
  const after = t2 => breathe(mix(P.stand, { face: { mouth: t2 > 27.8 ? 'o' : 'grin', eye: t2 > 27.8 ? 'wide' : 'open', look: 0.8, lookY: -0.6 } }, 1), t2);
  const afterDir = t2 => t2 > 27.6 ? -1 : 1;
  const ump = t2 => t2 < G5.Th ? breathe(mix(P.umpire, { face: { mouth: 'flat', look: 0.4, lookY: t2 > 28 ? -0.8 : 0 } }, 1), t2) : mix(sitDown, {}, Ease.in(prog(G5.Th, G5.Th + 0.35, t2)));
  scene(ctx, t, { bowl: G5.bowl, bowlerLook: 'garyField', after, afterDir, ump, batter: mix(stanceIdle(t), { face: { look: 0.8, lookY: -0.6 } }, 1), ball: g5Ball });
  if (t > 27.8 && t < G5.Th) label(ctx, t, 27.8, G5.Th, 960, 330, '...BACKWARDS?!', COL.ink, 48);
  impactBurst(ctx, t, G5.Th, UMP_X + 14, GY - 340, 1);
  if (t > G5.Th + 0.4) { const hp = personPoint(UMP_X, GY, 1, 1, ump(t), 'head'); dizzy(ctx, t, hp.x, hp.y - 40); }
  if (t > G5.Th) bigWord(ctx, t, G5.Th, 999, 860, 420, 'UMPIRE DOWN', COL.red, 90);
  turnBanner(ctx, t, T.n5gary);
  hud(ctx, t, '#5', 'THE GOOGLY', T.n5);
}

// =============== #4 SPEED ===============
const S4a = { Tr: 35.2 }; S4a.bowl = mkBowler(S4a.Tr - 0.3, 290, 900);
const S4b = { Tr: 37.35, Tb: 37.6 }; S4b.bowl = mkBowler(S4b.Tr - 0.3, 290, 900);
const s4BallA = pathOf([[S4a.Tr, REL.x, REL.y], [S4a.Tr + 0.18, 1200, GY - 6], [S4a.Tr + 0.32, 1730, GY - 150, 6]]);
const s4BallB = pathOf([[S4b.Tr, REL.x, REL.y], [S4b.Tr + 0.15, 1200, GY - 6], [S4b.Tb, STUMP_G - 6, GY - 80], [S4b.Tb + 0.6, 1880, GY - 8, 40]], true);
function stopwatch(ctx, t, x, y, secs, txt) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = '#fff'; ctx.strokeStyle = COL.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 0, 80, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = COL.ink; ctx.fillRect(-12, -102, 24, 18);
  const a = (secs / 60) * Math.PI * 2 - Math.PI / 2; ctx.strokeStyle = COL.red; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 64, Math.sin(a) * 64); ctx.stroke();
  if (txt) { ctx.font = font(900, 30, F_TITLE); ctx.textAlign = 'center'; textOutlined(ctx, txt, 0, 128, COL.yellow, COL.ink, 6); }
  ctx.restore();
}
function s4A(ctx, t) {
  const second = t > 36.3;
  const bat = !second ? stanceIdle(t) : t < S4b.Tb ? stanceIdle(t) : mix(P.stance, { face: { mouth: 'o', eye: 'wide', brow: -0.8, look: -0.6 } }, 1);
  const kp = !second && t > S4a.Tr + 0.32 ? mix(P.keeper, { hip: { x: 2, y: -116 }, lean: 30, hF: { x: 62, y: -152 }, hB: { x: 54, y: -146 }, ball: 'F' }, 1) : null;
  scene(ctx, t, {
    bowl: second ? S4b.bowl : S4a.bowl, batter: bat, keeper: kp, ball: second ? s4BallB : s4BallA, stumps: second ? bowledStumps(t, S4b.Tb) : {},
    after: t2 => t2 > S4b.Tb + 0.2 ? celebrate(t2) : breathe(P.stand, t2), cheer: t > S4b.Tb ? 0.9 : 0.3, ump: t > S4b.Tb + 0.5 ? () => P.umpireOut : null,
  });
  stopwatch(ctx, t, 960, 230, (t - 34.0) * 25, t > 34.35 ? 'QUICK FOR A SPINNER' : '');
  label(ctx, t, 36.39, T.n4gary, 520, GY + 70, 'SHORT RUN', COL.yellow, 34);
  label(ctx, t, 37.01, T.n4gary, 900, GY + 70, 'FAST ARM', COL.yellow, 34);
  if (t > 37.63) label(ctx, t, 37.63, T.n4gary, GARY_X - 20, GY - 430, 'NO TIME!', COL.red, 44);
  impactBurst(ctx, t, S4b.Tb, STUMP_G, GY - 80, 1.2);
  nameTag(ctx, t, T.n4 + 0.3, 34.3, 430, GY - 430, 'RASHID KHAN');
  hud(ctx, t, '#4', 'SPEED', T.n4);
}
const G4 = { Tr: 42.9 }; G4.bowl = mkBowler(G4.Tr - 0.3, 290, 1200);
function s4B(ctx, t) {
  const after = t2 => {
    if (t2 < 43.9) return mix(P.stand, { hip: { x: 30, y: -150 }, lean: 30, hB: { x: 90, y: -200 }, ball: 'B', face: { mouth: 'grin', eye: 'open', look: 0.8 } }, 1);
    return breathe(mix(P.stand, { hB: { x: 40, y: -320 }, eB: 1, ball: 'B', head: 14, face: { mouth: 'o', eye: 'wide', brow: -0.6, look: 0.6, lookY: -1 } }, 1), t2);
  };
  scene(ctx, t, { bowl: G4.bowl, bowlerLook: 'garyField', holdBall: true, after, batter: t > 43.3 ? mix(P.stance, { face: { mouth: 'flat', brow: 0.6, look: 0.8 } }, 1) : stanceIdle(t) });
  // speed lines behind Gary during the run-up
  if (t > G4.Tr - 1.4 && t < G4.Tr) { const bx = bowlerAt(t, G4.bowl).x; ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 5; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(bx - 70 - i * 10, GY - 320 + i * 60); ctx.lineTo(bx - 220 - i * 10, GY - 320 + i * 60); ctx.stroke(); } }
  if (t > 44.29) { const hp = personPoint(430, GY, 1, 1, after(t), 'hB'); ctx.strokeStyle = COL.red; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(hp.x + 4, hp.y - 6, 28, 0, 7); ctx.stroke(); label(ctx, t, 44.29, 999, hp.x + 220, hp.y - 30, '← STILL IN HAND', COL.red, 40); }
  if (t > 45.2) label(ctx, t, 45.2, 999, GARY_X - 20, GY - 430, '...waiting', COL.ink, 36);
  turnBanner(ctx, t, T.n4gary);
  hud(ctx, t, '#4', 'SPEED', T.n4);
}

// =============== #3 THE SNAKE SHOT ===============
const snakeLoad = { hip: { x: -6, y: -140 }, lean: 18, head: -14, fF: { x: 30, y: -8 }, fB: { x: -28, y: -8 }, bat: { a: 30 }, grip: { x: 30, y: -110 }, face: { mouth: 'flat', eye: 'open', brow: 0.7, look: 0.6, lookY: 0.5 } };
const snakeHit = { hip: { x: 0, y: -140 }, lean: 16, head: -10, fF: { x: 32, y: -8 }, fB: { x: -28, y: -8 }, bat: { a: 80 }, grip: { x: 40, y: -150 }, face: { mouth: 'open', eye: 'open', brow: 0.8, look: 0.8, lookY: -0.4 } };
const snakeBack = { hip: { x: -10, y: -150 }, lean: -6, head: 6, fF: { x: 30, y: -8 }, fB: { x: -30, y: -8 }, bat: { a: 205 }, grip: { x: -4, y: -300 }, eF: 1, eB: 1, face: { mouth: 'grin', eye: 'open', brow: 0.4, look: 0.8, lookY: -0.8 } };
const S3 = { Tr: 51.7, Tc: 52.4 }; S3.bowl = mkBowler(S3.Tr - 0.3, 290, 640);
const s3Ball = pathOf([[S3.Tr, REL.x, REL.y], [S3.Tc - 0.05, 1440, GY - 10], [S3.Tc, 1470, GY - 40], [54.4, 760, 140], [56.6, -160, 40]]);
function s3A(ctx, t) {
  const bat = t < S3.Tc - 0.4 ? stanceIdle(t) : track(t, [[S3.Tc - 0.4, P.stance], [S3.Tc - 0.1, snakeLoad, 'out'], [S3.Tc, snakeHit, 'in'], [53.2, snakeHit], [53.6, snakeBack, 'out']]);
  scene(ctx, t, { bowl: S3.bowl, bowlerLook: 'bowler', batter: bat, batLook: 'rashidBat', keepLook: 'keeper', slipLook: 'fielder', ball: s3Ball, cheer: t > 55.5 ? 1 : 0.3, ump: t > 55.9 ? () => P.umpireSix : null });
  label(ctx, t, 51.83, T.n3gary, 1300, 300, 'WHIP THE WRISTS', COL.yellow, 38);
  if (t > 53.6) label(ctx, t, 53.6, T.n3gary, 1300, 370, '🐍 SPRINGS BACK', '#1f4fa8', 38);
  if (t > 55.9) bigWord(ctx, t, 55.9, T.n3gary + 0.2, 700, 420, 'SIX!', COL.red, 130);
  nameTag(ctx, t, T.n3 + 0.3, 51.7, GARY_X - 20, GY - 440, 'RASHID KHAN');
  hud(ctx, t, '#3', 'THE SNAKE SHOT', T.n3);
}
const G3 = { Tr: 59.3, Tc: 60.0, Th: 62.2 }; G3.bowl = mkBowler(G3.Tr - 0.3, 290, 640);
const g3Ball = pathOf([[G3.Tr, REL.x, REL.y], [G3.Tc - 0.05, 1440, GY - 10], [G3.Tc + 0.6, 1300, GY - 6, 10], [G3.Tc + 1.6, 1100, GY - 4, 10]], true);
const bonk = { hip: { x: -14, y: -150 }, lean: -14, head: 20, fF: { x: 30, y: -8 }, fB: { x: -30, y: -8 }, bat: { a: 300 }, grip: { x: -20, y: -330 }, eF: 1, eB: 1, face: { mouth: 'o', eye: 'wide', brow: -0.8, look: 0.2 } };
function s3B(ctx, t) {
  let bat = t < G3.Tc - 0.4 ? stanceIdle(t) : track(t, [[G3.Tc - 0.4, P.stance], [G3.Tc - 0.1, snakeLoad, 'out'], [G3.Tc, mix(snakeHit, { bat: { a: 60 }, face: { mouth: 'o' } }, 1), 'in'], [60.3, snakeBack, 'out'], [61.9, snakeBack], [G3.Th, bonk, 'in']]);
  if (t > G3.Th + 0.4) bat = breathe(mix(bonk, { bat: { a: 200 }, grip: { x: 10, y: -200 }, lean: 6, face: { mouth: 'o', eye: 'half', brow: -0.8 } }, 1), t, 3);
  scene(ctx, t, { bowl: G3.bowl, bowlerLook: 'bowler', batter: bat, batLook: 'gary', keepLook: 'keeper', slipLook: 'fielder', ball: g3Ball });
  impactBurst(ctx, t, G3.Th, GARY_X - 10, GY - 380, 1);
  if (t > G3.Th + 0.4) { const hp = personPoint(GARY_X, GY, -1, 1, bat, 'head'); dizzy(ctx, t, hp.x, hp.y - 50); }
  if (t > G3.Th) bigWord(ctx, t, G3.Th, 999, 900, 380, 'BONK!', COL.red, 120);
  if (t > T.n3spring && t < G3.Th) label(ctx, t, T.n3spring, G3.Th, 1200, 300, '🐍 SPRINGS BACK...', '#1f4fa8', 40);
  turnBanner(ctx, t, T.n3gary);
  hud(ctx, t, '#3', 'THE SNAKE SHOT', T.n3);
}

// =============== #2 ONE HUNDRED ===============
const S2 = { Tr: 70.8, Tb: 71.35 }; S2.bowl = mkBowler(S2.Tr - 0.3, 290, 640);
const s2Ball = pathOf([[S2.Tr, REL.x, REL.y], [S2.Tr + 0.3, 1200, GY - 6], [S2.Tb, STUMP_G - 6, GY - 80], [S2.Tb + 0.6, 1880, GY - 8, 40]], true);
function s2A(ctx, t) {
  scene(ctx, t, {
    bowl: S2.bowl, batLook: 'maroonBat', ball: s2Ball, stumps: bowledStumps(t, S2.Tb),
    batter: t < S2.Tb ? stanceIdle(t) : mix(P.stance, { face: { mouth: 'o', eye: 'wide', brow: -0.8, look: -0.6 } }, 1),
    after: t2 => t2 > S2.Tb + 0.2 ? celebrate(t2) : breathe(P.stand, t2), cheer: t > S2.Tb ? 1 : 0.3, ump: t > S2.Tb + 0.4 ? () => P.umpireOut : null,
  });
  impactBurst(ctx, t, S2.Tb, STUMP_G, GY - 80, 1.2);
  famousCard(ctx, t, 67.5, 70.0, 'HARARE, 2018', 'ODI v West Indies');
  const n = t < S2.Tb + 0.1 ? 99 : 100;
  if (t > 70.0) scoreboard(ctx, t, 70.0, T.n2gary + 0.1, 640, 150, 'RASHID KHAN · ODI WICKETS', [['', String(n), n >= 100 ? COL.yellow : '#fff']], { w: 560, rh: 100 });
  if (t > 71.6) bigWord(ctx, t, 71.6, 73.1, 1200, 400, '100!', COL.red, 130);
  [[73.19, 'IN 44 MATCHES', COL.red], [75.03, 'FASTEST EVER', '#1f4fa8'], [76.39, 'AGED 19', COL.ink]].forEach(([t0, txt, c], i) => { if (t > t0) label(ctx, t, t0, T.n2gary, 1240, 300 + i * 70, txt, c, 46); });
  if (t > 75.4) label(ctx, t, 75.4, T.n2gary, 640, 420, 'PREVIOUS RECORD: 52 MATCHES', COL.ink, 30);
  hud(ctx, t, '#2', '100', T.n2);
}
const M2 = { s: 78.9, per: 0.9 };
function s2B(ctx, t) {
  const i = Math.max(0, Math.floor((t - M2.s) / M2.per)), st = M2.s + i * M2.per;
  const done = t > T.n2none;
  const bowl = mkBowler(st + 0.1, 290, 1600);
  const ball = pathOf([[st + 0.4, REL.x, REL.y], [st + 0.6, 1300, GY - 6], [st + 0.75, 1470, GY - 60], [st + 1.2, 800, GY - 200, 60]]);
  const batter = t > M2.s ? track(((t - st) / M2.per), [[0, P.stance], [0.6, P.backlift, 'out'], [0.8, P.block, 'in'], [1, P.stance]]) : stanceIdle(t);
  scene(ctx, t, {
    bowl: done ? null : bowl, ball: done ? null : ball, batter: mix(batter, { face: { mouth: 'smirk' } }, 1), batLook: 'maroonBat', bowlerLook: 'garyField', keepLook: 'keeper', slipLook: 'fielder',
    cheer: 0.05,
  });
  if (done) { const kn = kneel({ hF: { x: 40, y: -60 }, hB: { x: 20, y: -60 }, face: { mouth: 'open', eye: 'half', brow: -0.8, look: 0.4, lookY: 0.8 } }); drawPerson(ctx, 430, GY, 1, kn, 'garyField'); const hp = personPoint(430, GY, 1, 1, kn, 'head'); sweat(ctx, t, hp.x, hp.y); }
  if (t > M2.s && !done) pill(ctx, t, M2.s, T.n2none, 960, 610, '⏩  FAST FORWARD');
  const overs = Math.min(100, Math.round(100 * Ease.inOut(prog(M2.s, 81.5, t))));
  scoreboard(ctx, t, T.n2gary + 0.2, 999, 640, 150, "GARY'S FIGURES", [['OVERS', String(overs), '#fff'], ['WICKETS', '0', done ? COL.red : COL.yellow]], { w: 520, rh: 60 });
  if (done) bigWord(ctx, t, T.n2none, 999, 1200, 380, 'WICKETS: 0', COL.red, 100);
  turnBanner(ctx, t, T.n2gary);
  hud(ctx, t, '#2', '100', T.n2);
}

// =============== #1 THE T20 KING ===============
const S1 = { Tr: 92.1, Tb: 92.65 }; S1.bowl = mkBowler(S1.Tr - 0.3, 290, 640);
const s1Ball = pathOf([[S1.Tr, REL.x, REL.y], [S1.Tr + 0.3, 1200, GY - 6], [S1.Tb, STUMP_G - 6, GY - 80], [S1.Tb + 0.6, 1880, GY - 8, 40]], true);
function raceBars(ctx, t, x, y, rv) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = '#14223f'; rrect(ctx, -320, 0, 640, 200, 20); ctx.fill(); ctx.strokeStyle = COL.yellow; ctx.lineWidth = 5; ctx.stroke();
  ctx.font = font(900, 26, F_TITLE); ctx.fillStyle = COL.yellow; ctx.textAlign = 'center'; ctx.fillText('MOST T20 WICKETS EVER', 0, 38);
  const rows = rv >= 632 ? [['RASHID KHAN', rv, COL.red], ['DWAYNE BRAVO', 631, '#7a1f2b']] : [['DWAYNE BRAVO', 631, '#7a1f2b'], ['RASHID KHAN', rv, COL.red]];
  rows.forEach(([name, v, c], i) => {
    const yy = 64 + i * 64, wv = 360 * (v - 560) / 80;
    ctx.fillStyle = c; rrect(ctx, -110, yy, Math.max(20, wv), 44, 8); ctx.fill();
    ctx.font = font(900, 24, F_TITLE); ctx.fillStyle = '#fff'; ctx.textAlign = 'right'; ctx.fillText(name, -124, yy + 31);
    ctx.textAlign = 'left'; ctx.fillText(String(v), -100 + Math.max(20, wv), yy + 31);
  });
  ctx.restore();
}
function s1A(ctx, t) {
  if (t < 90.6) {
    drawBackdrop(ctx, t, { cheer: 0.7 });
    const g = breathe(mix(P.celebrate, { face: { mouth: 'grin', eye: 'happy' } }, 1), t, 2);
    drawPerson(ctx, 960, GY, -1, g, 'rashid');
    const hp = personPoint(960, GY, -1, 1, g, 'head');
    const ks = Ease.back(prog(86.44, 86.9, t)); if (ks > 0) crown(ctx, hp.x, lerp(hp.y - 300, hp.y - 46, ks), 1.1);
    if (t > 86.9) nameTag(ctx, t, 86.9, 90.6, 960, GY - 520, 'THE T20 KING', COL.yellow);
    famousCard(ctx, t, 88.3, 90.6, 'SA20, FEBRUARY 2025', 'passes Dwayne Bravo');
  } else {
    scene(ctx, t, {
      bowl: S1.bowl, ball: s1Ball, stumps: bowledStumps(t, S1.Tb), batLook: 'testBat', keepLook: 'keeper', slipLook: 'fielder',
      batter: t < S1.Tb ? stanceIdle(t) : mix(P.stance, { face: { mouth: 'o', eye: 'wide', brow: -0.8, look: -0.6 } }, 1),
      after: celebrate, cheer: t > S1.Tb ? 1 : 0.4, ump: t > S1.Tb + 0.4 ? () => P.umpireOut : null,
    });
    impactBurst(ctx, t, S1.Tb, STUMP_G, GY - 80, 1.2);
    const rv = t < S1.Tb ? 631 : Math.min(633, 631 + Math.floor((t - S1.Tb) / 0.5) + 1);
    raceBars(ctx, t, 960, 120, rv);
    if (t > 93.4) bigWord(ctx, t, 93.4, T.n1gary + 0.2, 1240, 420, 'NEW RECORD!', COL.red, 90);
    if (t > 96.51) label(ctx, t, 96.51, T.n1gary, 640, 420, 'AGED 26', COL.ink, 48);
    const bx = t < S1.bowl.tStride + 0.95 ? bowlerAt(t, S1.bowl).x : 430;
    if (bx > 0) crown(ctx, personPoint(bx, GY, 1, 1, t < S1.bowl.tStride + 0.95 ? bowlerAt(t, S1.bowl).pose : celebrate(t), 'head').x, personPoint(bx, GY, 1, 1, t < S1.bowl.tStride + 0.95 ? bowlerAt(t, S1.bowl).pose : celebrate(t), 'head').y - 46, 0.8);
  }
  hud(ctx, t, '#1', 'THE T20 KING', T.n1);
}
const M1 = { s: 98.9, per: 1.0 };
function s1B(ctx, t) {
  const i = Math.max(0, Math.floor((t - M1.s) / M1.per)), st = M1.s + i * M1.per;
  const bowl = mkBowler(st + 0.1, 290, 1600);
  const wide = i % 2 === 0;
  const ball = pathOf([[st + 0.4, REL.x, REL.y], [st + 0.65, 1200, GY - 6], [st + 0.95, 1760, wide ? GY - 300 : GY - 150, 6]]);
  const asleep = t > 103.0;
  const ump = t2 => asleep ? breathe(mix(P.umpire, { lean: 10, head: 16, face: { mouth: 'o', eye: 'closed', brow: 0, look: 0.4 } }, 1), t2, 3) : (wide && ((t2 - st) / M1.per) > 0.75 ? mix(P.umpire, { hF: { x: 40, y: -250 }, hB: { x: -40, y: -250 }, eF: -1, eB: -1 }, 1) : breathe(P.umpire, t2));
  scene(ctx, t, { bowl: t > M1.s - 0.6 ? bowl : null, ball: t > M1.s ? ball : null, bowlerLook: 'garyField', ump, keepLook: 'keeper', slipLook: 'fielder', cheer: 0.05 });
  // day turns to night
  const night = Ease.inOut(prog(100.0, 104.4, t));
  if (night > 0) {
    ctx.fillStyle = `rgba(12,20,52,${0.55 * night})`; ctx.fillRect(0, 0, W, H);
    ctx.globalAlpha = night; ctx.fillStyle = '#fff6d8'; ctx.beginPath(); ctx.arc(1560, 150, 50, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(12,20,52,1)'; ctx.globalAlpha = night * 0.55; ctx.beginPath(); ctx.arc(1584, 136, 46, 0, 7); ctx.fill(); ctx.globalAlpha = night;
    for (let k = 0; k < 40; k++) { const r = rng(k + 41); ctx.fillStyle = '#fff'; ctx.fillRect(r() * W, r() * 420, 3, 3); }
    ctx.globalAlpha = 1;
  }
  if (asleep) { ctx.font = font(900, 40, F_TITLE); ctx.textAlign = 'center'; textOutlined(ctx, 'Zzz', UMP_X + 40 + Math.sin(t * 2) * 10, GY - 440 - ((t * 30) % 30), '#fff', COL.ink, 6); }
  const balls = t > M1.s ? Math.min(99, 1 + i) + Math.floor(prog(102.0, 106.8, t) * 40) : 0;
  if (t > M1.s) pill(ctx, t, M1.s, 999, 960, 140, `THIS OVER: BALL ${balls}`);
  if (t > T.n1long) label(ctx, t, T.n1long, 999, 960, 230, 'LONGEST OVER EVER', COL.yellow, 50);
  if (t > T.n1still) bigWord(ctx, t, T.n1still, 999, 960, 380, 'STILL GOING...', COL.red, 90);
  turnBanner(ctx, t, T.n1gary);
  hud(ctx, t, '#1', 'THE T20 KING', T.n1);
}

// =============== OUTRO ===============
function sOutro(ctx, t) {
  drawBackdrop(ctx, t, { cheer: 0.3 });
  // right half is already night for Gary
  { const ng = ctx.createLinearGradient(760, 0, 1160, 0); ng.addColorStop(0, 'rgba(12,20,52,0)'); ng.addColorStop(1, 'rgba(12,20,52,0.5)'); ctx.fillStyle = ng; ctx.fillRect(760, 0, W - 760, H); }
  ctx.fillStyle = '#fff6d8'; ctx.beginPath(); ctx.arc(1600, 150, 44, 0, 7); ctx.fill();
  const rp = celebrate(t); drawPerson(ctx, 560, GY, 1, rp, 'rashid');
  const hp = personPoint(560, GY, 1, 1, rp, 'head'); crown(ctx, hp.x, hp.y - 46, 0.8);
  nameTag(ctx, t, T.outro + 0.2, 999, 560, GY - 560, 'OVER DONE. IN A HURRY.');
  const g = cyclePose(t * 260, { A: 24, lift: 14, lean: 8, hipY: -156, arm: 14 }); g.ball = 'F'; g.face = { mouth: 'open', eye: 'half', brow: -0.6, look: 0.6 };
  drawPerson(ctx, 1360, GY, 1, g, 'garyField');
  const gp = personPoint(1360, GY, 1, 1, g, 'head'); sweat(ctx, t, gp.x, gp.y);
  if (t > T.gary2 + 0.5) nameTag(ctx, t, T.gary2 + 0.5, 999, 1360, GY - 430, 'FINISHING TOMORROW', '#cfd6e4');
  drawCounter(ctx, t, 1 - prog(T.outro, T.outro + 0.4, t));
}

const OUT_TIMES = [G5.Th, 44.29, G3.Th, T.n2none, T.n1still];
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
