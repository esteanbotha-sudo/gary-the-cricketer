// Episode: Jimmy Anderson's greatest moments (as attempted by Gary — bowling).
'use strict';
const COUNTER_LABEL = 'TIMES GARY FAILED';
const DURATION = NARRATION_END;
const REL = { x: 359, y: GY - 372 };

const stanceIdle = t => breathe(P.stance, t, 1.2);
const keeperIdle = t => breathe(P.keeper, t, 1.2);
const slipIdle = t => breathe(mix(P.keeper, { hip: { x: 0, y: -122 }, lean: 30, head: -20, hF: { x: 50, y: -150 }, hB: { x: 44, y: -146 } }, 1), t, 1.2, 1);
const celebrate = t => breathe(mix(P.celebrate, { face: { mouth: 'grin', eye: 'happy' } }, 1), t, 2);
const keeperCatch = mix(P.keeper, { hip: { x: 2, y: -116 }, lean: 30, hF: { x: 62, y: -152 }, hB: { x: 54, y: -146 }, ball: 'F', face: { mouth: 'grin', look: 0.8 } }, 1);
const shine = t => breathe(mix(P.stand, { hF: { x: 30 + Math.sin(t * 9) * 16, y: -150 }, ball: 'F', face: { mouth: 'flat', eye: 'open', brow: 0.6, look: 0.8 } }, 1), t, 1.2);
const missShot = mix(P.block, { bat: { a: 24 }, face: { mouth: 'o', eye: 'wide', brow: -0.6, look: 0.4 } }, 1);
const shoulderArms = { hip: { x: -6, y: -156 }, lean: -4, head: 10, fF: { x: 36, y: -8 }, fB: { x: -28, y: -8 }, bat: { a: 170 }, grip: { x: 6, y: -340 }, eF: 1, eB: 1, face: { mouth: 'flat', eye: 'open', brow: 0.6, look: 0.6 } };
const sitDown = mix(P.stand, { hip: { x: -30, y: -62 }, lean: -26, head: 14, fF: { x: 70, y: -8 }, fB: { x: 50, y: -8 }, hF: { x: 40, y: -110 }, hB: { x: -30, y: -90 }, face: { mouth: 'o', eye: 'half', brow: -0.8 } }, 1);

// o: {bowl, after, afterDir, bowlerLook, batter, batLook, keeper, slip, ball, stumps, cheer, ump}
function scene(ctx, t, o) {
  fieldBase(ctx, t, o.cheer ?? 0.1);
  drawStumps(ctx, STUMP_B);
  drawPerson(ctx, UMP_X, GY, 1, o.ump ? o.ump(t) : breathe(P.umpire, t), 'umpire');
  if (o.bowl) {
    let bx = -400, bp = null, dir = 1;
    if (t < o.bowl.tStride + 0.95) { const r = bowlerAt(t, o.bowl); bx = r.x; bp = r.pose; }
    else { bx = o.afterX ?? 430; bp = o.after ? o.after(t) : breathe(mix(P.stand, { face: { mouth: 'flat', look: 0.8 } }, 1), t); dir = o.afterDir ? o.afterDir(t) : 1; }
    if (bx > -200) drawPerson(ctx, bx, GY, dir, bp, o.bowlerLook || 'anderson');
  }
  drawStumps(ctx, STUMP_G, o.stumps || {});
  drawPerson(ctx, GARY_X, GY, -1, o.batter || stanceIdle(t), o.batLook || 'testBat');
  drawPerson(ctx, 1776, GY, -1, o.keeper || keeperIdle(t), 'engKeeper');
  drawPerson(ctx, 1872, GY, -1, o.slip || slipIdle(t), 'engSlip');
  if (o.ball) drawBallPath(ctx, t, o.ball, { trail: 10 });
}
function bowledStumps(t, Tb) {
  return { s: [flyingPart(t, Tb, { x: 160, y: -620 }, 420, 80), flyingPart(t, Tb, { x: 300, y: -860 }, -700, -95), flyingPart(t, Tb, { x: 420, y: -560 }, 900, 92)], b: [flyingPart(t, Tb, { x: 200, y: -1000 }, 1500, 20), flyingPart(t, Tb, { x: 450, y: -900 }, -1300, -30)] };
}
function panel(ctx, t, t0, t1, x, y, w, h, title) {
  const s = popScale(t, t0, t1, 0.35, 0.2); if (s <= 0) return 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.2)'; rrect(ctx, -w / 2 + 6, 8, w, h, 18); ctx.fill();
  ctx.fillStyle = '#1d3260'; rrect(ctx, -w / 2, 0, w, h, 18); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.3)'; ctx.lineWidth = 3; ctx.stroke();
  ctx.font = font(900, 20, F_TITLE); ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.textAlign = 'center'; ctx.fillText(title, 0, 28);
  return s;
}
function endPanel(ctx) { ctx.restore(); }
// top-down pitch strip inside a panel; returns mapper from (u across 0..1, v along 0..1) to panel coords
function pitchStrip(ctx, w, h) {
  ctx.fillStyle = '#d9bf84'; ctx.fillRect(-40, 44, 80, h - 60);
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-60, 80); ctx.lineTo(60, 80); ctx.moveTo(-60, h - 40); ctx.lineTo(60, h - 40); ctx.stroke();
  ctx.fillStyle = '#f6e7c4'; for (const dx of [-8, 0, 8]) { ctx.beginPath(); ctx.arc(dx, 62, 4, 0, 7); ctx.fill(); }
  return q => ({ x: (q.x - 0.5) * w, y: h - 30 - q.y * (h - 90) });
}
function swingInset(ctx, t, t0, t1, x, y, path, u, txt) {
  const w = 300, h = 380;
  if (!panel(ctx, t, t0, t1, x, y, w, h, 'FROM ABOVE')) return;
  const P2 = pitchStrip(ctx, w, h);
  if (u > 0) {
    ctx.strokeStyle = COL.red; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath();
    for (let i = 0; i <= 40; i++) { const q = P2(path((i / 40) * u)); i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y); }
    ctx.stroke(); const q = P2(path(u)); drawBall(ctx, q.x, q.y, 10, t * 12);
  }
  if (txt) { ctx.font = font(900, 34, F_TITLE); textOutlined(ctx, txt, 0, h + 44, COL.yellow, COL.ink, 7); }
  endPanel(ctx);
}

// =============== TITLE ===============
function sTitle(ctx, t) {
  drawBackdrop(ctx, t, { cheer: 0.4 });
  const k = prog(0.2, 1.0, t);
  ctx.save(); ctx.translate(960, 210); ctx.scale(lerp(0.3, 1, Ease.back(k)), lerp(0.3, 1, Ease.back(k)));
  ctx.textAlign = 'center';
  ctx.font = font(900, 160, F_TITLE); ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillText('JIMMY ANDERSON', 8, 48);
  textOutlined(ctx, 'JIMMY ANDERSON', 0, 40, COL.red, '#fff', 18);
  const kk = Ease.back(prog(T.express, T.express + 0.4, t));
  if (kk > 0) { ctx.save(); ctx.translate(0, 112); ctx.scale(kk, kk); ctx.font = font(900, 64, F_TITLE); textOutlined(ctx, 'THE BURNLEY EXPRESS', 0, 24, '#1b2a4a', '#fff', 12); ctx.restore(); }
  ctx.restore();
  const sk = prog(T.today, T.today + 0.9, t);
  if (sk > 0) {
    ctx.save(); ctx.font = font(400, 50, F_HAND); ctx.textAlign = 'center';
    const tw = ctx.measureText('greatest moments, as attempted by Gary').width;
    ctx.beginPath(); ctx.rect(960 - tw / 2 - 10, 355, (tw + 20) * sk, 80); ctx.clip();
    textOutlined(ctx, 'greatest moments, as attempted by Gary', 960, 405, '#2b4a8a', '#fff', 8);
    ctx.restore();
  }
  drawPerson(ctx, 1600, GY, -1, shine(t), 'anderson');
  nameTag(ctx, t, T.title + 0.4, T.n5, 1600, GY - 440, 'JIMMY ANDERSON');
  if (t > T.best) label(ctx, t, T.best, T.n5, 1560, GY + 70, "ENGLAND'S No.1 TEST WICKET-TAKER", '#1b2a4a', 30);
  if (t > T.today - 0.3) {
    const walkEnd = T.today + 1.4;
    const x = lerp(-120, 560, Ease.out(prog(T.today - 0.3, walkEnd, t)));
    let g;
    if (t < walkEnd) g = cyclePose(x + 120, { A: 26, lift: 16, lean: 3, hipY: -158, arm: 14 });
    else if (t > T.warm && t < T.warm + 1.3) { const s = Math.sin((t - T.warm) * 10); g = mix(P.stand, { hF: { x: 10, y: -390 }, hB: { x: -10, y: -380 }, eF: 1, eB: 1, lean: s * 8 }, 1); }
    else g = breathe(mix(P.stand, { ball: 'F' }, 1), t, 1.5);
    g.face = { mouth: t > 11.66 ? 'smirk' : 'smile', eye: 'open', brow: 0.2, look: 0.8 };
    drawPerson(ctx, x, GY, 1, g, 'garyField');
    if (t > 11.66) label(ctx, t, 11.66, 999, x, GY + 70, 'WARM-UP: 1 STRETCH', COL.ink, 34);
  }
}

// =============== #5 THE SWING ===============
const S5a = { Tr: 17.2, Tb: 17.7 }; S5a.bowl = mkBowler(S5a.Tr - 0.3, 290, 700);
const S5b = { Tr: 19.5, Tb: 20.0 }; S5b.bowl = mkBowler(S5b.Tr - 0.3, 290, 1500);
const s5BallA = pathOf([[S5a.Tr, REL.x, REL.y], [S5a.Tr + 0.3, 1150, GY - 6], [S5a.Tb, 1560, GY - 150, 10], [S5a.Tb + 0.3, 1730, GY - 160, 6]]);
const s5BallB = pathOf([[S5b.Tr, REL.x, REL.y], [S5b.Tr + 0.3, 1200, GY - 6], [S5b.Tb, STUMP_G - 6, GY - 80], [S5b.Tb + 0.6, 1880, GY - 8, 40]], true);
const outTop = u => ({ x: 0.5 + 0.2 * Math.pow(u, 2.5), y: u });
const inTop = u => ({ x: 0.7 - 0.2 * Math.pow(u, 2.5), y: u });
function s5A(ctx, t) {
  const second = t > 18.5;
  const bowl = second ? S5b.bowl : S5a.bowl;
  let bat;
  if (!second) bat = t < S5a.Tb - 0.25 ? stanceIdle(t) : track(t, [[S5a.Tb - 0.25, P.stance], [S5a.Tb, missShot, 'out'], [18.4, P.stance]]);
  else bat = t < S5b.Tb - 0.3 ? stanceIdle(t) : t < 20.6 ? track(t, [[S5b.Tb - 0.3, P.stance], [S5b.Tb - 0.05, shoulderArms, 'out']]) : mix(shoulderArms, { face: { mouth: 'o', eye: 'wide', brow: -0.8, look: -0.6 }, head: 20 }, 1);
  const kp = !second && t > S5a.Tb + 0.3 ? keeperCatch : null;
  scene(ctx, t, {
    bowl, batter: bat, keeper: kp, ball: second ? s5BallB : s5BallA, stumps: second ? bowledStumps(t, S5b.Tb) : {},
    after: t2 => t2 > S5b.Tb + 0.2 ? celebrate(t2) : breathe(P.stand, t2), cheer: t > S5b.Tb ? 0.9 : 0.2,
    ump: t > S5b.Tb + 0.5 ? () => P.umpireOut : null,
  });
  if (!second) swingInset(ctx, t, 16.6, 18.5, 960, 150, outTop, clamp((t - S5a.Tr) / (S5a.Tb - S5a.Tr)), t > 17.4 ? 'AWAY...' : '');
  else swingInset(ctx, t, 18.6, T.n5gary, 960, 150, inTop, clamp((t - S5b.Tr) / (S5b.Tb - S5b.Tr)), t > 19.7 ? '...OR BACK IN' : '');
  if (t > S5a.Tb && t < 18.5) label(ctx, t, S5a.Tb, 18.5, 1560, GY - 420, 'BEATEN!', COL.red, 44);
  impactBurst(ctx, t, S5b.Tb, STUMP_G, GY - 80, 1.2);
  if (t > S5b.Tb) bigWord(ctx, t, S5b.Tb + 0.05, T.n5gary + 0.2, 560, 420, 'BOWLED!', COL.red, 100);
  if (t > T.n5s + 4.78) label(ctx, t, T.n5s + 4.78, T.n5gary, GARY_X - 20, GY - 430, '???', COL.ink, 56);
  nameTag(ctx, t, T.n5 + 0.3, 16.6, 430, GY - 430, 'JIMMY ANDERSON');
  hud(ctx, t, '#5', 'THE SWING', T.n5);
}
const G5 = { Tr: 24.4 }; G5.Tb = 25.6; G5.bowl = mkBowler(G5.Tr - 0.3, 290, 640);
const g5Ball = pathOf([[G5.Tr, REL.x, REL.y], [G5.Tr + 0.7, 1150, GY - 6, 20], [G5.Tb, 1520, GY - 90, 10], [G5.Tb + 1.2, 1000, GY - 4, 20]], true);
const straightTop = u => ({ x: 0.5, y: u });
function s5B(ctx, t) {
  const spinS = 27.4, spinE = 28.7;
  const after = t2 => {
    if (t2 < spinS) return breathe(mix(P.stand, { face: { mouth: t2 > T.n5straight ? 'flat' : 'grin', look: 0.8 } }, 1), t2);
    if (t2 < spinE) return mix(P.stand, { hF: { x: 90, y: -300 }, hB: { x: -90, y: -300 }, eF: 1, eB: -1, fB: { x: -12, y: -40 }, face: { mouth: 'open', eye: 'wide', brow: -0.6 } }, 1);
    return mix(sitDown, {}, Ease.in(prog(spinE, spinE + 0.3, t2)));
  };
  const afterDir = t2 => (t2 > spinS && t2 < spinE) ? (Math.sin((t2 - spinS) * 26) > 0 ? 1 : -1) : 1;
  const bat = t < G5.Tb - 0.3 ? stanceIdle(t) : track(t, [[G5.Tb - 0.3, P.stance], [G5.Tb, P.block, 'out']]);
  scene(ctx, t, { bowl: G5.bowl, bowlerLook: 'garyField', after, afterDir, batter: mix(bat, { face: { mouth: t > G5.Tb ? 'smirk' : 'flat' } }, 1), ball: g5Ball });
  swingInset(ctx, t, G5.Tr - 0.2, T.n5spin - 0.2, 960, 150, straightTop, clamp((t - G5.Tr) / (G5.Tb - G5.Tr)), t > T.n5straight ? 'SWING: 0°' : '');
  if (t > spinE + 0.3) { const hp = personPoint(430, GY, 1, 1, after(t), 'head'); dizzy(ctx, t, hp.x, hp.y - 40); }
  if (t > T.n5spin) bigWord(ctx, t, T.n5spin, 999, 760, 330, 'GARY: 720°', COL.red, 90);
  turnBanner(ctx, t, T.n5gary);
  hud(ctx, t, '#5', 'THE SWING', T.n5);
}

// =============== #4 THE DEBUT ===============
const S4 = { Tr: 34.2, Tb: 34.7 }; S4.bowl = mkBowler(S4.Tr - 0.3, 290, 640);
const s4Ball = pathOf([[S4.Tr, REL.x, REL.y], [S4.Tr + 0.3, 1200, GY - 6], [S4.Tb, STUMP_G - 6, GY - 80], [S4.Tb + 0.6, 1880, GY - 8, 40]], true);
function s4A(ctx, t) {
  scene(ctx, t, {
    bowl: S4.bowl, batLook: 'zimTest', ball: s4Ball, stumps: bowledStumps(t, S4.Tb),
    batter: t < S4.Tb ? stanceIdle(t) : mix(P.stance, { face: { mouth: 'o', eye: 'wide', brow: -0.8, look: -0.6 } }, 1),
    after: t2 => t2 > S4.Tb + 0.2 ? celebrate(t2) : breathe(P.stand, t2), cheer: t > S4.Tb ? 0.9 : 0.3,
    ump: t > S4.Tb + 0.4 ? () => P.umpireOut : null,
  });
  impactBurst(ctx, t, S4.Tb, STUMP_G, GY - 80, 1.2);
  famousCard(ctx, t, 32.3, 34.1, "LORD'S, 2003", 'Test debut, v Zimbabwe');
  // wickets tally: five W icons, runs to 73
  const wT = [34.75, 35.31, 35.55, 36.04, 36.54];
  const nW = wT.filter(x => t > x).length;
  if (t > 34.75) {
    const runs = Math.round(73 * Ease.out3(prog(35.0, 36.9, t)));
    scoreboard(ctx, t, 34.75, T.n4gary + 0.1, 1340, 140, 'J. ANDERSON · DEBUT', [['WICKETS', String(nW), COL.yellow], ['RUNS', String(runs), '#fff']], { w: 520, rh: 60 });
    wT.forEach((x, i) => { const s = popScale(t, x, T.n4gary + 0.1, 0.25, 0.2); if (s <= 0) return; ctx.save(); ctx.translate(1140 + i * 100, 400); ctx.scale(s, s); ctx.fillStyle = COL.red; ctx.beginPath(); ctx.arc(0, 0, 38, 0, 7); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.stroke(); ctx.font = font(900, 44, F_TITLE); ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.fillText('W', 0, 16); ctx.restore(); });
  }
  if (t > 36.9) bigWord(ctx, t, 36.9, T.n4gary + 0.2, 600, 430, '5 for 73', COL.red, 100);
  hud(ctx, t, '#4', 'THE DEBUT', T.n4);
}
const G4 = { Tr: 39.9 }; G4.bowl = mkBowler(G4.Tr - 0.3, 290, 640);
const g4Ball = pathOf([[G4.Tr, REL.x, REL.y], [G4.Tr + 0.35, 1200, GY - 6], [G4.Tr + 0.6, 1530, GY - 110, 10], [G4.Tr + 1.6, 1000, GY - 4, 20]], true);
const warnT = [41.7, 42.2, 42.7, 43.2, 43.7];
function garyPitchX(t) {
  // after the delivery he trots down the pitch, then marches up and down it
  const t0 = G4.Tr + 0.65;
  if (t < t0) return 430;
  if (t < 41.3) return lerp(430, 1150, Ease.inOut(prog(t0, 41.3, t)));
  if (t < T.n4off) return 1150 - 380 * (0.5 - 0.5 * Math.cos((t - 41.3) * 2.2));
  return lerp(1150 - 380 * (0.5 - 0.5 * Math.cos((T.n4off - 41.3) * 2.2)), -200, Ease.in(prog(T.n4off + 0.2, 47.0, t)));
}
function s4B(ctx, t) {
  fieldBase(ctx, t, 0.1);
  // footprints on the pitch
  const t0 = G4.Tr + 0.65;
  if (t > t0) {
    ctx.fillStyle = 'rgba(90,60,30,0.45)';
    for (let i = 0; i < 40; i++) { const tt = t0 + i * 0.14; if (tt > Math.min(t, T.n4off)) break; const x = garyPitchX(tt); ctx.beginPath(); ctx.ellipse(x + (i % 2 ? 8 : -8), GY + 6 + (i % 2) * 8, 12, 5, 0, 0, 7); ctx.fill(); }
  }
  drawStumps(ctx, STUMP_B);
  const nWarn = warnT.filter(x => t > x).length;
  const wag = t > 41.6 && t < T.n4off ? mix(P.umpireOut, { hF: { x: 60 + Math.sin(t * 14) * 30, y: -330 }, face: { mouth: 'frown', brow: 1, look: 0.6 } }, 1) : t >= T.n4off ? mix(P.umpireOut, { hF: { x: -120, y: -300 } }, 1) : breathe(P.umpire, t);
  drawPerson(ctx, UMP_X, GY, 1, wag, 'umpire');
  let gx = -400, gp = null, gdir = 1;
  if (t < G4.bowl.tStride + 0.65) { const r = bowlerAt(t, G4.bowl); gx = r.x; gp = r.pose; }
  else {
    gx = garyPitchX(t); const v = garyPitchX(t + 0.02) - gx; gdir = v < -0.01 ? -1 : 1;
    gp = cyclePose(t * 300, { A: 24, lift: 14, lean: 4, hipY: -158, arm: 14 });
    gp.face = t > T.n4off ? { mouth: 'frown', eye: 'half', brow: -0.6, look: 0.4 } : { mouth: 'grin', eye: 'open', brow: 0.2, look: 0.8 };
  }
  drawStumps(ctx, STUMP_G);
  drawPerson(ctx, GARY_X, GY, -1, mix(t > 41.5 ? P.stand : stanceIdle(t), { face: { mouth: 'flat', brow: 0.8, look: 0.8 } }, 1), 'testBat');
  drawPerson(ctx, 1776, GY, -1, keeperIdle(t), 'engKeeper');
  if (gx > -200) drawPerson(ctx, gx, GY, gdir, gp, 'garyField');
  drawBallPath(ctx, t, g4Ball, { trail: 10 });
  if (t > 41.3 && t < T.n4off) label(ctx, t, 41.3, T.n4off, 960, GY + 70, 'DANGER AREA', COL.red, 34);
  warnT.forEach((x, i) => { const s = popScale(t, x, 999, 0.25, 0.2); if (s <= 0) return; ctx.save(); ctx.translate(560 + i * 130, 300); ctx.rotate(-0.1 + i * 0.05); ctx.scale(s, s); ctx.fillStyle = COL.yellow; rrect(ctx, -44, -60, 88, 120, 10); ctx.fill(); ctx.strokeStyle = COL.ink; ctx.lineWidth = 5; ctx.stroke(); ctx.font = font(900, 64, F_TITLE); ctx.fillStyle = COL.ink; ctx.textAlign = 'center'; ctx.fillText(String(i + 1), 0, 22); ctx.restore(); });
  if (nWarn > 0) label(ctx, t, 41.7, 999, 820, 410, `WARNINGS: ${nWarn}`, COL.ink, 40);
  if (t > T.n4off) bigWord(ctx, t, T.n4off, 999, 1300, 300, 'TAKEN OFF', COL.red, 90);
  turnBanner(ctx, t, T.n4gary);
  hud(ctx, t, '#4', 'THE DEBUT', T.n4);
}

// =============== #3 ACCURACY ===============
const S3 = { Tr: 49.6 }; S3.Tb = S3.Tr + 0.55; S3.bowl = mkBowler(S3.Tr - 0.3, 290, 640);
const s3Ball = pathOf([[S3.Tr, REL.x, REL.y], [S3.Tr + 0.3, 1200, GY - 6], [S3.Tb, 1520, GY - 90, 10], [S3.Tb + 1.0, 1300, GY - 4, 10]], true);
const dotsT = Array.from({ length: 16 }, (_, i) => 50.2 + i * 0.32);
function pitchMap(ctx, t, t0, t1, x, y, dots, title, ringTxt) {
  const w = 340, h = 420;
  if (!panel(ctx, t, t0, t1, x, y, w, h, title)) return;
  const P2 = pitchStrip(ctx, w, h);
  const ring = P2({ x: 0.53, y: 0.72 });
  ctx.strokeStyle = COL.yellow; ctx.lineWidth = 4; ctx.setLineDash([8, 6]); ctx.beginPath(); ctx.arc(ring.x, ring.y, 26, 0, 7); ctx.stroke(); ctx.setLineDash([]);
  for (const d of dots) { if (t < d.t) continue; const q = P2(d); const a = clamp((t - d.t) / 0.15); ctx.globalAlpha = a; ctx.fillStyle = d.c || COL.red; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(q.x, q.y, 8, 0, 7); ctx.fill(); ctx.stroke(); ctx.globalAlpha = 1; }
  if (ringTxt) { ctx.font = font(900, 30, F_TITLE); ctx.textAlign = 'center'; textOutlined(ctx, ringTxt, 0, h + 42, COL.yellow, COL.ink, 7); }
  endPanel(ctx);
}
function s3A(ctx, t) {
  const bat = t < S3.Tb - 0.3 ? stanceIdle(t) : t < 54.3 ? track(t, [[S3.Tb - 0.3, P.stance], [S3.Tb, P.block, 'out'], [S3.Tb + 0.8, P.stance]]) : mix(P.stance, { face: { mouth: 'frown', brow: -0.8, look: 0.4 } }, 1);
  scene(ctx, t, { bowl: S3.bowl, after: shine, batter: bat, ball: s3Ball, cheer: 0.2 });
  const dots = dotsT.map((d, i) => { const r = rng(i + 5); return { t: d, x: 0.53 + (r() - 0.5) * 0.06, y: 0.72 + (r() - 0.5) * 0.05 }; });
  pitchMap(ctx, t, 50.0, T.n3gary, 960, 110, dots, 'PITCH MAP', t > 50.9 ? 'SAME SPOT' : '');
  const overs = Math.min(6, Math.floor(prog(52.85, 54.4, t) * 6));
  if (t > 52.85) scoreboard(ctx, t, 52.85, T.n3gary, 1560, 150, 'MAIDENS IN A ROW', [['OVERS', String(Math.max(1, overs)), COL.yellow], ['RUNS', '0', '#fff']], { w: 420, rh: 56 });
  if (t > 54.3) label(ctx, t, 54.3, T.n3gary, GARY_X - 20, GY - 430, 'CAN\'T SCORE', COL.ink, 38);
  nameTag(ctx, t, T.n3 + 0.3, 50.0, 430, GY - 430, 'JIMMY ANDERSON');
  hud(ctx, t, '#3', 'ACCURACY', T.n3);
}
const G3 = { Tr: 57.4 }; G3.bowl = mkBowler(G3.Tr - 0.3, 290, 640);
const g3Ball = pathOf([[G3.Tr, REL.x, REL.y], [G3.Tr + 1.0, 2100, -200, 500]]);
const carHits = [59.3, 59.98, 60.6];
function carPark(ctx, t, t0, t1, x, y) {
  const w = 560, h = 330;
  if (!panel(ctx, t, t0, t1, x, y, w, h, 'MEANWHILE, IN THE CAR PARK')) return;
  ctx.fillStyle = '#6b7280'; ctx.fillRect(-w / 2 + 10, 230, w - 20, h - 240);
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; for (const lx of [-200, 200]) { ctx.beginPath(); ctx.moveTo(lx, 236); ctx.lineTo(lx, h - 14); ctx.stroke(); }
  const alarm = t > T.n3car && Math.floor(t * 6) % 2 === 0;
  ctx.save(); ctx.translate(0, 210);
  ctx.fillStyle = '#c8102e'; ctx.strokeStyle = COL.ink; ctx.lineWidth = 4;
  rrect(ctx, -170, -60, 340, 80, 18); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-110, -60); ctx.lineTo(-70, -120); ctx.lineTo(80, -120); ctx.lineTo(120, -60); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#bfe3ff'; ctx.beginPath(); ctx.moveTo(-90, -64); ctx.lineTo(-62, -110); ctx.lineTo(0, -110); ctx.lineTo(0, -64); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(10, -64); ctx.lineTo(10, -110); ctx.lineTo(74, -110); ctx.lineTo(102, -64); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = COL.ink; for (const wx of [-100, 100]) { ctx.beginPath(); ctx.arc(wx, 22, 28, 0, 7); ctx.fill(); }
  ctx.fillStyle = alarm ? '#ffd93b' : '#fff7c2'; ctx.beginPath(); ctx.arc(160, -30, 10, 0, 7); ctx.fill(); ctx.fillStyle = alarm ? '#ff6b3b' : '#ffb3a6'; ctx.beginPath(); ctx.arc(-160, -30, 10, 0, 7); ctx.fill();
  // cracks where the balls hit (same spot)
  const n = carHits.filter(x => t > x).length;
  if (n) { ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.5; for (let k = 0; k < n * 4; k++) { const a = k * 1.7; ctx.beginPath(); ctx.moveTo(40, -90); ctx.lineTo(40 + Math.cos(a) * (14 + n * 7), -90 + Math.sin(a) * (10 + n * 4)); ctx.stroke(); } }
  ctx.restore();
  for (const ht of carHits) { if (t > ht - 0.35 && t < ht) { const u = (t - (ht - 0.35)) / 0.35; drawBall(ctx, lerp(-w / 2, 40, u), lerp(60, 120, u) - Math.sin(u * Math.PI) * 30, 10, t * 12); } }
  if (alarm) { ctx.font = font(900, 34, F_TITLE); ctx.textAlign = 'center'; textOutlined(ctx, 'WEE-OO WEE-OO', 0, 100, COL.yellow, COL.ink, 6); }
  ctx.font = font(900, 30, F_TITLE); ctx.textAlign = 'center'; textOutlined(ctx, `HITS: ${n}`, w / 2 - 80, 70, '#fff', COL.ink, 6);
  endPanel(ctx);
}
function s3B(ctx, t) {
  scene(ctx, t, { bowl: G3.bowl, bowlerLook: 'garyField', after: t2 => breathe(mix(P.stand, { hF: { x: 70, y: -330 }, eF: 1, face: { mouth: t2 > T.n3car ? 'o' : 'grin', eye: t2 > T.n3car ? 'wide' : 'open', look: 0.8, lookY: -0.6 } }, 1), t2), batter: mix(stanceIdle(t), { face: { look: 0.8, lookY: -0.8 } }, 1), ball: g3Ball });
  if (t > G3.Tr + 0.5 && t < 59.0) label(ctx, t, G3.Tr + 0.5, 59.0, 1300, 300, 'OVER EVERYONE...', COL.ink, 40);
  carPark(ctx, t, 58.9, 999, 960, 140);
  if (t > T.n3car) label(ctx, t, T.n3car, 999, 960, 560, 'THE SAME CAR', COL.red, 54);
  turnBanner(ctx, t, T.n3gary);
  hud(ctx, t, '#3', 'ACCURACY', T.n3);
}

// =============== #2 SEVEN HUNDRED ===============
const S2 = { Tr: 70.4, Te: 70.95, Tk: 71.3 }; S2.bowl = mkBowler(S2.Tr - 0.3, 290, 640);
const s2Ball = pathOf([[S2.Tr, REL.x, REL.y], [S2.Tr + 0.3, 1150, GY - 6], [S2.Te, 1500, GY - 120, 10], [S2.Tk, 1730, GY - 160, 6]]);
function s2A(ctx, t) {
  const edge = mix(P.block, { bat: { a: 22 }, face: { mouth: 'o', eye: 'wide', brow: -0.6 } }, 1);
  const bat = t < S2.Te - 0.25 ? stanceIdle(t) : t < 72 ? track(t, [[S2.Te - 0.25, P.stance], [S2.Te, edge, 'out']]) : mix(P.stand, { head: 16, face: { mouth: 'frown', eye: 'half', brow: -0.6, look: -0.6 } }, 1);
  scene(ctx, t, {
    bowl: S2.bowl, batLook: 'indiaTest', batter: bat, ball: s2Ball, keeper: t > S2.Tk ? (t > 71.9 ? celebrate(t) : keeperCatch) : null,
    after: t2 => t2 > S2.Tk + 0.1 ? breathe(mix(P.celebrate, { hF: { x: 40, y: -400 }, ball: 'F', face: { mouth: 'grin', eye: 'happy' } }, 1), t2, 2) : breathe(P.stand, t2),
    cheer: t > S2.Tk ? 1 : 0.3, ump: t > S2.Tk + 0.4 ? () => P.umpireOut : null,
  });
  impactBurst(ctx, t, S2.Te, 1500, GY - 120, 0.5);
  famousCard(ctx, t, 67.2, 69.9, 'DHARAMSALA, 2024', 'India v England, 5th Test');
  nameTag(ctx, t, 70.0, S2.Tk, GARY_X - 20, GY - 440, 'KULDEEP YADAV', '#cfd6e4');
  if (t > S2.Tk && t < 72.1) label(ctx, t, S2.Tk, 72.1, 1600, GY - 420, 'CAUGHT BEHIND!', COL.red, 40);
  const n = t < S2.Tk + 0.1 ? 699 : 700;
  if (t > 69.9) scoreboard(ctx, t, 69.9, T.n2gary + 0.1, 640, 150, 'J. ANDERSON · TEST WICKETS', [['', String(n), n >= 700 ? COL.yellow : '#fff']], { w: 560, rh: 100 });
  if (t > 72.0) {
    bigWord(ctx, t, 72.0, T.n2gary + 0.3, 1180, 380, '700!', COL.red, 140);
    for (let i = 0; i < 50; i++) { const r = rng(i + 9); const y = ((t - 72.0) * (90 + r() * 140) + r() * 1100) % 1150 - 60; ctx.fillStyle = ['#f6c531', '#1b2a4a', '#ffffff', '#c8102e'][i % 4]; ctx.save(); ctx.translate(r() * W, y); ctx.rotate(t * 3 + i); ctx.fillRect(-6, -3, 12, 6); ctx.restore(); }
  }
  if (t > 72.16) label(ctx, t, 72.16, T.n2gary, 640, 400, 'FIRST FAST BOWLER EVER', '#1b2a4a', 40);
  hud(ctx, t, '#2', '700', T.n2);
}
function s2B(ctx, t) {
  drawBackdrop(ctx, t, { cheer: 0.05 });
  // lunch table
  const TX = 1240;
  ctx.fillStyle = '#e9e2d0'; ctx.strokeStyle = COL.ink; ctx.lineWidth = 4;
  rrect(ctx, TX - 260, GY - 190, 420, 26, 6); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#8a5a34'; ctx.fillRect(TX - 240, GY - 164, 16, 164); ctx.fillRect(TX + 124, GY - 164, 16, 164);
  // stack of empty plates grows
  const plates = Math.floor(prog(T.n2gary + 0.4, 80.0, t) * 7) + (t > 81.0 ? 1 : 0);
  for (let i = 0; i < plates; i++) { ctx.fillStyle = '#fff'; ctx.strokeStyle = '#9aa3b2'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(TX + 60, GY - 196 - i * 9, 52, 9, 0, 0, 7); ctx.fill(); ctx.stroke(); }
  // stool + Gary
  ctx.fillStyle = '#8a5a34'; ctx.fillRect(TX - 470, GY - 100, 110, 16); ctx.fillRect(TX - 430, GY - 84, 16, 84);
  const chew = Math.sin(t * 9);
  const eat = mix(P.stand, { hip: { x: -10, y: -104 }, lean: 6, head: -4, fF: { x: 70, y: -8 }, fB: { x: 56, y: -8 }, hF: { x: 70 + chew * 30, y: -230 - Math.max(0, chew) * 40 }, hB: { x: 80, y: -180 }, eF: -1, face: { mouth: chew > 0 ? 'open' : 'grin', eye: 'happy', look: 0.6 } }, 1);
  drawPerson(ctx, TX - 410, GY, 1, eat, 'garyField');
  // calorie counter
  const cal = Math.round(700 * Ease.out3(prog(T.n2gary + 0.4, 79.9, t)));
  ctx.save(); ctx.translate(420, 330);
  ctx.fillStyle = '#14223f'; rrect(ctx, -260, 0, 520, 190, 20); ctx.fill(); ctx.strokeStyle = COL.yellow; ctx.lineWidth = 5; ctx.stroke();
  ctx.font = font(900, 28, F_TITLE); ctx.fillStyle = COL.yellow; ctx.textAlign = 'center'; ctx.fillText(t > T.n2cal ? '🍰 CALORIES' : 'GARY IS ON...', 0, 44);
  ctx.font = font(900, 104, F_TITLE); ctx.fillStyle = '#fff'; ctx.fillText(String(cal), 0, 160);
  ctx.restore();
  // clock
  ctx.save(); ctx.translate(1640, 280); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, 80, 0, 7); ctx.fill(); ctx.strokeStyle = COL.ink; ctx.lineWidth = 6; ctx.stroke();
  const hr = 11 + prog(T.n2gary, 83, t) * 0.4, a = (hr / 12) * Math.PI * 2 - Math.PI / 2, m = hr * Math.PI * 2 - Math.PI / 2;
  ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 44, Math.sin(a) * 44); ctx.stroke(); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(m) * 66, Math.sin(m) * 66); ctx.stroke();
  ctx.restore();
  if (t > T.n2lunch) label(ctx, t, T.n2lunch, 999, 1640, 420, 'LUNCH IS AT 1', COL.red, 40);
  if (t > T.n2lunch + 0.5) label(ctx, t, T.n2lunch + 0.5, 999, 420, 580, 'AND IT\'S 11:20', COL.ink, 40);
  turnBanner(ctx, t, T.n2gary);
  hud(ctx, t, '#2', '700', T.n2);
}

// =============== #1 TWENTY-ONE YEARS ===============
const M1 = { s: 85.4, per: 1.25, n: 4 };
function s1A(ctx, t) {
  const i = clamp(Math.floor((t - M1.s) / M1.per), 0, M1.n - 1);
  const inM = t > M1.s - 1 && t < M1.s + M1.n * M1.per;
  const st = M1.s + i * M1.per;
  const bowl = mkBowler(st + 0.3, 290, 1500);
  const ball = pathOf([[st + 0.6, REL.x, REL.y], [st + 0.9, 1200, GY - 6], [st + 1.1, STUMP_G - 6, GY - 80], [st + 1.7, 1880, GY - 8, 40]], true);
  const waving = t > 90.6;
  if (!waving) {
    scene(ctx, t, { bowl: inM ? bowl : null, ball: inM ? ball : null, stumps: inM ? bowledStumps(t, st + 1.1) : {}, batLook: ['wiTest', 'indiaTest', 'zimTest', 'testBat'][i], cheer: 0.6, after: celebrate });
    if (inM) { pill(ctx, t, M1.s - 0.6, M1.s + M1.n * M1.per, 960, 140, '⏩  FAST FORWARD'); impactBurst(ctx, t, st + 1.1, STUMP_G, GY - 80, 0.9); }
  } else {
    // the last walk off at Lord's: everyone applauds
    fieldBase(ctx, t, 1);
    const x = lerp(900, 640, Ease.inOut(prog(90.6, 94.5, t)));
    const g = mix(P.celebrate, { hF: { x: 30, y: -390 }, hB: { x: -20, y: -170 }, eB: -1, face: { mouth: 'smile', eye: 'happy', brow: -0.2, look: 0.4 } }, 1);
    drawPerson(ctx, x, GY, -1, breathe(g, t, 2), 'anderson');
    const clap = k => breathe(mix(P.stand, { hF: { x: 40 + Math.sin(t * 16 + k) * 14, y: -250 }, hB: { x: 26, y: -246 }, eF: -1, eB: -1, face: { mouth: 'smile', eye: 'happy', look: 0.6 } }, 1), t, 1.2, k);
    [[260, 1, 'engSlip'], [400, 1, 'engKeeper'], [1180, -1, 'wiTest'], [1340, -1, 'umpire'], [1500, -1, 'engSlip']].forEach(([px, d, lk], k) => drawPerson(ctx, px, GY, d, clap(k), lk));
    if (t > 93.05) label(ctx, t, 93.05, 999, x, GY + 70, 'AGED 41', COL.red, 40);
    nameTag(ctx, t, 90.9, 999, x, GY - 470, "LAST BALL AT LORD'S", COL.yellow);
  }
  // career counters
  const k = Ease.inOut(prog(84.85, 90.4, t));
  const yr = Math.round(lerp(2003, 2024, k));
  ctx.save(); ctx.translate(1560, 150);
  ctx.fillStyle = '#fff'; rrect(ctx, -150, 0, 300, 220, 18); ctx.fill(); ctx.strokeStyle = COL.ink; ctx.lineWidth = 5; ctx.stroke();
  ctx.fillStyle = COL.red; rrect(ctx, -150, 0, 300, 60, 18); ctx.fill(); ctx.fillRect(-150, 30, 300, 30);
  ctx.font = font(900, 30, F_TITLE); ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.fillText('YEAR', 0, 42);
  ctx.font = font(900, 110, F_TITLE); ctx.fillStyle = COL.ink; ctx.fillText(String(yr), 0, 178);
  ctx.restore();
  const rows = [];
  if (t > 86.64) rows.push(['TESTS', String(Math.round(188 * Ease.out3(prog(86.64, 88.4, t)))), '#fff']);
  if (t > 88.78) rows.push(['WICKETS', String(Math.round(704 * Ease.out3(prog(88.78, 90.4, t)))), COL.yellow]);
  if (rows.length) scoreboard(ctx, t, 86.6, T.n1gary + 0.1, 360, 150, 'J. ANDERSON', rows, { w: 460, rh: 60 });
  hud(ctx, t, '#1', '21 YEARS', T.n1);
}
const G1 = { Tr: 96.3 }; G1.bowl = mkBowler(G1.Tr - 0.3, 290, 640);
const g1Ball = pathOf([[G1.Tr, REL.x, REL.y], [G1.Tr + 0.35, 1200, GY - 6], [G1.Tr + 0.6, 1520, GY - 90, 10], [G1.Tr + 1.6, 1000, GY - 4, 20]], true);
function s1B(ctx, t) {
  const Tk = T.n1back + 0.1;
  const after = t2 => {
    if (t2 < T.n1over + 0.6) return breathe(mix(P.stand, { face: { mouth: 'grin', look: 0.8 } }, 1), t2);
    if (t2 < Tk) return mix(P.stand, { hF: { x: 40, y: -230 }, eF: 1, face: { mouth: 'smile', eye: 'happy', look: 0.6 } }, 1);
    if (t2 < Tk + 0.7) return mix(P.stand, { hip: { x: -10, y: -150 }, lean: 50, head: -30, hF: { x: -40, y: -190 }, hB: { x: -60, y: -200 }, eF: -1, eB: -1, face: { mouth: 'open', eye: 'wide', brow: -1, look: 0.2 } }, 1);
    return null;
  };
  const lying = t > Tk + 0.7;
  scene(ctx, t, { bowl: G1.bowl, bowlerLook: 'garyField', after: t2 => after(t2) || P.stand, ball: g1Ball, batter: t > G1.Tr + 0.6 ? track(t, [[G1.Tr + 0.3, P.stance], [G1.Tr + 0.6, P.block, 'out'], [G1.Tr + 1.4, P.stance]]) : stanceIdle(t), afterX: lying ? -999 : 430 });
  if (lying) {
    const pl = plank(26, { face: { mouth: 'frown', eye: 'closed', brow: -0.8 } });
    drawPerson(ctx, 580, pl.Y, 1, pl.pose, 'garyField', 1, { groundY: GY });
    ctx.fillStyle = '#bfe3ff'; ctx.strokeStyle = '#2a6fb0'; ctx.lineWidth = 3; rrect(ctx, 550, GY - 70, 70, 34, 10); ctx.fill(); ctx.stroke();
    label(ctx, t, Tk + 0.8, 999, 600, GY - 140, 'ICE PACK', '#2a6fb0', 30);
  }
  impactBurst(ctx, t, Tk, 430, GY - 220, 1);
  if (t > Tk) bigWord(ctx, t, Tk, 999, 820, 330, 'CRICK!', COL.red, 100);
  // six-ball tally for the over
  if (t > T.n1over) {
    pill(ctx, t, T.n1over, 999, 1300, 160, 'OVERS BOWLED: 1');
    for (let i = 0; i < 6; i++) { const s = popScale(t, T.n1over + i * 0.12, 999, 0.2, 0.2); if (s <= 0) continue; ctx.save(); ctx.translate(1150 + i * 60, 240); ctx.scale(s, s); drawBall(ctx, 0, 0, 18, 0); ctx.restore(); }
  }
  if (t > Tk + 0.9) label(ctx, t, Tk + 0.9, 999, 1300, 330, 'CAREER: 1 OVER', COL.ink, 44);
  turnBanner(ctx, t, T.n1gary);
  hud(ctx, t, '#1', '21 YEARS', T.n1);
}

// =============== OUTRO ===============
function sOutro(ctx, t) {
  drawBackdrop(ctx, t, { cheer: 0.3 });
  drawPerson(ctx, 600, GY, 1, shine(t), 'anderson');
  // a ball that swings in a figure-of-eight around him
  const a = t * 2.2; drawBall(ctx, 600 + Math.sin(a) * 220, GY - 420 + Math.sin(a * 2) * 60, 16, t * 10);
  nameTag(ctx, t, T.outro + 0.2, 999, 600, GY - 540, '21 YEARS OF SWING');
  // Gary at lunch with a sandwich
  const chew = Math.sin(t * 9);
  const g = mix(P.stand, { hip: { x: 0, y: -104 }, lean: 6, fF: { x: 70, y: -8 }, fB: { x: 56, y: -8 }, hF: { x: 70 + chew * 26, y: -230 - Math.max(0, chew) * 40 }, eF: -1, face: { mouth: chew > 0 ? 'open' : 'grin', eye: 'happy', look: 0.4 } }, 1);
  ctx.fillStyle = '#8a5a34'; ctx.fillRect(1240, GY - 100, 110, 16); ctx.fillRect(1280, GY - 84, 16, 84);
  drawPerson(ctx, 1300, GY, -1, g, 'garyField');
  const hp = personPoint(1300, GY, -1, 1, g, 'hF');
  ctx.fillStyle = '#f3d08a'; ctx.strokeStyle = COL.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(hp.x - 24, hp.y + 6); ctx.lineTo(hp.x + 24, hp.y + 6); ctx.lineTo(hp.x, hp.y - 26); ctx.closePath(); ctx.fill(); ctx.stroke();
  if (t > T.gary2 + 0.5) nameTag(ctx, t, T.gary2 + 0.5, 999, 1300, GY - 420, 'MADE IT TO LUNCH', '#cfd6e4');
  drawCounter(ctx, t, 1 - prog(T.outro, T.outro + 0.4, t));
}

const OUT_TIMES = [T.n5spin, T.n4off, T.n3car, T.n2lunch, T.n1back + 0.1];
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
