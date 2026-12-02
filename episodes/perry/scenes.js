// Episode: Ellyse Perry's greatest moments (as attempted by Gary).
'use strict';
const COUNTER_LABEL = 'TIMES GARY FAILED';
const DURATION = NARRATION_END;
const REL = { x: 359, y: GY - 372 };

const stanceIdle = t => breathe(P.stance, t, 1.2);
const keeperIdle = t => breathe(P.keeper, t, 1.2);
const slipIdle = t => breathe(mix(P.keeper, { hip: { x: 0, y: -122 }, lean: 30, head: -20, hF: { x: 50, y: -150 }, hB: { x: 44, y: -146 } }, 1), t, 1.2, 1);
const celebrate = t => breathe(mix(P.celebrate, { face: { mouth: 'grin', eye: 'happy' } }, 1), t, 2);
const sitDown = mix(P.stand, { hip: { x: -30, y: -62 }, lean: -26, head: 14, fF: { x: 70, y: -8 }, fB: { x: 50, y: -8 }, hF: { x: 40, y: -110 }, hB: { x: -30, y: -90 }, face: { mouth: 'o', eye: 'half', brow: -0.8 } }, 1);
const drive = { hip: { x: 18, y: -138 }, lean: 22, head: -20, fF: { x: 62, y: -8 }, fB: { x: -28, y: -8 }, bat: { a: 10 }, grip: { x: 48, y: -158 }, face: { mouth: 'flat', eye: 'open', brow: 0.7, look: 0.6, lookY: 0.4 } };
const follow = { hip: { x: 18, y: -142 }, lean: 14, head: -10, fF: { x: 62, y: -8 }, fB: { x: -28, y: -16 }, bat: { a: 168 }, grip: { x: 40, y: -300 }, eF: 1, eB: 1, face: { mouth: 'smile', eye: 'open', brow: 0.2, look: 0.8 } };
const bowledStumps = (t, Tb) => ({ s: [flyingPart(t, Tb, { x: 160, y: -620 }, 420, 80), flyingPart(t, Tb, { x: 300, y: -860 }, -700, -95), flyingPart(t, Tb, { x: 420, y: -560 }, 900, 92)], b: [flyingPart(t, Tb, { x: 200, y: -1000 }, 1500, 20), flyingPart(t, Tb, { x: 450, y: -900 }, -1300, -30)] });

// o: {bowl, after, afterDir, afterX, bowlerLook, batter, batLook, keepLook, slipLook, keeper, slip, ball, stumps, cheer, ump, noBowler}
function scene(ctx, t, o) {
  fieldBase(ctx, t, o.cheer ?? 0.1);
  drawStumps(ctx, STUMP_B);
  drawPerson(ctx, UMP_X, GY, 1, o.ump ? o.ump(t) : breathe(P.umpire, t), 'umpire');
  if (o.bowl) {
    let bx = -400, bp = null, dir = 1;
    if (t < o.bowl.tStride + 0.95) { const r = bowlerAt(t, o.bowl); bx = r.x; bp = r.pose; }
    else { bx = o.afterX ?? 430; bp = o.after ? o.after(t) : breathe(mix(P.stand, { face: { mouth: 'flat', look: 0.8 } }, 1), t); dir = o.afterDir ? o.afterDir(t) : 1; }
    if (bx > -200) drawPerson(ctx, bx, GY, dir, bp, o.bowlerLook || 'perry');
  }
  if (o.extra) o.extra(ctx, t);
  drawStumps(ctx, STUMP_G, o.stumps || {});
  drawPerson(ctx, GARY_X, GY, -1, o.batter || stanceIdle(t), o.batLook || 'engWBat');
  drawPerson(ctx, 1776, GY, -1, o.keeper || keeperIdle(t), o.keepLook || 'ausWKeeper');
  drawPerson(ctx, 1872, GY, -1, o.slip || slipIdle(t), o.slipLook || 'ausWSlip');
  if (o.ball) drawBallPath(ctx, t, o.ball, { trail: 10 });
}
function nightOverlay(ctx, t, k) {
  if (k <= 0) return;
  ctx.fillStyle = `rgba(10,18,48,${0.42 * k})`; ctx.fillRect(0, 0, W, H);
  for (const fx of [70, 1850]) { const g = ctx.createRadialGradient(fx, 230, 10, fx, 230, 260); g.addColorStop(0, `rgba(255,250,220,${0.75 * k})`); g.addColorStop(1, 'rgba(255,250,220,0)'); ctx.fillStyle = g; ctx.fillRect(fx - 260, 0, 520, 520); }
  ctx.globalAlpha = k; for (let i = 0; i < 30; i++) { const r = rng(i + 61); ctx.fillStyle = '#fff'; ctx.fillRect(r() * W, r() * 300, 3, 3); } ctx.globalAlpha = 1;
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
function football(ctx, x, y, r = 14, spin = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(spin);
  ctx.fillStyle = '#fff'; ctx.strokeStyle = COL.ink; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = COL.ink; ctx.beginPath(); for (let i = 0; i < 5; i++) { const a = i * 1.2566 - 1.57; ctx[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r * 0.38, Math.sin(a) * r * 0.38); } ctx.closePath(); ctx.fill();
  for (let i = 0; i < 5; i++) { const a = i * 1.2566 + 0.63; ctx.beginPath(); ctx.arc(Math.cos(a) * r * 0.85, Math.sin(a) * r * 0.85, r * 0.2, 0, 7); ctx.fill(); }
  ctx.restore();
}
function footballPitch(ctx, t, cheer) {
  drawBackdrop(ctx, t, { cheer });
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(0, GY + 40); ctx.lineTo(W, GY + 40); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(1180, GY + 40); ctx.lineTo(1260, GY - 20); ctx.stroke();
}
function goal(ctx, front) {
  // side-on goal at the right: back net drawn first, front post last
  const x0 = 1700, x1 = 1870, top = GY - 270;
  if (!front) {
    ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 2;
    for (let x = x0; x <= x1; x += 18) { ctx.beginPath(); ctx.moveTo(x, top + (x - x0) * 0.4); ctx.lineTo(x, GY); ctx.stroke(); }
    for (let y = top; y <= GY; y += 18) { ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, Math.max(y, top + (x1 - x0) * 0.4)); ctx.stroke(); }
  } else {
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 12; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x0, GY); ctx.lineTo(x0, top); ctx.lineTo(x1, top + (x1 - x0) * 0.4); ctx.stroke();
  }
}

// =============== TITLE ===============
function sTitle(ctx, t) {
  drawBackdrop(ctx, t, { cheer: 0.4 });
  const k = prog(0.2, 1.0, t);
  ctx.save(); ctx.translate(960, 210); ctx.scale(lerp(0.3, 1, Ease.back(k)), lerp(0.3, 1, Ease.back(k)));
  ctx.textAlign = 'center';
  ctx.font = font(900, 180, F_TITLE); ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillText('ELLYSE PERRY', 8, 48);
  textOutlined(ctx, 'ELLYSE PERRY', 0, 40, COL.red, '#fff', 18);
  const kk = Ease.back(prog(T.allround, T.allround + 0.4, t));
  if (kk > 0) { ctx.save(); ctx.translate(0, 112); ctx.scale(kk, kk); ctx.font = font(900, 64, F_TITLE); textOutlined(ctx, 'THE ALL-ROUNDER', 0, 24, '#0b5a31', '#fff', 12); ctx.restore(); }
  ctx.restore();
  const sk = prog(T.today, T.today + 0.9, t);
  if (sk > 0) {
    ctx.save(); ctx.font = font(400, 50, F_HAND); ctx.textAlign = 'center';
    const tw = ctx.measureText('greatest moments, as attempted by Gary').width;
    ctx.beginPath(); ctx.rect(960 - tw / 2 - 10, 355, (tw + 20) * sk, 80); ctx.clip();
    textOutlined(ctx, 'greatest moments, as attempted by Gary', 960, 405, '#2b4a8a', '#fff', 8);
    ctx.restore();
  }
  const pp = breathe(mix(P.stand, { bat: { a: 20 }, grip: { x: 30, y: -150 }, face: { mouth: 'smile', eye: 'open', look: 0.8 } }, 1), t, 1.2);
  drawPerson(ctx, 1600, GY, -1, pp, 'perry');
  football(ctx, 1520, GY - 14, 16, 0);
  nameTag(ctx, t, T.title + 0.4, T.n5, 1600, GY - 440, 'ELLYSE PERRY');
  [[T.both, 'BATS'], [6.38, 'BOWLS'], [7.03, 'FOOTBALL?!']].forEach(([t0, txt], i) => label(ctx, t, t0, T.today + 0.5, 1360 + i * 200, GY + 70, txt, '#0b5a31', 32));
  if (t > T.today - 0.3) {
    const walkEnd = T.today + 1.4;
    const x = lerp(-120, 560, Ease.out(prog(T.today - 0.3, walkEnd, t)));
    let g = t < walkEnd ? withBat(cyclePose(x + 120, { A: 26, lift: 16, lean: 3, hipY: -158, arm: 14 }), 70) : breathe(mix(P.stand, { bat: { a: 160 }, grip: { x: 20, y: -230 }, hF: { x: 40, y: -250 }, eF: 1, ball: 'F' }, 1), t, 1.5);
    g.face = t > T.bad ? { mouth: 'smirk', eye: 'open', brow: -0.3, look: 0.8 } : { mouth: 'smile', eye: 'open', brow: 0.2, look: 0.8 };
    drawPerson(ctx, x, GY, 1, g, 'garyCap');
    if (t > T.bad) label(ctx, t, T.bad, 999, x, GY + 70, 'EQUALLY BAD AT EVERYTHING', COL.red, 32);
  }
}

// =============== #5 SEVEN FOR 22 ===============
const S5 = { Tr: 21.0, Tb: 21.55 }; S5.bowl = mkBowler(S5.Tr - 0.3, 290, 640);
const s5Ball = pathOf([[S5.Tr, REL.x, REL.y], [S5.Tr + 0.3, 1200, GY - 6], [S5.Tb, STUMP_G - 6, GY - 80], [S5.Tb + 0.6, 1880, GY - 8, 40]], true);
function s5A(ctx, t) {
  scene(ctx, t, {
    bowl: S5.bowl, ball: s5Ball, stumps: bowledStumps(t, S5.Tb),
    batter: t < S5.Tb ? stanceIdle(t) : mix(P.stance, { face: { mouth: 'o', eye: 'wide', brow: -0.8, look: -0.6 } }, 1),
    after: t2 => t2 > S5.Tb + 0.2 ? celebrate(t2) : breathe(P.stand, t2), cheer: t > S5.Tb ? 0.9 : 0.3, ump: t > S5.Tb + 0.4 ? () => P.umpireOut : null,
  });
  impactBurst(ctx, t, S5.Tb, STUMP_G, GY - 80, 1.2);
  famousCard(ctx, t, 18.2, 20.7, 'CANTERBURY, 2019', 'ODI v England');
  const wT = [21.6, 21.85, 22.1, 22.35, 22.6, 22.85, 23.1];
  const nW = wT.filter(x => t > x).length;
  if (t > 21.6) {
    scoreboard(ctx, t, 21.6, T.n5gary + 0.1, 1360, 140, 'E. PERRY', [['WICKETS', String(nW), COL.yellow], ['RUNS', String(Math.round(22 * Ease.out3(prog(21.6, 23.2, t)))), '#fff']], { w: 480, rh: 60 });
    wT.forEach((x, i) => { const s = popScale(t, x, T.n5gary + 0.1, 0.25, 0.2); if (s <= 0) return; ctx.save(); ctx.translate(1060 + i * 90, 400); ctx.scale(s, s); ctx.fillStyle = COL.red; ctx.beginPath(); ctx.arc(0, 0, 34, 0, 7); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.stroke(); ctx.font = font(900, 40, F_TITLE); ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.fillText('W', 0, 14); ctx.restore(); });
  }
  if (t > 24.0) bigWord(ctx, t, 24.0, T.n5gary + 0.2, 640, 420, 'ALL OUT 75', COL.red, 100);
  nameTag(ctx, t, T.n5 + 0.3, 18.2, 430, GY - 430, 'ELLYSE PERRY');
  hud(ctx, t, '#5', '7 for 22', T.n5);
}
const G5 = { s: 26.6, e: 30.6, per: (30.6 - 26.6) / 7 };
function s5B(ctx, t) {
  scene(ctx, t, { batter: mix(t > 28.5 ? P.stand : stanceIdle(t), { face: { mouth: t > 29.5 ? 'frown' : 'flat', brow: 0.6, look: 0.8 } }, 1) });
  let x, g, dir = 1;
  if (t < G5.s) { x = 60; g = breathe(mix(P.stand, { ball: 'F' }, 1), t); }
  else if (t < G5.e) {
    const u = ((t - G5.s) / G5.per) % 1; const fwd = u < 0.6;
    x = fwd ? lerp(-60, 300, Ease.inOut(u / 0.6)) : lerp(300, -60, Ease.inOut((u - 0.6) / 0.4)); dir = fwd ? 1 : -1;
    g = cyclePose(t * 900, { A: 36, lift: 30, lean: 14, hipY: -152, arm: 18 }); g.ball = 'F';
    g.face = { mouth: 'open', eye: 'open', brow: 0.6, look: 0.8 };
  } else { x = 470; g = breathe(mix(P.stand, { lean: 30, hF: { x: 40, y: -110 }, hB: { x: 30, y: -100 }, ball: 'F', face: { mouth: 'open', eye: 'half', brow: -0.6, look: 0.4 } }, 1), t, 3); }
  drawPerson(ctx, x, GY, dir, g, 'garyField');
  if (t > G5.e) { const hp = personPoint(x, GY, dir, 1, g, 'head'); sweat(ctx, t, hp.x, hp.y); }
  const n = Math.min(7, Math.floor(Math.max(0, t - G5.s) / G5.per + 0.4));
  if (t > G5.s) label(ctx, t, G5.s, 999, 760, 300, `RUN-UPS: ${n}`, COL.ink, 50);
  if (t > T.n5yet) bigWord(ctx, t, T.n5yet, 999, 760, 420, 'BALLS BOWLED: 0', COL.red, 80);
  turnBanner(ctx, t, T.n5gary);
  hud(ctx, t, '#5', '7 for 22', T.n5);
}

// =============== #4 TWO HUNDRED AND THIRTEEN ===============
const M4 = { s: 41.7, e: 44.6 };
function s4A(ctx, t) {
  const per = (M4.e - M4.s) / 6, inM = t > M4.s && t < M4.e;
  let b = stanceIdle(t), ball = null;
  const Tr1 = 38.6, Tc1 = 39.15; const bowl1 = mkBowler(Tr1 - 0.3, 290, 640);
  if (t < M4.s - 0.5) {
    b = t < Tc1 - 0.3 ? stanceIdle(t) : t < 40.2 ? track(t, [[Tc1 - 0.3, P.stance], [Tc1, drive, 'out'], [Tc1 + 0.35, follow, 'out']]) : breathe(mix(P.celebrate, { bat: { a: 176 }, grip: { x: 18, y: -350 } }, 1), t, 2);
    ball = pathOf([[Tr1, REL.x, REL.y], [Tc1 - 0.15, 1300, GY - 6], [Tc1, 1440, GY - 40], [Tc1 + 1.0, -120, GY - 4, 6]]);
  } else if (inM) {
    const u = ((t - M4.s) / per) % 1, i = Math.floor((t - M4.s) / per), t0 = M4.s + i * per;
    b = track(u, [[0, P.stance], [0.35, P.backlift, 'out'], [0.5, drive, 'in'], [0.75, follow, 'out'], [1, P.stance]]);
    ball = pathOf([[t0 - per * 0.2, 300, GY - 300], [t0 + 0.5 * per, 1440, GY - 40, 40], [t0 + 1.3 * per, -100, GY - 10, 10]]);
  } else if (t >= M4.e) b = breathe(mix(P.celebrate, { bat: { a: 176 }, grip: { x: 18, y: -350 } }, 1), t, 2);
  scene(ctx, t, { bowl: t < M4.s - 0.5 ? bowl1 : null, bowlerLook: 'engSlip', batter: b, batLook: 'perryTest', keepLook: 'engKeeper', slipLook: 'engSlip', cheer: t > Tc1 ? 0.8 : 0.3, ump: t > Tc1 + 0.6 && t < 40.6 ? P_UMP_FOUR : null });
  if (ball) drawBallPath(ctx, t, ball, { trail: 8 });
  nightOverlay(ctx, t, 1);
  if (inM) pill(ctx, t, M4.s, M4.e, 960, 150, '⏩  FAST FORWARD');
  famousCard(ctx, t, 36.6, 39.0, 'NORTH SYDNEY, 2017', 'Day-night Ashes Test');
  const runs = t < 39.66 ? 99 : t < 41.74 ? 100 : Math.round(lerp(100, 213, Ease.inOut(prog(41.74, 44.68, t))));
  if (t > 38.4) scoreboard(ctx, t, 38.4, T.n4gary + 0.1, 1460, 150, 'E. PERRY', [['RUNS', String(runs) + (runs >= 213 ? '*' : ''), runs >= 100 ? COL.yellow : '#fff']], { w: 460, rh: 90 });
  if (t > 39.66 && t < 41.7) bigWord(ctx, t, 39.66, 41.7, 760, 420, 'FIRST 100!', COL.red, 100);
  if (t > 44.68) bigWord(ctx, t, 44.68, T.n4gary + 0.2, 760, 420, '213 NOT OUT', COL.red, 100);
  hud(ctx, t, '#4', '213', T.n4, { dark: true });
}
function s4B(ctx, t) {
  const s = 46.2, per = 0.5, inM = t > s && t < T.n4one;
  let b = stanceIdle(t), ball = null;
  if (inM) {
    const u = ((t - s) / per) % 1, i = Math.floor((t - s) / per), t0 = s + i * per;
    b = track(u, [[0, P.stance], [0.45, P.stance], [0.6, mix(P.block, { face: { mouth: 'flat', brow: 0.9 } }, 1), 'out'], [1, P.stance]]);
    ball = pathOf([[t0, 300, GY - 300], [t0 + 0.6 * per, 1440, GY - 40], [t0 + per, 1360, GY - 6, 10]]);
  } else if (t >= T.n4one) b = breathe(mix(P.celebrate, { bat: { a: 176 }, grip: { x: 18, y: -350 }, face: { mouth: 'grin', eye: 'happy' } }, 1), t, 3);
  scene(ctx, t, { batter: b, batLook: 'gary', bowlerLook: 'engSlip', keepLook: 'engKeeper', slipLook: 'engSlip', cheer: t > T.n4one ? 0.15 : 0.05 });
  if (ball) drawBallPath(ctx, t, ball, { trail: 6 });
  nightOverlay(ctx, t, 1);
  if (inM) pill(ctx, t, s, T.n4one, 960, 610, '⏩  FAST FORWARD');
  const balls = Math.min(200, Math.round(200 * prog(s, 49.6, t)));
  scoreboard(ctx, t, T.n4gary + 0.2, 999, 640, 150, 'GARY', [['RUNS', t > T.n4one ? '1' : '0', t > T.n4one ? COL.yellow : '#fff'], ['BALLS', String(balls), '#fff']], { w: 460, rh: 60 });
  if (t > T.n4one) { bigWord(ctx, t, T.n4one, 999, 1100, 400, '1 RUN!', COL.red, 100); label(ctx, t, T.n4one + 0.4, 999, GARY_X - 20, GY - 450, 'BEST DAY EVER', COL.ink, 34); }
  turnBanner(ctx, t, T.n4gary);
  hud(ctx, t, '#4', '213', T.n4, { dark: true });
}

// =============== #3 THE DOUBLE ===============
function s3A(ctx, t) {
  drawBackdrop(ctx, t, { cheer: 0.5 });
  const sw = ((t * 0.9) % 1);
  const batP = track(sw, [[0, P.stance], [0.35, P.backlift, 'out'], [0.5, drive, 'in'], [0.75, follow, 'out'], [1, P.stance]]);
  drawPerson(ctx, 560, GY, 1, batP, 'perryBat');
  const bowlCycle = (t * 0.8) % 1.3;
  const bp = bowlerAt(bowlCycle, { tStride: 0, xStride: 0, speed: 0, xStart0: 0 }).pose;
  drawPerson(ctx, 1360, GY, -1, bp, 'perry');
  famousCard(ctx, t, 55.0, 57.0, 'T20 INTERNATIONALS', '2019');
  const runs = Math.round(1000 * Ease.out3(prog(60.65, 61.6, t)));
  const wk = Math.round(100 * Ease.out3(prog(62.26, 63.0, t)));
  if (t > 60.6) scoreboard(ctx, t, 60.6, T.n3gary + 0.1, 560, 150, 'RUNS', [['', runs.toLocaleString('en-US'), runs >= 1000 ? COL.yellow : '#fff']], { w: 360, rh: 90 });
  if (t > 62.2) scoreboard(ctx, t, 62.2, T.n3gary + 0.1, 1360, 150, 'WICKETS', [['', String(wk), wk >= 100 ? COL.yellow : '#fff']], { w: 360, rh: 90 });
  if (t > 57.16) label(ctx, t, 57.16, T.n3gary, 960, 450, 'THE FIRST CRICKETER EVER', COL.red, 44);
  if (t > 59.59) label(ctx, t, 59.59, T.n3gary, 960, 505, 'MAN OR WOMAN', '#0b5a31', 40);
  if (t > 63.2) { bigWord(ctx, t, 63.2, T.n3gary + 0.2, 960, 360, '1,000 + 100', COL.red, 90); for (let i = 0; i < 40; i++) { const r = rng(i + 7); const y = ((t - 63.2) * (90 + r() * 140) + r() * 1100) % 1150 - 60; ctx.fillStyle = ['#f4c400', '#0b5a31', '#fff'][i % 3]; ctx.save(); ctx.translate(r() * W, y); ctx.rotate(t * 3 + i); ctx.fillRect(-6, -3, 12, 6); ctx.restore(); } }
  hud(ctx, t, '#3', 'THE DOUBLE', T.n3);
}
const M3 = { s: 66.6, per: 0.9 };
function s3B(ctx, t) {
  const i = Math.max(0, Math.floor((t - M3.s) / M3.per)), st = M3.s + i * M3.per;
  const done = t > T.n3balls;
  const bowl = mkBowler(st + 0.1, 290, 1600);
  const ball = pathOf([[st + 0.4, REL.x, REL.y], [st + 0.6, 1300, GY - 6], [st + 0.72, 1470, GY - 60], [st + 1.4, 300, -100, 300]]);
  const batter = t > M3.s && !done ? track(((t - st) / M3.per), [[0, P.stance], [0.6, P.backlift, 'out'], [0.8, drive, 'in'], [1, follow]]) : stanceIdle(t);
  scene(ctx, t, { bowl: done ? null : bowl, ball: done ? null : ball, batter: mix(batter, { face: { mouth: 'grin' } }, 1), bowlerLook: 'garyField', cheer: 0.3, ump: !done && t > M3.s + 0.7 ? () => P.umpireSix : null });
  if (done) { drawPerson(ctx, 430, GY, 1, mix(sitDown, { hF: { x: 30, y: -250 }, hB: { x: 20, y: -250 }, eF: 1, eB: 1, face: { mouth: 'frown', eye: 'closed', brow: -0.8 } }, 1), 'garyField'); }
  if (t > M3.s && !done) pill(ctx, t, M3.s, T.n3balls, 960, 610, '⏩  FAST FORWARD');
  const runs = Math.min(1000, Math.round(1000 * Ease.inOut(prog(M3.s, 71.0, t))));
  const balls = Math.min(100, Math.round(100 * prog(M3.s, 72.3, t)));
  scoreboard(ctx, t, T.n3gary + 0.2, 999, 640, 150, "GARY'S BOWLING", [['RUNS CONCEDED', runs.toLocaleString('en-US'), runs >= 1000 ? COL.red : '#fff'], ['BALLS', String(balls), '#fff']], { w: 520, rh: 60 });
  if (done) bigWord(ctx, t, T.n3balls, 999, 1200, 400, '1,000 IN 100', COL.red, 90);
  turnBanner(ctx, t, T.n3gary);
  hud(ctx, t, '#3', 'THE DOUBLE', T.n3);
}

// =============== #2 WORLD CHAMPION ===============
function cabinet(ctx, x, y, w, h) {
  ctx.fillStyle = '#7a4a26'; ctx.strokeStyle = COL.ink; ctx.lineWidth = 5; rrect(ctx, x - w / 2, y - h, w, h, 10); ctx.fill(); ctx.stroke();
  ctx.fillStyle = 'rgba(200,230,255,0.25)'; ctx.fillRect(x - w / 2 + 14, y - h + 14, w - 28, h - 28);
  ctx.fillStyle = '#5b3a1e'; for (let k = 1; k <= 2; k++) ctx.fillRect(x - w / 2 + 14, y - h + k * (h / 3), w - 28, 10);
}
function s2A(ctx, t) {
  drawBackdrop(ctx, t, { cheer: 0.6 });
  const CX = 1180, CW = 760, CH = 560;
  cabinet(ctx, CX, GY, CW, CH);
  const pops = [77.9, 80.0, 82.04, 82.3, 82.58, 82.85, 83.1, 83.35, 83.6];
  pops.forEach((pt, i) => { const s = popScale(t, pt, 999, 0.3, 0.2); if (s <= 0) return; const row = Math.floor(i / 3), col = i % 3; trophy(ctx, CX - 220 + col * 220, GY - CH + 14 + (row + 1) * (CH / 3) - 2, s * 1.05, i === 1 ? '#e8e8f0' : '#f6c531'); });
  const pp = breathe(mix(P.celebrate, { face: { mouth: 'grin', eye: 'happy' } }, 1), t, 2);
  drawPerson(ctx, 520, GY, 1, pp, 'perry');
  label(ctx, t, 77.82, T.n2gary, 520, GY + 70, 'T20 WORLD CUP', COL.yellow, 34);
  if (t > 79.99) label(ctx, t, 79.99, T.n2gary, 520, GY + 120, 'ODI WORLD CUP', COL.yellow, 34);
  if (t > 82.04) bigWord(ctx, t, 82.04, T.n2gary + 0.2, 520, 300, 'AGAIN & AGAIN', COL.red, 80);
  nameTag(ctx, t, T.n2 + 0.3, 77.6, 520, GY - 520, 'ELLYSE PERRY');
  hud(ctx, t, '#2', 'WORLD CHAMPION', T.n2);
}
function s2B(ctx, t) {
  drawBackdrop(ctx, t, { cheer: 0.05 });
  cabinet(ctx, 1180, GY, 760, 560);
  const g = breathe(mix(P.stand, { hF: { x: 60, y: -300 }, eF: 1, face: { mouth: 'grin', eye: 'happy', look: 0.6, lookY: -0.6 } }, 1), t, 2);
  drawPerson(ctx, 640, GY, 1, g, 'garyField');
  const hp = personPoint(640, GY, 1, 1, g, 'hF');
  trophy(ctx, hp.x + 4, hp.y + 10, 0.6, '#c9a15a');
  ctx.save(); ctx.translate(hp.x + 4, hp.y + 34); ctx.restore();
  // spotlight sparkle
  for (let i = 0; i < 6; i++) { const a = t * 2 + i; ctx.fillStyle = '#fff6b0'; ctx.beginPath(); ctx.arc(hp.x + Math.cos(a) * 60, hp.y - 30 + Math.sin(a) * 40, 4, 0, 7); ctx.fill(); }
  if (t > T.n2under) label(ctx, t, T.n2under, 999, 640, 300, 'GARY · UNDER 9s', COL.ink, 44);
  if (t > T.n2turn) bigWord(ctx, t, T.n2turn, 999, 1180, 230, 'FOR TURNING UP', COL.red, 80);
  label(ctx, t, 85.0, 999, 1180, GY - 300, '(EMPTY)', '#cfd6e4', 40);
  turnBanner(ctx, t, T.n2gary);
  hud(ctx, t, '#2', 'WORLD CHAMPION', T.n2);
}

// =============== #1 TWO SPORTS ===============
const kickPose = { hip: { x: 0, y: -160 }, lean: -8, head: 6, fF: { x: 80, y: -70 }, fB: { x: -8, y: -8 }, hF: { x: 60, y: -230 }, hB: { x: -70, y: -220 }, face: { mouth: 'flat', eye: 'open', brow: 0.6, look: 0.8 } };
function s1A(ctx, t) {
  const Tk = 97.6, Tg = 98.5;
  footballPitch(ctx, t, t > Tg ? 1 : 0.5);
  goal(ctx, false);
  // keeper (Sweden) comes off her line and dives too late
  const kx = 1640, kp = t < Tk ? breathe(mix(P.stand, { hip: { x: 0, y: -140 }, lean: 16, hF: { x: 40, y: -180 }, hB: { x: 30, y: -170 }, eF: -1, eB: -1, face: { mouth: 'flat', look: 0.8 } }, 1), t, 1.2) : mix(P.stand, { hip: { x: 0, y: -170 }, lean: -20, hF: { x: 10, y: -400 }, hB: { x: -10, y: -390 }, eF: 1, eB: 1, face: { mouth: 'o', eye: 'wide', look: 0.6, lookY: -1 } }, 1);
  drawPerson(ctx, kx, GY, -1, kp, 'swedenFoot');
  // Perry dribbles in and chips
  let px, pg;
  if (t < Tk - 0.25) { px = lerp(300, 1050, prog(95.3, Tk - 0.25, t)); pg = cyclePose(px * 1.2, { A: 30, lift: 22, lean: 8, hipY: -156, arm: 16 }); }
  else if (t < Tk + 0.4) { px = 1050; pg = track(t, [[Tk - 0.25, mix(P.stand, { fF: { x: -40, y: -40 } }, 1)], [Tk, kickPose, 'out']]); }
  else { px = 1050; pg = celebrate(t); }
  drawPerson(ctx, px, GY, 1, pg, 'perryFoot');
  let bx, by;
  if (t < Tk) { bx = px + 46; by = GY - 14 - Math.abs(Math.sin(t * 8)) * 8; }
  else { const u = clamp((t - Tk) / (Tg - Tk)); bx = lerp(1096, 1780, u); by = GY - 14 - Math.sin(u * Math.PI) * 360 + u * 0; if (t > Tg) { bx = 1790; by = GY - 14; } }
  football(ctx, bx, by, 16, t * 8);
  goal(ctx, true);
  if (t > Tg) bigWord(ctx, t, Tg, 101.0, 900, 360, 'GOAL!', COL.red, 140);
  famousCard(ctx, t, 93.2, 95.4, "FIFA WOMEN'S WORLD CUP, 2011", 'Australia v Sweden');
  if (t > 99.46) { const s = popScale(t, 99.46, 999, 0.35, 0.2); ctx.save(); ctx.translate(900, 300); ctx.scale(s, s); drawBall(ctx, -60, 0, 34, 0); football(ctx, 60, 0, 34, 0); ctx.restore(); label(ctx, t, 99.46, 999, 900, 400, 'FIRST AUSSIE IN BOTH WORLD CUPS', '#0b5a31', 40); }
  nameTag(ctx, t, T.n1 + 0.3, 95.2, 300, GY - 440, 'ELLYSE PERRY');
  hud(ctx, t, '#1', 'TWO SPORTS', T.n1);
}
function s1B(ctx, t) {
  const Tk = T.n1toe - 0.25;
  footballPitch(ctx, t, 0.05);
  goal(ctx, false); goal(ctx, true);
  const gx = 760;
  let g;
  if (t < 105.6) g = breathe(mix(P.stand, { face: { mouth: 'smile', look: 0.8, lookY: 0.6 } }, 1), t);
  else if (t < Tk - 0.3) g = mix(P.stand, { fF: { x: -50, y: -50 }, lean: -4, face: { mouth: 'flat', brow: 0.8, look: 0.8, lookY: 0.6 } }, 1);
  else if (t < Tk + 0.05) g = track(t, [[Tk - 0.3, mix(P.stand, { fF: { x: -50, y: -50 } }, 1)], [Tk, kickPose, 'out']]);
  else { const hop = Math.abs(Math.sin((t - Tk) * 9)) * 40; g = mix(P.stand, { hip: { x: 0, y: -162 - hop }, lean: 20, head: -6, fF: { x: 50, y: -80 - hop }, fB: { x: -6, y: -8 - hop }, hF: { x: 56, y: -100 - hop }, hB: { x: 44, y: -110 - hop }, eF: -1, eB: -1, face: { mouth: 'open', eye: 'wide', brow: -1, look: 0.2 } }, 1); }
  drawPerson(ctx, gx, GY, 1, g, 'garyField', 1, { groundY: GY });
  const bx = t < Tk ? gx + 70 : gx + 70 + Math.min(14, (t - Tk) * 30);
  drawBall(ctx, bx, GY - 10, 14, 0);
  if (t > T.n1ball) { ctx.strokeStyle = COL.red; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(gx + 70, GY - 10, 34, 0, 7); ctx.stroke(); label(ctx, t, T.n1ball, Tk, gx + 280, GY - 60, '← CRICKET BALL', COL.red, 34); }
  impactBurst(ctx, t, Tk, gx + 80, GY - 30, 1);
  if (t > Tk) { bigWord(ctx, t, Tk, 999, 1200, 380, 'OUCH!', COL.red, 130); label(ctx, t, Tk + 0.3, 999, 1200, 470, 'BALL MOVED: 2cm', COL.ink, 40); }
  turnBanner(ctx, t, T.n1gary);
  hud(ctx, t, '#1', 'TWO SPORTS', T.n1);
}

// =============== OUTRO ===============
function sOutro(ctx, t) {
  drawBackdrop(ctx, t, { cheer: 0.3 });
  const pp = breathe(mix(P.stand, { bat: { a: 20 }, grip: { x: 30, y: -150 }, face: { mouth: 'smile', eye: 'happy', look: 0.6 } }, 1), t, 1.2);
  drawPerson(ctx, 600, GY, 1, pp, 'perry');
  football(ctx, 680, GY - 14 - Math.abs(Math.sin(t * 5)) * 30, 16, t * 4);
  nameTag(ctx, t, T.outro + 0.2, 999, 600, GY - 500, 'BRILLIANT AT TWO SPORTS');
  const hop = Math.abs(Math.sin(t * 7)) * 30;
  const g = mix(P.stand, { hip: { x: 0, y: -162 - hop }, lean: 14, fF: { x: 40, y: -80 - hop }, fB: { x: -6, y: -8 - hop }, hF: { x: 46, y: -110 - hop }, hB: { x: -40, y: -200 - hop }, eB: 1, face: { mouth: 'frown', eye: 'half', brow: -0.8, look: 0.4 } }, 1);
  drawPerson(ctx, 1320, GY, -1, g, 'garyField', 1, { groundY: GY });
  const fp = personPoint(1320, GY, -1, 1, g, 'fF');
  ctx.fillStyle = '#fff'; ctx.strokeStyle = COL.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(fp.x, fp.y - 4, 22, 14, 0, 0, 7); ctx.fill(); ctx.stroke();
  if (t > T.gary2 + 0.5) nameTag(ctx, t, T.gary2 + 0.5, 999, 1320, GY - 460, 'STILL WORKING ON ONE', '#cfd6e4');
  drawCounter(ctx, t, 1 - prog(T.outro, T.outro + 0.4, t));
}

const OUT_TIMES = [T.n5yet, T.n4one, T.n3balls, T.n2turn, T.n1toe];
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
