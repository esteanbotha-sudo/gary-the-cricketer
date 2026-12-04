// Episode: Jos Buttler's greatest moments (as attempted by Gary).
'use strict';
const COUNTER_LABEL = 'TIMES GARY FAILED';
const DURATION = NARRATION_END;
const REL = { x: 359, y: GY - 372 };

const stanceIdle = t => breathe(P.stance, t, 1.2);
const keeperIdle = t => breathe(P.keeper, t, 1.2);
const slipIdle = t => breathe(mix(P.keeper, { hip: { x: 0, y: -122 }, lean: 30, head: -20, hF: { x: 50, y: -150 }, hB: { x: 44, y: -146 } }, 1), t, 1.2, 1);
const celebrate = t => breathe(mix(P.celebrate, { face: { mouth: 'grin', eye: 'happy' } }, 1), t, 2);
const drive = { hip: { x: 18, y: -138 }, lean: 22, head: -20, fF: { x: 62, y: -8 }, fB: { x: -28, y: -8 }, bat: { a: 10 }, grip: { x: 48, y: -158 }, face: { mouth: 'flat', eye: 'open', brow: 0.7, look: 0.6, lookY: 0.4 } };
const follow = { hip: { x: 18, y: -142 }, lean: 14, head: -10, fF: { x: 62, y: -8 }, fB: { x: -28, y: -16 }, bat: { a: 168 }, grip: { x: 40, y: -300 }, eF: 1, eB: 1, face: { mouth: 'smile', eye: 'open', brow: 0.2, look: 0.8 } };
const loft = { hip: { x: 8, y: -146 }, lean: -4, head: 6, fF: { x: 50, y: -8 }, fB: { x: -30, y: -8 }, bat: { a: 200 }, grip: { x: 10, y: -330 }, eF: 1, eB: 1, face: { mouth: 'grin', eye: 'open', brow: 0.4, look: 0.8, lookY: -0.6 } };
// the ramp: down on one knee, bat angled up in front of the face, then flicked over the shoulder
const scoopLoad = kneel({ lean: 4, head: -4, bat: { a: 150 }, grip: { x: 40, y: -180 }, face: { mouth: 'flat', eye: 'open', brow: 0.8, look: 0.8 } });
const scoopHit = kneel({ lean: -12, head: 14, bat: { a: 200 }, grip: { x: 26, y: -230 }, face: { mouth: 'open', eye: 'open', brow: 0.6, look: -0.6, lookY: -0.8 } });
const sixBall = t0 => pathOf([[t0, 1440, GY - 120], [t0 + 0.9, 700, -120, 0]]);
const bowledStumps = (t, Tb) => ({ s: [flyingPart(t, Tb, { x: 160, y: -620 }, 420, 80), flyingPart(t, Tb, { x: 300, y: -860 }, -700, -95), flyingPart(t, Tb, { x: 420, y: -560 }, 900, 92)], b: [flyingPart(t, Tb, { x: 200, y: -1000 }, 1500, 20), flyingPart(t, Tb, { x: 450, y: -900 }, -1300, -30)] });

// o: {bowl, after, afterX, bowlerLook, batter, batLook, batX, batDraw, keepLook, slipLook, keeper, keeperDraw, slip, ball, stumps, cheer, ump, noBowler}
function scene(ctx, t, o) {
  fieldBase(ctx, t, o.cheer ?? 0.1);
  drawStumps(ctx, STUMP_B);
  drawPerson(ctx, UMP_X, GY, 1, o.ump ? o.ump(t) : breathe(P.umpire, t), 'umpire');
  if (o.bowl) {
    let bx = -400, bp = null;
    if (t < o.bowl.tStride + 0.95) { const r = bowlerAt(t, o.bowl); bx = r.x; bp = r.pose; }
    else { bx = o.afterX ?? 430; bp = o.after ? o.after(t) : breathe(mix(P.stand, { face: { mouth: 'flat', look: 0.8 } }, 1), t); }
    if (bx > -200) drawPerson(ctx, bx, GY, 1, bp, o.bowlerLook || 'pakField');
  }
  if (o.extra) o.extra(ctx, t);
  drawStumps(ctx, STUMP_G, o.stumps || {});
  if (o.batDraw) o.batDraw(ctx, t); else drawPerson(ctx, o.batX ?? GARY_X, GY, -1, o.batter || stanceIdle(t), o.batLook || 'buttler');
  if (o.keeperDraw) o.keeperDraw(ctx, t); else drawPerson(ctx, 1776, GY, -1, o.keeper || keeperIdle(t), o.keepLook || 'pakField');
  drawPerson(ctx, 1872, GY, -1, o.slip || slipIdle(t), o.slipLook || 'pakField');
  if (o.ball) drawBallPath(ctx, t, o.ball, { trail: 10 });
}
function trophy(ctx, x, y, s = 1, col = '#f6c531') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = col; ctx.strokeStyle = COL.ink; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-34, -110); ctx.lineTo(34, -110); ctx.quadraticCurveTo(34, -50, 0, -42); ctx.quadraticCurveTo(-34, -50, -34, -110); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(-36, -88, 14, Math.PI * 0.5, Math.PI * 1.5); ctx.stroke(); ctx.beginPath(); ctx.arc(36, -88, 14, -Math.PI * 0.5, Math.PI * 0.5); ctx.stroke();
  ctx.fillRect(-6, -44, 12, 22); ctx.strokeRect(-6, -44, 12, 22);
  ctx.fillStyle = '#5b3a1e'; ctx.fillRect(-26, -22, 52, 22); ctx.strokeRect(-26, -22, 52, 22);
  ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.beginPath(); ctx.ellipse(-14, -92, 5, 12, 0.2, 0, 7); ctx.fill();
  ctx.restore();
}
function confetti(ctx, t, t0, n = 60) {
  if (t < t0) return;
  for (let i = 0; i < n; i++) { const r = rng(i + 23); const y = ((t - t0) * (90 + r() * 140) + r() * 1100) % 1150 - 60; ctx.fillStyle = ['#1b3a8c', '#c8102e', '#fff', '#f6c500'][i % 4]; ctx.save(); ctx.translate(r() * W, y); ctx.rotate(t * 3 + i); ctx.fillRect(-7, -3, 14, 6); ctx.restore(); }
}
function commBox(ctx, t, tHit) {
  const x = 1500, y = 240, w = 360, h = 200;
  ctx.fillStyle = '#d9d4c6'; ctx.strokeStyle = COL.ink; ctx.lineWidth = 5; ctx.fillRect(x, y, w, h); ctx.strokeRect(x, y, w, h);
  ctx.fillStyle = '#3a3f4a'; ctx.fillRect(x, y - 44, w, 44); ctx.strokeRect(x, y - 44, w, 44);
  ctx.font = font(900, 28, F_TITLE); ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.fillText('COMMENTARY', x + w / 2, y - 12);
  ctx.fillStyle = '#9fd0ee'; ctx.fillRect(x + 24, y + 24, w - 48, 110); ctx.strokeRect(x + 24, y + 24, w - 48, 110);
  // two commentators' heads
  for (const [cx, col] of [[x + 110, '#e9b48a'], [x + 250, '#c58c5c']]) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(cx, y + 104, 26, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#333'; ctx.fillRect(cx - 34, y + 92, 10, 22); }
  if (t > tHit) {
    const hx = x + 180, hy = y + 70;
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 4;
    for (let i = 0; i < 9; i++) { const a = i * 0.7 + 0.3; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx + Math.cos(a) * 120, hy + Math.sin(a) * 55); ctx.stroke(); }
    for (let i = 0; i < 10; i++) { const r = rng(i + 41); const d = Math.min(t - tHit, 0.8); ctx.fillStyle = 'rgba(200,235,255,0.9)'; ctx.save(); ctx.translate(hx + (r() - 0.5) * 300 * d, hy + 400 * d * d + r() * 40); ctx.rotate(i + d * 5); ctx.fillRect(-8, -5, 16, 10); ctx.restore(); }
  }
}
function coin(ctx, x, y, spin) {
  ctx.save(); ctx.translate(x, y); ctx.scale(Math.max(0.12, Math.abs(Math.cos(spin))), 1);
  ctx.fillStyle = '#f2c230'; ctx.strokeStyle = COL.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, 18, 0, 7); ctx.fill(); ctx.stroke();
  ctx.restore();
}

// =============== TITLE ===============
const TS = { Tr: 4.0, Tc: 4.55 };
function sTitle(ctx, t) {
  drawBackdrop(ctx, t, { cheer: 0.4 });
  const k = prog(0.2, 1.0, t);
  ctx.save(); ctx.translate(960, 210); ctx.scale(lerp(0.3, 1, Ease.back(k)), lerp(0.3, 1, Ease.back(k)));
  ctx.textAlign = 'center';
  ctx.font = font(900, 180, F_TITLE); ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillText('JOS BUTTLER', 8, 48);
  textOutlined(ctx, 'JOS BUTTLER', 0, 40, COL.red, '#fff', 18);
  const kk = Ease.back(prog(T.any, T.any + 0.4, t));
  if (kk > 0) { ctx.save(); ctx.translate(0, 112); ctx.scale(kk, kk); ctx.font = font(900, 64, F_TITLE); textOutlined(ctx, 'MR 360', 0, 24, '#1b3a8c', '#fff', 12); ctx.restore(); }
  ctx.restore();
  const sk = prog(T.today, T.today + 0.9, t);
  if (sk > 0) {
    ctx.save(); ctx.font = font(400, 50, F_HAND); ctx.textAlign = 'center';
    const tw = ctx.measureText('greatest moments, as attempted by Gary').width;
    ctx.beginPath(); ctx.rect(960 - tw / 2 - 10, 355, (tw + 20) * sk, 80); ctx.clip();
    textOutlined(ctx, 'greatest moments, as attempted by Gary', 960, 405, '#2b4a8a', '#fff', 8);
    ctx.restore();
  }
  const BX = 1560;
  const bp = t < TS.Tc - 0.35 ? stanceIdle(t) : track(t, [[TS.Tc - 0.35, P.stance], [TS.Tc - 0.1, scoopLoad, 'out'], [TS.Tc + 0.15, scoopHit, 'out'], [TS.Tc + 1.6, scoopHit], [TS.Tc + 2.1, P.stance, 'inOut']]);
  drawPerson(ctx, BX, GY, -1, bp, 'buttler');
  if (t > TS.Tr && t < TS.Tc + 1.2) drawBallPath(ctx, t, pathOf([[TS.Tr, 900, GY - 60], [TS.Tc, BX - 50, GY - 190], [TS.Tc + 1.1, 2050, GY - 620, 0]]), { trail: 10 });
  if (t > T.even) label(ctx, t, T.even, T.today + 0.6, BX, GY + 70, 'EVEN BEHIND HIM', '#1b3a8c', 34);
  nameTag(ctx, t, T.title + 0.4, T.n5, BX, GY - 440, 'JOS BUTTLER');
  if (t > T.today - 0.3) {
    const walkEnd = T.today + 1.4;
    const x = lerp(-120, 560, Ease.out(prog(T.today - 0.3, walkEnd, t)));
    let g, dir = 1;
    if (t < walkEnd) g = withBat(cyclePose(x + 120, { A: 26, lift: 16, lean: 3, hipY: -158, arm: 14 }), 70);
    else if (t < T.bad) g = breathe(mix(P.stand, { bat: { a: 20 }, grip: { x: 30, y: -150 }, face: { mouth: 'smile', eye: 'open', look: 0.8 } }, 1), t, 1.5);
    else { dir = -1; g = breathe(mix(P.stand, { bat: { a: 20 }, grip: { x: 30, y: -150 }, hF: { x: 40, y: -300 }, eF: 1, face: { mouth: 'o', eye: 'open', brow: 0.8, look: 0.8 } }, 1), t, 1.5); }
    if (g.face === undefined) g.face = { mouth: 'smile', eye: 'open', look: 0.8 };
    drawPerson(ctx, x, GY, dir, g, 'gary');
    if (t > T.bad) label(ctx, t, T.bad, 999, x, GY + 70, "WHERE'S THE BALL?", COL.red, 34);
  }
}

// =============== #5 THE RAMP ===============
const S5 = { Tr: 17.0, Tc: 17.55 }; S5.bowl = mkBowler(S5.Tr - 0.3, 290, 640);
const s5Ball = pathOf([[S5.Tr, REL.x, REL.y], [S5.Tr + 0.32, 1250, GY - 6], [S5.Tc, GARY_X - 50, GY - 190], [S5.Tc + 1.2, 2050, GY - 640, 0]]);
function s5A(ctx, t) {
  const b = t < S5.Tc - 0.45 ? stanceIdle(t) : track(t, [[S5.Tc - 0.45, P.stance], [S5.Tc - 0.12, scoopLoad, 'out'], [S5.Tc + 0.15, scoopHit, 'out'], [S5.Tc + 1.8, scoopHit], [S5.Tc + 2.4, mix(P.celebrate, { bat: { a: 176 }, grip: { x: 18, y: -350 } }, 1), 'inOut']]);
  const kp = t > S5.Tc + 0.2 ? mix(P.stand, { hip: { x: 0, y: -160 }, lean: -14, head: 20, hF: { x: 30, y: -380 }, hB: { x: 10, y: -370 }, eF: 1, eB: 1, face: { mouth: 'o', eye: 'wide', look: -0.4, lookY: -1 } }, 1) : keeperIdle(t);
  scene(ctx, t, { bowl: S5.bowl, ball: s5Ball, batter: b, keeper: kp, cheer: t > S5.Tc ? 0.9 : 0.3, ump: t > S5.Tc + 0.9 ? P_UMP_FOUR : null });
  famousCard(ctx, t, 15.1, 16.7, 'THE RAMP', "Buttler's trademark shot");
  if (t > 17.2) label(ctx, t, 17.2, T.n5gary, 1330, GY + 70, 'ONE KNEE', '#1b3a8c', 34);
  if (t > S5.Tc + 0.1) bigWord(ctx, t, S5.Tc + 0.1, T.n5gary + 0.2, 900, 400, 'SCOOPED!', COL.red, 110);
  if (t > 19.39) label(ctx, t, 19.39, T.n5gary, 900, 500, "OVER THE KEEPER'S HEAD", '#1b3a8c', 44);
  nameTag(ctx, t, T.n5 + 0.3, 15.0, GARY_X, GY - 440, 'JOS BUTTLER');
  hud(ctx, t, '#5', 'THE RAMP', T.n5);
}
const G5 = { Tr: 24.6, Tb: 25.17 }; G5.bowl = mkBowler(G5.Tr - 0.3, 290, 640);
const g5Ball = pathOf([[G5.Tr, REL.x, REL.y], [G5.Tr + 0.3, 1200, GY - 6], [G5.Tb, STUMP_G - 6, GY - 80], [G5.Tb + 0.6, 1880, GY - 8, 40]], true);
function s5B(ctx, t) {
  const lying = t > T.n5down + 0.3;
  const batDraw = (c, tt) => {
    if (!lying) { const g = tt < T.n5down ? stanceIdle(tt) : track(tt, [[T.n5down, P.stance], [T.n5down + 0.3, scoopLoad, 'out']]); drawPerson(c, GARY_X, GY, -1, g, 'gary'); return; }
    const pl = plank(26, { face: { mouth: tt > G5.Tb ? 'o' : 'flat', eye: tt > G5.Tb ? 'wide' : 'open', brow: 0.6, look: 0.8 } });
    pl.pose.bat = { a: 120 }; pl.pose.grip = { x: 30, y: -96 };
    drawPerson(c, GARY_X + 40, pl.Y, -1, pl.pose, 'gary');
  };
  scene(ctx, t, { bowl: G5.bowl, ball: g5Ball, stumps: bowledStumps(t, G5.Tb), batDraw, cheer: 0.1, after: tt => tt > G5.Tb + 0.2 ? celebrate(tt) : breathe(P.stand, tt), ump: t > G5.Tb + 0.4 ? () => P.umpireOut : null });
  impactBurst(ctx, t, G5.Tb, STUMP_G, GY - 80, 1.2);
  if (t > T.n5down + 0.3) label(ctx, t, T.n5down + 0.3, 999, GARY_X - 160, GY + 120, 'ALL THE WAY DOWN', '#1b3a8c', 34);
  if (t > G5.Tb) bigWord(ctx, t, G5.Tb, 999, 960, 400, 'BOWLED!', COL.red, 120);
  turnBanner(ctx, t, T.n5gary);
  hud(ctx, t, '#5', 'THE RAMP', T.n5);
}

// =============== #4 46 BALLS ===============
const M4 = { s: 31.6, e: 34.45, per: 0.475 };
function s4A(ctx, t) {
  const inM = t > M4.s && t < M4.e;
  let b = stanceIdle(t), ball = null;
  if (inM) {
    const i = Math.floor((t - M4.s) / M4.per), t0 = M4.s + i * M4.per, u = (t - t0) / M4.per;
    const shot = i % 2 ? [[0, P.stance], [0.35, P.backlift, 'out'], [0.5, loft, 'in'], [1, P.stance]] : [[0, P.stance], [0.3, scoopLoad, 'out'], [0.5, scoopHit, 'out'], [1, P.stance]];
    b = track(u, shot);
    ball = i % 2 ? pathOf([[t0, 300, GY - 300], [t0 + 0.5 * M4.per, 1440, GY - 120], [t0 + 1.4 * M4.per, 500, -100, 0]]) : pathOf([[t0, 300, GY - 300], [t0 + 0.5 * M4.per, 1500, GY - 190], [t0 + 1.4 * M4.per, 2050, GY - 600, 0]]);
  } else if (t >= M4.e) b = breathe(mix(P.celebrate, { bat: { a: 176 }, grip: { x: 18, y: -350 } }, 1), t, 2);
  scene(ctx, t, { batter: b, cheer: t > M4.e ? 0.9 : 0.4, ump: inM ? () => P.umpireSix : null });
  if (ball) drawBallPath(ctx, t, ball, { trail: 8 });
  if (inM) pill(ctx, t, M4.s, M4.e, 960, 610, '⏩  FAST FORWARD');
  famousCard(ctx, t, 30.3, 32.4, 'DUBAI, 2015', 'ODI v Pakistan');
  const balls = Math.min(46, Math.round(46 * prog(30.5, M4.e, t)));
  const runs = Math.min(100, Math.round(100 * Ease.inOut(prog(30.5, M4.e, t))));
  if (t > 32.5) scoreboard(ctx, t, 32.5, T.n4gary + 0.1, 1460, 150, 'J. BUTTLER', [['RUNS', String(runs), runs >= 100 ? COL.yellow : '#fff'], ['BALLS', String(balls), '#fff']], { w: 440, rh: 60 });
  if (t > M4.e) bigWord(ctx, t, M4.e, T.n4gary + 0.2, 820, 400, '100 OFF 46', COL.red, 110);
  if (t > 35.84) label(ctx, t, 35.84, T.n4gary, 820, 500, 'AN ENGLAND RECORD', '#1b3a8c', 46);
  nameTag(ctx, t, T.n4 + 0.3, 30.2, GARY_X, GY - 440, 'JOS BUTTLER');
  hud(ctx, t, '#4', '46 BALLS', T.n4);
}
const G4 = { s: 38.9, e: 42.5 };
function s4B(ctx, t) {
  const per = (G4.e - G4.s) / 46, inM = t > G4.s && t < G4.e;
  let b = stanceIdle(t), ball = null;
  if (inM) {
    const i = Math.floor((t - G4.s) / per), t0 = G4.s + i * per, u = (t - t0) / per;
    b = mix(P.block, { face: { mouth: 'flat', brow: 0.9, look: 0.6 } }, 1);
    ball = pathOf([[t0, 300, GY - 300], [t0 + 0.7 * per, 1440, GY - 40], [t0 + per, 1380, GY - 6, 10]]);
  } else if (t >= G4.e) b = breathe(mix(P.stance, { face: { mouth: 'smile', eye: 'open', brow: 0.3, look: 0.6 } }, 1), t, 1.2);
  scene(ctx, t, { batter: b, batLook: 'gary', cheer: 0.03 });
  if (ball) drawBallPath(ctx, t, ball, { trail: 4 });
  if (inM) pill(ctx, t, G4.s, G4.e, 960, 610, '⏩  FAST FORWARD');
  const n = Math.min(46, Math.max(0, Math.floor((t - G4.s) / per)));
  if (t > T.n4gary + 1.6) {
    scoreboard(ctx, t, T.n4gary + 1.6, 999, 1460, 150, 'GARY', [['RUNS', '0', COL.red], ['BALLS', String(n), '#fff']], { w: 400, rh: 60 });
    for (let i = 0; i < n; i++) { ctx.fillStyle = COL.ink; ctx.beginPath(); ctx.arc(470 + (i % 23) * 30, 340 + Math.floor(i / 23) * 36, 10, 0, 7); ctx.fill(); }
    label(ctx, t, T.n4gary + 1.6, 999, 800, 300, `DOT BALLS: ${n}`, COL.ink, 34);
  }
  if (t > T.n4row) bigWord(ctx, t, T.n4row, 999, 820, 500, 'IN A ROW', COL.red, 110);
  turnBanner(ctx, t, T.n4gary);
  hud(ctx, t, '#4', '46 BALLS', T.n4);
}

// =============== #3 162 NOT OUT ===============
const M3 = { s: 50.7, e: 56.4, per: 0.405 };
function s3A(ctx, t) {
  const inM = t > M3.s && t < M3.e;
  let b = stanceIdle(t), ball = null;
  if (inM) {
    const i = Math.floor((t - M3.s) / M3.per), t0 = M3.s + i * M3.per, u = (t - t0) / M3.per;
    b = track(u, [[0, P.stance], [0.35, P.backlift, 'out'], [0.5, loft, 'in'], [1, P.stance]]);
    ball = pathOf([[t0, 300, GY - 300], [t0 + 0.5 * M3.per, 1440, GY - 120], [t0 + 1.5 * M3.per, 300 + (i % 3) * 300, -100, 0]]);
  } else if (t >= M3.e) b = breathe(mix(P.celebrate, { bat: { a: 176 }, grip: { x: 18, y: -350 } }, 1), t, 2);
  scene(ctx, t, { batter: b, keepLook: 'nedField', slipLook: 'nedField', cheer: t > M3.s ? 0.9 : 0.4, ump: inM ? () => P.umpireSix : null });
  if (ball) drawBallPath(ctx, t, ball, { trail: 8 });
  if (inM) pill(ctx, t, M3.s, M3.e, 960, 610, '⏩  FAST FORWARD');
  famousCard(ctx, t, 48.5, 50.6, 'AMSTELVEEN, 2022', 'ODI v Netherlands');
  const sixes = Math.min(14, Math.max(0, Math.floor((t - M3.s) / M3.per)));
  const runs = Math.min(162, Math.round(162 * Ease.inOut(prog(M3.s - 0.3, 53.3, t))));
  const balls = Math.min(70, Math.round(70 * prog(M3.s - 0.3, 54.4, t)));
  if (t > 50.7) scoreboard(ctx, t, 50.7, T.n3gary + 0.1, 1460, 150, 'J. BUTTLER', [['RUNS', String(runs) + (runs >= 162 ? '*' : ''), runs >= 162 ? COL.yellow : '#fff'], ['BALLS', String(balls), '#fff'], ['SIXES', String(sixes), COL.yellow]], { w: 440, rh: 56 });
  if (t > 58.49) bigWord(ctx, t, 58.49, T.n3gary + 0.2, 820, 420, 'ENGLAND 498/4', COL.red, 100);
  if (t > 59.22) label(ctx, t, 59.22, T.n3gary, 820, 520, 'WORLD RECORD ODI TOTAL', '#1b3a8c', 46);
  nameTag(ctx, t, T.n3 + 0.3, 48.4, GARY_X, GY - 440, 'JOS BUTTLER');
  hud(ctx, t, '#3', '162 NOT OUT', T.n3);
}
const G3 = { Tc: 63.25, Thit: 63.85 };
function s3B(ctx, t) {
  const b = t < G3.Tc - 0.4 ? stanceIdle(t) : track(t, [[G3.Tc - 0.4, P.stance], [G3.Tc - 0.1, scoopLoad, 'out'], [G3.Tc + 0.15, scoopHit, 'out']]);
  const bFin = t > G3.Thit + 0.3 ? mix(scoopHit, { face: { mouth: 'o', eye: 'wide', brow: -0.8, look: -0.6, lookY: -1 } }, 1) : b;
  scene(ctx, t, { batter: bFin, batLook: 'gary', keepLook: 'nedField', slipLook: 'nedField', cheer: 0.1, extra: (c, tt) => commBox(c, tt, G3.Thit), keeper: t > G3.Thit ? mix(P.stand, { face: { mouth: 'o', eye: 'wide', look: 0.4, lookY: -1 } }, 1) : null });
  if (t > G3.Tc - 0.6 && t < G3.Thit + 0.6) drawBallPath(ctx, t, pathOf([[G3.Tc - 0.6, 900, GY - 60], [G3.Tc, GARY_X - 50, GY - 190], [G3.Thit, 1680, 310], [G3.Thit + 0.5, 1700, 520]]), { trail: 10 });
  impactBurst(ctx, t, G3.Thit, 1680, 310, 1.2);
  if (t > G3.Thit) bigWord(ctx, t, G3.Thit, 999, 820, 400, 'CRASH!', COL.red, 130);
  if (t > G3.Thit + 0.4) label(ctx, t, G3.Thit + 0.4, 999, 820, 500, 'SIX? (TECHNICALLY)', '#1b3a8c', 44);
  turnBanner(ctx, t, T.n3gary);
  hud(ctx, t, '#3', '162 NOT OUT', T.n3);
}

// =============== #2 THE RUN-OUT ===============
const R2 = { gather: 76.5, brk: 77.2 };
function runOutField(ctx, t, cheer) {
  fieldBase(ctx, t, cheer);
  drawStumps(ctx, STUMP_B);
  drawPerson(ctx, UMP_X, GY, 1, breathe(P.umpire, t), 'umpire');
}
function s2A(ctx, t) {
  const done = t > R2.brk;
  runOutField(ctx, t, done ? 1 : 0.6);
  drawStumps(ctx, STUMP_G, done ? { b: [flyingPart(t, R2.brk, { x: 200, y: -1000 }, 900, 20), flyingPart(t, R2.brk, { x: 450, y: -900 }, -800, -30)] } : {});
  // Guptill running for the second, dives short
  const gx = t < 74.4 ? 560 : lerp(560, 1430, prog(74.4, R2.brk + 0.1, t));
  let gp;
  if (t < 74.4) gp = withBat(breathe(mix(P.stand, { lean: 14 }, 1), t), 70);
  else if (t < R2.brk - 0.2) gp = withBat(cyclePose(gx * 1.3, { A: 40, lift: 34, lean: 18, hipY: -150, arm: 20 }), 80);
  else { const pl = plank(40, { face: { mouth: 'open', eye: 'wide', brow: -0.6, look: 0.8 } }); pl.pose.bat = { a: 92 }; pl.pose.grip = { x: 120, y: -40 }; drawPerson(ctx, gx, pl.Y, 1, pl.pose, 'nzBat'); }
  if (gp) drawPerson(ctx, gx, GY, 1, gp, 'nzBat');
  // Buttler at the stumps
  let bp;
  if (t < R2.gather - 0.3) bp = breathe(mix(P.keeper, { hip: { x: 0, y: -130 }, lean: 24, hF: { x: 60, y: -200 }, hB: { x: 54, y: -196 }, face: { mouth: 'flat', brow: 0.8, look: 0.2, lookY: -0.6 } }, 1), t, 1.5);
  else if (t < R2.brk) bp = track(t, [[R2.gather - 0.3, mix(P.keeper, { hip: { x: 0, y: -130 }, lean: 24, hF: { x: 60, y: -260 }, hB: { x: 54, y: -250 } }, 1)], [R2.gather, mix(P.stand, { hF: { x: 60, y: -260 }, hB: { x: 50, y: -250 }, eF: 1, eB: 1, face: { mouth: 'flat', brow: 0.9, look: 0.6 } }, 1), 'out'], [R2.brk, mix(P.keeper, { hip: { x: -10, y: -110 }, lean: 50, head: -30, hF: { x: 120, y: -70 }, hB: { x: 110, y: -64 }, face: { mouth: 'open', brow: 0.9, look: 0.6 } }, 1), 'in']]);
  else bp = celebrate(t);
  drawPerson(ctx, 1760, GY, -1, bp, 'buttlerKeep');
  if (t > 75.6 && t < R2.brk + 0.1) {
    const hp = personPoint(1760, GY, -1, 1, bp, 'hF');
    if (t < R2.gather) drawBallPath(ctx, t, pathOf([[75.6, 2000, 200], [R2.gather, hp.x, hp.y]]), { trail: 10 }); else drawBall(ctx, hp.x, hp.y, 12, 0);
  }
  if (done) { impactBurst(ctx, t, R2.brk, STUMP_G, GY - 80, 1.3); confetti(ctx, t, R2.brk + 0.3, 50); }
  famousCard(ctx, t, 68.9, 71.0, "LORD'S, 2019", 'World Cup final, super over');
  if (t > 74.52) pill(ctx, t, 74.52, R2.brk, 960, 150, 'LAST BALL · NZ NEED 2');
  if (t > R2.brk) bigWord(ctx, t, R2.brk, T.n2gary + 0.2, 960, 380, 'RUN OUT!', COL.red, 120);
  if (t > 79.12) label(ctx, t, 79.12, T.n2gary, 960, 480, 'ENGLAND: WORLD CHAMPIONS', '#1b3a8c', 46);
  nameTag(ctx, t, T.n2 + 0.3, 68.8, 1760, GY - 440, 'JOS BUTTLER');
  hud(ctx, t, '#2', 'THE RUN-OUT', T.n2);
}
const G2 = { gather: 82.4, dive: 82.7, land: 83.15 };
function s2B(ctx, t) {
  runOutField(ctx, t, 0.1);
  drawStumps(ctx, STUMP_G);
  // the batter jogs in, safely
  const bx = lerp(460, 1150, prog(81.0, 83.8, t));
  drawPerson(ctx, bx, GY, 1, t < 83.8 ? withBat(cyclePose(bx * 1.3, { A: 34, lift: 26, lean: 12, hipY: -154, arm: 16 }), 80) : withBat(breathe(mix(P.stand, { face: { mouth: 'smile', look: 0.8 } }, 1), t), 70), 'nzBat');
  let gx = 1800, g, Y = GY;
  if (t < G2.gather) g = breathe(mix(P.keeper, { hip: { x: 0, y: -130 }, lean: 24, hF: { x: 60, y: -260 }, hB: { x: 54, y: -250 }, face: { mouth: 'flat', brow: 0.8, look: 0.2, lookY: -0.6 } }, 1), t, 1.5);
  else if (t < G2.dive) g = mix(P.stand, { hF: { x: 60, y: -260 }, hB: { x: 50, y: -250 }, eF: 1, eB: 1, face: { mouth: 'grin', brow: 0.9, look: 0.6 } }, 1);
  else {
    const u = prog(G2.dive, G2.land, t);
    gx = lerp(1800, 1440, u); // dives right past the stumps, out in front
    const air = Math.sin(u * Math.PI) * 90;
    const pl = plank(30 + air, { hF: { x: 160, y: -100 }, hB: { x: 150, y: -96 }, face: { mouth: t > G2.land ? 'o' : 'open', eye: 'wide', brow: -0.6, look: 0.8 } });
    g = pl.pose; Y = pl.Y;
  }
  drawPerson(ctx, gx, Y, -1, g, 'garyKeeper');
  if (t > G2.gather - 0.6 && t < G2.land + 1.2) {
    if (t < G2.gather) drawBallPath(ctx, t, pathOf([[G2.gather - 0.6, 2000, 200], [G2.gather, 1830, GY - 260]]), { trail: 10 });
    else if (t > G2.dive) drawBallPath(ctx, t, pathOf([[G2.dive, 1700, GY - 200], [G2.land + 0.8, 1100, GY - 8, 30]]), { trail: 6 });
  }
  if (t > T.n2by) {
    const y = GY + 60; ctx.strokeStyle = COL.red; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(STUMP_G, y); ctx.lineTo(1300, y); ctx.stroke();
    for (const x of [STUMP_G, 1300]) { ctx.beginPath(); ctx.moveTo(x, y - 18); ctx.lineTo(x, y + 18); ctx.stroke(); }
    label(ctx, t, T.n2by, 999, 1480, y + 70, '2 METRES', COL.red, 40);
  }
  if (t > T.n2miss) bigWord(ctx, t, T.n2miss, 999, 860, 400, 'MISSED!', COL.red, 120);
  label(ctx, t, G2.land + 0.5, 999, 860, 500, 'STUMPS: UNTOUCHED', '#1b3a8c', 44);
  turnBanner(ctx, t, T.n2gary);
  hud(ctx, t, '#2', 'THE RUN-OUT', T.n2);
}

// =============== #1 CAPTAIN ===============
function s1A(ctx, t) {
  drawBackdrop(ctx, t, { cheer: 0.9 });
  const lift = t > 92.3;
  const mates = [[360, 'engOdi', 0.2], [620, 'engOdi2', 0.7], [1320, 'engOdi', 1.1], [1580, 'engOdi2', 1.5]];
  mates.forEach(([x, lk, ph]) => drawPerson(ctx, x, GY, x < 960 ? 1 : -1, celebrate(t + ph), lk));
  const bp = lift ? breathe(mix(P.stand, { hF: { x: 20, y: -360 }, hB: { x: -10, y: -360 }, eF: 1, eB: 1, face: { mouth: 'grin', eye: 'happy', look: 0.6, lookY: -0.6 } }, 1), t, 2) : breathe(mix(P.stand, { face: { mouth: 'smile', eye: 'open', look: 0.6 } }, 1), t);
  drawPerson(ctx, 960, GY, 1, bp, 'buttlerCap');
  const hp = personPoint(960, GY, 1, 1, bp, 'hF');
  if (lift) trophy(ctx, hp.x - 10, hp.y + 16, 1.0, '#e8e8f0'); else trophy(ctx, 1130, GY, 1.0, '#e8e8f0');
  confetti(ctx, t, 92.3, 70);
  famousCard(ctx, t, 89.3, 91.6, 'MELBOURNE, 2022', 'T20 World Cup final v Pakistan');
  if (t > 92.83) label(ctx, t, 92.83, 95.0, 960, 360, 'CAPTAIN BUTTLER', '#1b3a8c', 50);
  if (t > 95.13) {
    [[95.6, 'ODI WORLD CUP 2019', 620], [96.4, 'T20 WORLD CUP 2022', 1300]].forEach(([t0, txt, x]) => { const s = popScale(t, t0, T.n1gary, 0.3, 0.2); if (s <= 0) return; trophy(ctx, x, 330, s * 0.9, t0 < 96 ? '#f6c531' : '#e8e8f0'); label(ctx, t, t0, T.n1gary, x, 380, txt, '#1b3a8c', 34); });
  }
  if (t > 97.8) bigWord(ctx, t, 97.8, T.n1gary + 0.2, 960, 160, 'BOTH AT ONCE', COL.red, 100);
  nameTag(ctx, t, T.n1 + 0.3, 89.2, 960, GY - 440, 'JOS BUTTLER');
  hud(ctx, t, '#1', 'CAPTAIN', T.n1);
}
const C1 = { flip: 102.4 };
function s1B(ctx, t) {
  drawBackdrop(ctx, t, { cheer: 0.1 });
  // pitch strip for the toss
  ctx.fillStyle = '#d8c48f'; ctx.fillRect(560, GY - 4, 800, 30);
  drawPerson(ctx, 1220, GY, -1, breathe(mix(P.stand, { face: { mouth: t > 104.3 ? 'smile' : 'flat', look: 0.6, lookY: t > C1.flip && t < 104.3 ? -1 : 0 } }, 1), t), 'pakField');
  drawPerson(ctx, 1460, GY, -1, breathe(mix(P.stand, { hF: { x: 30, y: -230 }, eF: 1, face: { mouth: 'flat', look: 0.6, lookY: t > C1.flip ? -1 : 0 } }, 1), t), 'umpire');
  let g;
  if (t < C1.flip - 0.3) g = breathe(mix(P.stand, { hF: { x: 40, y: -190 }, eF: 1, face: { mouth: 'smile', eye: 'open', look: 0.8 } }, 1), t, 1.5);
  else if (t < 103.6) g = mix(P.stand, { hF: { x: 40, y: -320 }, eF: 1, face: { mouth: 'grin', eye: 'open', look: 0.6, lookY: -1 } }, 1);
  else if (t < 104.5) g = mix(P.stand, { hF: { x: 60, y: -260 }, hB: { x: -40, y: -250 }, eF: 1, eB: 1, face: { mouth: 'o', eye: 'wide', brow: 0.9, look: 0.4, lookY: -1 } }, 1);
  else g = breathe(mix(kneel(), { lean: 40, head: -30, hF: { x: 70, y: -20 }, hB: { x: 40, y: -20 }, face: { mouth: 'frown', eye: 'open', brow: -0.6, look: 0.6, lookY: 1 } }, 1), t, 2);
  drawPerson(ctx, 760, GY, 1, g, 'garyCap', 1, { groundY: GY });
  const hp = personPoint(760, GY, 1, 1, g, 'hF');
  if (t < C1.flip) coin(ctx, hp.x, hp.y - 10, 0);
  else { const u = (t - C1.flip) / 0.7; if (u < 1) coin(ctx, hp.x + u * 60, hp.y - 10 - u * 900, t * 20); }
  if (t > T.n1lost) bigWord(ctx, t, T.n1lost, 999, 1060, 380, 'COIN: LOST', COL.red, 110);
  if (t > T.n1lost + 0.6) label(ctx, t, T.n1lost + 0.6, 999, 1060, 480, 'MATCH DELAYED', '#1b3a8c', 44);
  turnBanner(ctx, t, T.n1gary);
  hud(ctx, t, '#1', 'CAPTAIN', T.n1);
}

// =============== OUTRO ===============
function sOutro(ctx, t) {
  drawBackdrop(ctx, t, { cheer: 0.3 });
  const ph = (t - T.outro) % 2.4;
  const bp = track(ph, [[0, P.stance], [0.5, P.stance], [0.75, scoopLoad, 'out'], [0.95, scoopHit, 'out'], [1.8, scoopHit], [2.4, P.stance, 'inOut']]);
  drawPerson(ctx, 760, GY, -1, bp, 'buttler');
  nameTag(ctx, t, T.outro + 0.2, 999, 760, GY - 460, 'HITS IT ANYWHERE');
  const g = breathe(mix(kneel(), { lean: 40, head: -30, hF: { x: 70, y: -20 }, hB: { x: 40, y: -20 }, face: { mouth: 'frown', eye: 'open', brow: -0.6, look: 0.6, lookY: 1 } }, 1), t, 2);
  const gx = 1320 + Math.sin(t * 0.9) * 60;
  drawPerson(ctx, gx, GY, Math.cos(t * 0.9) > 0 ? 1 : -1, g, 'garyCap', 1, { groundY: GY });
  if (t > T.gary2) label(ctx, t, T.gary2, 999, 1320, GY + 70, 'BALLS FOUND: 0', COL.red, 36);
  if (t > T.gary2 + 0.5) nameTag(ctx, t, T.gary2 + 0.5, 999, 1320, GY - 360, "STILL CAN'T FIND IT", '#cfd6e4');
  drawCounter(ctx, t, 1 - prog(T.outro, T.outro + 0.4, t));
}

const OUT_TIMES = [G5.Tb, T.n4row, G3.Thit, T.n2miss, T.n1lost];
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
