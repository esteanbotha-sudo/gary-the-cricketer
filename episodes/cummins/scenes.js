// Episode: Pat Cummins's greatest moments (as attempted by Gary).
'use strict';
const COUNTER_LABEL = 'TIMES GARY FAILED';
const DURATION = NARRATION_END;
const REL = { x: 359, y: GY - 372 };

const stanceIdle = t => breathe(P.stance, t, 1.2);
const keeperIdle = t => breathe(P.keeper, t, 1.2);
const slipIdle = t => breathe(mix(P.keeper, { hip: { x: 0, y: -122 }, lean: 30, head: -20, hF: { x: 50, y: -150 }, hB: { x: 44, y: -146 } }, 1), t, 1.2, 1);
const celebrate = t => breathe(mix(P.celebrate, { face: { mouth: 'grin', eye: 'happy' } }, 1), t, 2);
const batRaise = t => breathe(mix(P.celebrate, { bat: { a: 176 }, grip: { x: 18, y: -350 } }, 1), t, 2);
const drive = { hip: { x: 18, y: -138 }, lean: 22, head: -20, fF: { x: 62, y: -8 }, fB: { x: -28, y: -8 }, bat: { a: 10 }, grip: { x: 48, y: -158 }, face: { mouth: 'flat', eye: 'open', brow: 0.7, look: 0.6, lookY: 0.4 } };
const follow = { hip: { x: 22, y: -140 }, lean: 16, head: -12, fF: { x: 66, y: -8 }, fB: { x: -30, y: -12 }, bat: { a: 168 }, grip: { x: 40, y: -300 }, eF: 1, eB: 1, face: { mouth: 'smile', eye: 'open', brow: 0.2, look: 0.8 } };
const loft = { hip: { x: 10, y: -146 }, lean: 4, head: -4, fF: { x: 50, y: -8 }, fB: { x: -30, y: -10 }, bat: { a: 200 }, grip: { x: 20, y: -330 }, eF: 1, eB: 1, face: { mouth: 'grin', eye: 'open', brow: 0.4, look: 0.8, lookY: -0.6 } };
const block = mix(P.block, { face: { mouth: 'flat', brow: 0.8, look: 0.6 } }, 1);
const bowledStumps = (t, Tb) => ({ s: [flyingPart(t, Tb, { x: 160, y: -620 }, 420, 80), flyingPart(t, Tb, { x: 300, y: -860 }, -700, -95), flyingPart(t, Tb, { x: 420, y: -560 }, 900, 92)], b: [flyingPart(t, Tb, { x: 200, y: -1000 }, 1500, 20), flyingPart(t, Tb, { x: 450, y: -900 }, -1300, -30)] });
const runPose = (x, lean = 18) => withBat(cyclePose(x * 1.3, { A: 40, lift: 34, lean, hipY: -150, arm: 20 }), 80);
const runNoBat = (x, lean = 18) => cyclePose(x * 1.3, { A: 40, lift: 34, lean, hipY: -150, arm: 20 });
const stillNS = t => withBat(breathe(mix(P.stand, { lean: 10, face: { mouth: 'flat', look: 0.8 } }, 1), t), 70);
const search = t => breathe(mix(P.stand, { hF: { x: 40, y: -292 }, eF: 1, lean: -4, head: 10 + Math.sin(t * 2) * 8, face: { mouth: 'o', eye: 'open', brow: -0.4, look: Math.sin(t * 1.7), lookY: -0.8 } }, 1), t);
const holdBall = t => breathe(mix(P.stand, { hF: { x: 40, y: -200 }, eF: -1, face: { mouth: 'smile', eye: 'open', brow: 0.4, look: 0.8 } }, 1), t, 1.5);

// o: {bowl, after, afterX, bowlerLook, batter, batLook, batDraw, keepLook, slipLook, keeper, slip, ball, stumps, stumpsB, cheer, ump, extra, ns, nsLook}
function scene(ctx, t, o) {
  fieldBase(ctx, t, o.cheer ?? 0.1);
  drawStumps(ctx, STUMP_B, o.stumpsB || {});
  drawPerson(ctx, UMP_X, GY, 1, o.ump ? o.ump(t) : breathe(P.umpire, t), 'umpire');
  if (o.ns) drawPerson(ctx, o.nsX ?? 470, GY, o.nsDir ?? 1, o.ns, o.nsLook);
  if (o.bowl) {
    let bx = -400, bp = null;
    if (t < o.bowl.tStride + 0.95) { const r = bowlerAt(t, o.bowl); bx = r.x; bp = r.pose; }
    else { bx = o.afterX ?? 430; bp = o.after ? o.after(t) : breathe(mix(P.stand, { face: { mouth: 'flat', look: 0.8 } }, 1), t); }
    if (bx > -200) drawPerson(ctx, bx, GY, 1, bp, o.bowlerLook || 'cummins');
  }
  if (o.extra) o.extra(ctx, t);
  drawStumps(ctx, STUMP_G, o.stumps || {});
  if (o.batDraw) o.batDraw(ctx, t); else drawPerson(ctx, GARY_X, GY, -1, o.batter || stanceIdle(t), o.batLook || 'gary');
  drawPerson(ctx, 1776, GY, -1, o.keeper || keeperIdle(t), o.keepLook || 'ausKeeper');
  drawPerson(ctx, 1872, GY, -1, o.slip || slipIdle(t), o.slipLook || 'smithCap');
  if (o.ball) drawBallPath(ctx, t, o.ball, { trail: 10 });
}
function sparkles(ctx, t, x, y) {
  for (let i = 0; i < 5; i++) { const a = t * 1.5 + i * 1.26; ctx.fillStyle = '#fff6b0'; ctx.beginPath(); ctx.arc(x + Math.cos(a) * 120, y + Math.sin(a) * 120, 5, 0, 7); ctx.fill(); }
}
function confetti(ctx, t, t0, cols = ['#f6c531', '#0b5a31', '#fff', '#f6c500']) {
  for (let i = 0; i < 60; i++) { const r = rng(i + 31); const y = ((t - t0) * (90 + r() * 140) + r() * 1100) % 1150 - 60; ctx.fillStyle = cols[i % 4]; ctx.save(); ctx.translate(r() * W, y); ctx.rotate(t * 3 + i); ctx.fillRect(-7, -3, 14, 6); ctx.restore(); }
}
function coin(ctx, x, y, t) {
  const sx = Math.abs(Math.cos(t * 18)) * 0.9 + 0.1;
  ctx.save(); ctx.translate(x, y); ctx.scale(sx, 1); ctx.fillStyle = '#f6c500'; ctx.strokeStyle = '#8a6a00'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, 16, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore();
}
function trophy(ctx, x, y, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#f2c230'; ctx.strokeStyle = '#8a6a00'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(0, -60, 34, 46, 0, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillRect(-8, -18, 16, 30); ctx.strokeRect(-8, -18, 16, 30);
  ctx.fillStyle = '#5a3d1e'; ctx.fillRect(-24, 12, 48, 18); ctx.strokeRect(-24, 12, 48, 18);
  ctx.restore();
}
function machine(ctx, x, t, fire) {
  ctx.strokeStyle = COL.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x - 50, GY); ctx.lineTo(x, GY - 150); ctx.lineTo(x + 50, GY); ctx.stroke();
  ctx.fillStyle = '#c8102e'; rrect(ctx, x - 70, GY - 240, 140, 100, 14); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#333'; ctx.beginPath(); ctx.arc(x + 30, GY - 190, 30 + (fire ? 4 : 0), 0, 7); ctx.fill(); ctx.stroke();
  ctx.save(); ctx.translate(x + 30, GY - 190); ctx.rotate(t * 30); ctx.strokeStyle = '#888'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-24, 0); ctx.lineTo(24, 0); ctx.stroke(); ctx.restore();
  ctx.fillStyle = '#fff'; ctx.font = font(900, 26, F_TITLE); ctx.textAlign = 'center'; ctx.fillText('BOWL-O-MATIC', x - 10, GY - 255);
}

// =============== TITLE ===============
function sTitle(ctx, t) {
  drawBackdrop(ctx, t, { cheer: 0.4 });
  const k = prog(0.2, 1.0, t);
  ctx.save(); ctx.translate(960, 210); ctx.scale(lerp(0.3, 1, Ease.back(k)), lerp(0.3, 1, Ease.back(k)));
  ctx.textAlign = 'center';
  ctx.font = font(900, 170, F_TITLE); ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillText('PAT CUMMINS', 8, 48);
  textOutlined(ctx, 'PAT CUMMINS', 0, 40, COL.red, '#fff', 18);
  [['FAST BOWLER', T.all, -330], ['CAPTAIN', 2.83, 0], ['FINISHER', 3.44, 300]].forEach(([w, tw, dx]) => {
    const kk = Ease.back(prog(tw, tw + 0.35, t));
    if (kk > 0) { ctx.save(); ctx.translate(dx, 112); ctx.scale(kk, kk); ctx.font = font(900, 58, F_TITLE); textOutlined(ctx, w, 0, 24, '#0b5a31', '#fff', 12); ctx.restore(); }
  });
  ctx.restore();
  const sk = prog(T.today, T.today + 0.9, t);
  if (sk > 0) {
    ctx.save(); ctx.font = font(400, 50, F_HAND); ctx.textAlign = 'center';
    const tw = ctx.measureText('greatest moments, as attempted by Gary').width;
    ctx.beginPath(); ctx.rect(960 - tw / 2 - 10, 375, (tw + 20) * sk, 80); ctx.clip();
    textOutlined(ctx, 'greatest moments, as attempted by Gary', 960, 425, '#2b4a8a', '#fff', 8);
    ctx.restore();
  }
  const cp = holdBall(t);
  drawPerson(ctx, 1600, GY, -1, cp, 'cummins');
  const hp = personPoint(1600, GY, -1, 1, cp, 'hF'); drawBall(ctx, hp.x, hp.y - 6);
  sparkles(ctx, t, 1600, GY - 260);
  nameTag(ctx, t, T.title + 0.4, T.n5, 1600, GY - 460, 'PAT CUMMINS');
  if (t > T.today - 0.3) {
    const walkEnd = T.today + 1.4;
    const x = lerp(-120, 560, Ease.out(prog(T.today - 0.3, walkEnd, t)));
    let g;
    if (t < walkEnd) g = withBat(cyclePose(x + 120, { A: 26, lift: 16, lean: 3, hipY: -158, arm: 14 }), 70);
    else if (t < T.bad) g = breathe(mix(P.stand, { bat: { a: 20 }, grip: { x: 30, y: -150 }, face: { mouth: 'smile', eye: 'open', look: 0.8 } }, 1), t, 1.5);
    else g = breathe(mix(P.stand, { bat: { a: 20 }, grip: { x: 30, y: -150 }, lean: 8, face: { mouth: 'o', eye: 'wide', brow: -0.6, look: 0.6 } }, 1), t, 1.5);
    drawPerson(ctx, x, GY, 1, g, 'gary', 1, { groundY: GY });
    if (t > T.bad) label(ctx, t, T.bad, 999, x, GY + 70, 'NONE OF THE ABOVE', COL.red, 34);
  }
}

// =============== #5 THE DEBUT ===============
const S5 = { Tr: 16.0, Tb: 16.55, cut: 19.9, Tr2: 20.35, Tc2: 20.9 }; S5.bowl = mkBowler(S5.Tr - 0.3, 290, 640); S5.bowl2 = mkBowler(S5.Tr2 - 0.3, 290, 640);
const s5Ball = pathOf([[S5.Tr, REL.x, REL.y], [S5.Tr + 0.3, 1200, GY - 6], [S5.Tb, STUMP_G - 6, GY - 80], [S5.Tb + 0.6, 1880, GY - 8, 40]], true);
const s5Ball2 = pathOf([[S5.Tr2, REL.x, REL.y], [S5.Tr2 + 0.3, 1250, GY - 6], [S5.Tc2, 1450, GY - 60], [S5.Tc2 + 1.6, -120, GY - 6, 4]]);
function s5A(ctx, t) {
  if (t < S5.cut) {
    const bat = t < S5.Tb ? stanceIdle(t) : mix(P.stance, { face: { mouth: 'o', eye: 'wide', brow: -0.8, look: -0.6 } }, 1);
    scene(ctx, t, { bowl: S5.bowl, ball: s5Ball, batter: bat, batLook: 'saTestBat', stumps: bowledStumps(t, S5.Tb), cheer: 0.5, ump: t > S5.Tb + 0.4 ? () => P.umpireOut : null, after: tt => tt > S5.Tb + 0.2 ? celebrate(tt) : breathe(P.stand, tt) });
    impactBurst(ctx, t, S5.Tb, STUMP_G, GY - 80, 1.1);
    if (t > 15.31) label(ctx, t, 15.31, S5.cut, 430, GY + 70, 'AGE: 18', '#0b5a31', 34);
    if (t > 17.83) scoreboard(ctx, t, 17.83, S5.cut, 1440, 160, 'P. CUMMINS · DEBUT', [['WICKETS', '6', COL.yellow], ['RUNS', '79', '#fff']], { w: 460, rh: 60 });
    nameTag(ctx, t, 16.9, S5.cut, 430, GY - 440, 'PAT CUMMINS');
  } else {
    const b = t < S5.Tc2 - 0.35 ? stanceIdle(t) : t < 21.8 ? track(t, [[S5.Tc2 - 0.35, P.stance], [S5.Tc2 - 0.15, P.backlift, 'out'], [S5.Tc2, drive, 'in'], [S5.Tc2 + 0.4, follow, 'out']]) : batRaise(t);
    scene(ctx, t, { bowl: S5.bowl2, ball: s5Ball2, batter: b, batLook: 'cumminsBat', bowlerLook: 'steyn', keepLook: 'saKeeper', slipLook: 'saField', cheer: t > S5.Tc2 ? 0.9 : 0.4 });
    if (t > S5.Tc2 + 0.4) bigWord(ctx, t, S5.Tc2 + 0.4, 999, 900, 400, 'WINNING RUNS!', COL.red, 100);
    nameTag(ctx, t, S5.cut + 0.2, 999, GARY_X, GY - 440, 'PAT CUMMINS');
  }
  famousCard(ctx, t, 11.3, 15.0, 'JOHANNESBURG, 2011', 'Test debut v South Africa');
  hud(ctx, t, '#5', 'THE DEBUT', T.n5);
}
const G5 = { Tr: 22.6, Tc: 23.15, run1: 23.3, throwT: 24.1 }; G5.bowl = mkBowler(G5.Tr - 0.3, 290, 640);
function s5B(ctx, t) {
  fieldBase(ctx, t, 0.3);
  drawStumps(ctx, STUMP_B);
  drawPerson(ctx, UMP_X, GY, 1, breathe(P.umpire, t), 'umpire');
  // Gary bowls, chases the block, then throws it miles past the stumps
  let gx, gp;
  if (t < G5.Tr + 0.6) { const r = bowlerAt(t, G5.bowl); gx = r.x; gp = r.pose; }
  else if (t < G5.throwT - 0.2) { gx = lerp(430, 1150, Ease.inOut(prog(G5.Tr + 0.6, G5.throwT - 0.2, t))); gp = runNoBat(gx, 24); }
  else if (t < G5.throwT + 0.3) { gx = 1150; gp = track(t, [[G5.throwT - 0.2, mix(P.stand, { hF: { x: -60, y: -260 }, eF: 1, lean: -8, face: { mouth: 'flat', brow: 0.8, look: 0.8 } }, 1)], [G5.throwT, mix(P.stand, { hF: { x: 80, y: -320 }, eF: 1, lean: 20, face: { mouth: 'open', brow: 0.8, look: 0.8 } }, 1), 'out']]); }
  else { gx = 1150; gp = breathe(mix(P.handsOnHead, {}, 1), t); }
  drawPerson(ctx, gx, GY, 1, gp, 'garyField');
  drawStumps(ctx, STUMP_G);
  const out = t > G5.Tc + 0.2;
  let bx = GARY_X;
  if (t > G5.throwT + 0.1) bx = lerp(GARY_X, 600, Ease.inOut(prog(G5.throwT + 0.1, 25.4, t)));
  const bp = t < G5.Tc - 0.25 ? stanceIdle(t) : t < G5.throwT + 0.1 ? block : (t < 25.4 ? runPose(bx) : batRaise(t));
  drawPerson(ctx, bx, GY, -1, bp, 'saTestBat');
  drawPerson(ctx, 1776, GY, -1, keeperIdle(t), 'ausKeeper');
  if (t > G5.Tr && t < G5.throwT) drawBallPath(ctx, t, pathOf([[G5.Tr, REL.x, REL.y], [G5.Tr + 0.3, 1250, GY - 6], [G5.Tc, 1440, GY - 40], [G5.Tc + 0.5, 1200, GY - 6, 10], [G5.throwT, 1180, GY - 8]]), { trail: 6 });
  if (t > G5.throwT) drawBallPath(ctx, t, pathOf([[G5.throwT, 1190, GY - 330], [G5.throwT + 0.9, 2100, GY - 520, 0]]), { trail: 10 });
  if (t > G5.throwT + 0.3) label(ctx, t, G5.throwT + 0.3, 999, 1500, 330, 'MISSED BY 20 METRES', COL.red, 36);
  if (t > T.n5other) bigWord(ctx, t, T.n5other, 999, 800, 380, 'OVERTHROWS!', COL.red, 110);
  if (t > T.n5other + 0.5) label(ctx, t, T.n5other + 0.5, 999, 800, 480, 'OTHER TEAM WIN', '#1b2a4a', 44);
  turnBanner(ctx, t, T.n5gary);
  hud(ctx, t, '#5', 'THE DEBUT', T.n5);
}

// =============== #4 FIVE FOR 38 ===============
const S4 = { Tr: 34.0, Tb: 34.55 }; S4.bowl = mkBowler(S4.Tr - 0.3, 290, 640);
const s4Ball = pathOf([[S4.Tr, REL.x, REL.y], [S4.Tr + 0.3, 1200, GY - 6], [S4.Tb, STUMP_G - 6, GY - 80], [S4.Tb + 0.6, 1880, GY - 8, 40]], true);
function s4A(ctx, t) {
  const bat = t < S4.Tb ? stanceIdle(t) : mix(P.stance, { face: { mouth: 'o', eye: 'wide', brow: -0.8, look: -0.6 } }, 1);
  scene(ctx, t, { bowl: S4.bowl, ball: s4Ball, batter: bat, batLook: 'england', stumps: bowledStumps(t, S4.Tb), cheer: t > S4.Tb ? 0.9 : 0.4, ump: t > S4.Tb + 0.4 ? () => P.umpireOut : null, after: tt => tt > S4.Tb + 0.2 ? celebrate(tt) : breathe(P.stand, tt) });
  impactBurst(ctx, t, S4.Tb, STUMP_G, GY - 80, 1.1);
  famousCard(ctx, t, 28.0, 32.2, 'THE GABBA, 2021', 'Ashes Test v England');
  if (t > 32.46) label(ctx, t, 32.46, T.n4gary, 430, GY + 70, 'FIRST TEST AS CAPTAIN', '#0b5a31', 30);
  const w = Math.min(5, Math.floor(prog(34.4, 35.4, t) * 5 + (t > 34.4 ? 1 : 0)));
  if (t > 34.2) scoreboard(ctx, t, 34.2, T.n4gary + 0.1, 1440, 160, 'P. CUMMINS', [['WICKETS', String(w), w >= 5 ? COL.yellow : '#fff'], ['RUNS', t > 35.4 ? '38' : '-', '#fff']], { w: 420, rh: 60 });
  if (t > 36.4) bigWord(ctx, t, 36.4, T.n4gary + 0.2, 900, 480, 'ENGLAND 147 ALL OUT', COL.red, 76);
  nameTag(ctx, t, 34.9, 36.3, 430, GY - 440, 'CAPTAIN CUMMINS');
  hud(ctx, t, '#4', '5 FOR 38', T.n4);
}
const G4 = { flip: 42.4 };
function s4B(ctx, t) {
  fieldBase(ctx, t, 0.15);
  drawStumps(ctx, STUMP_B); drawStumps(ctx, STUMP_G);
  const flipped = t > G4.flip;
  const g = !flipped ? breathe(mix(P.stand, { hF: { x: 36, y: -190 }, eF: -1, face: { mouth: 'smile', eye: 'open', look: 0.8 } }, 1), t)
    : t < G4.flip + 0.25 ? mix(P.stand, { hF: { x: 40, y: -300 }, eF: 1, face: { mouth: 'smile', eye: 'open', look: 0.4, lookY: -0.8 } }, 1)
    : t < T.n4coin ? mix(P.stand, { lean: -10, head: 14, face: { mouth: 'o', eye: 'open', look: 0.2, lookY: -1 } }, 1) : search(t);
  drawPerson(ctx, 800, GY, 1, g, 'garyCap');
  const op = t > T.n4coin ? breathe(mix(P.stand, { hF: { x: 60, y: -230 }, hB: { x: -40, y: -230 }, eF: 1, eB: 1, face: { mouth: 'flat', eye: 'half', brow: -0.4, look: -0.8 } }, 1), t) : breathe(mix(P.stand, { face: { mouth: 'smile', look: 0.8 } }, 1), t);
  drawPerson(ctx, 1120, GY, -1, op, 'anderson');
  if (!flipped) coin(ctx, personPoint(800, GY, 1, 1, g, 'hF').x, GY - 200, 0);
  else { const u = t - G4.flip; const y = GY - 300 - 1500 * u; if (y > -60) coin(ctx, 840 + 40 * u, y, t); }
  if (t > 41.0 && t < G4.flip + 0.4) pill(ctx, t, 41.0, G4.flip + 0.4, 960, 300, 'THE TOSS');
  if (t > T.n4coin) bigWord(ctx, t, T.n4coin, 999, 960, 360, 'COIN: LOST', COL.red, 110);
  if (t > T.n4coin + 0.6) label(ctx, t, T.n4coin + 0.6, 999, 960, 460, 'LAST SEEN: GOING UP', '#1b2a4a', 40);
  turnBanner(ctx, t, T.n4gary);
  hud(ctx, t, '#4', '5 FOR 38', T.n4);
}

// =============== #3 44 NOT OUT ===============
const S3 = { Tr: 54.05, Tc: 54.6 }; S3.bowl = mkBowler(S3.Tr - 0.3, 290, 640);
const s3Ball = pathOf([[S3.Tr, REL.x, REL.y], [S3.Tr + 0.3, 1250, GY - 6], [S3.Tc, 1450, GY - 60], [S3.Tc + 1.6, -120, GY - 6, 4]]);
function s3A(ctx, t) {
  const won = t > 55.2;
  const bat = t < S3.Tc - 0.35 ? stanceIdle(t) : !won ? track(t, [[S3.Tc - 0.35, P.stance], [S3.Tc - 0.15, P.backlift, 'out'], [S3.Tc, drive, 'in'], [S3.Tc + 0.4, follow, 'out']]) : batRaise(t);
  const ns = won ? batRaise(t + 0.5) : stillNS(t);
  scene(ctx, t, { bowl: S3.bowl, ball: s3Ball, batter: bat, batLook: 'cumminsBat', bowlerLook: 'anderson', keepLook: 'engKeeper', slipLook: 'engSlip', ns, nsLook: 'lyonBat', nsX: 680, afterX: 380, cheer: won ? 1 : 0.4, after: tt => tt > S3.Tc + 0.3 ? breathe(mix(P.handsOnHead, {}, 1), tt) : breathe(P.stand, tt) });
  famousCard(ctx, t, 47.0, 51.0, 'EDGBASTON, 2023', 'Ashes Test v England');
  if (t > 51.34) label(ctx, t, 51.34, 55.1, 960, 320, 'TARGET: 281', '#1b2a4a', 44);
  if (t > 52.2) { label(ctx, t, 52.2, T.n3gary, 680, GY + 70, 'NATHAN LYON', '#0b5a31', 30); }
  if (won) bigWord(ctx, t, 55.2, T.n3gary + 0.2, 1000, 320, 'WON BY 2 WICKETS', COL.red, 90);
  if (t > 55.71) label(ctx, t, 55.71, T.n3gary, 1000, 420, 'CUMMINS 44 NOT OUT', '#0b5a31', 44);
  if (won) confetti(ctx, t, 55.2);
  nameTag(ctx, t, 52.0, T.n3gary, GARY_X, GY - 440, 'PAT CUMMINS');
  hud(ctx, t, '#3', '44 NOT OUT', T.n3);
}
const G3 = { s: 60.0, e: 62.4, per: 0.2 };
function s3B(ctx, t) {
  const inM = t > G3.s && t < G3.e;
  let b = stanceIdle(t), ball = null;
  if (inM) {
    const i = Math.floor((t - G3.s) / G3.per), t0 = G3.s + i * G3.per, u = (t - t0) / G3.per;
    b = track(u, [[0, P.stance], [0.45, P.stance], [0.6, block, 'out'], [1, P.stance]]);
    ball = pathOf([[t0, 300, GY - 300], [t0 + 0.6 * G3.per, 1440, GY - 40], [t0 + G3.per, 1360, GY - 6, 10]]);
  } else if (t > G3.e) b = mix(block, { face: { mouth: 'flat', eye: 'half', brow: -0.4, look: 0.6 } }, 1);
  scene(ctx, t, { batter: b, ns: t > G3.e + 0.3 ? breathe(mix(P.handsOnHead, {}, 1), t) : stillNS(t), nsLook: 'garyMateBat', keepLook: 'engKeeper', slipLook: 'engSlip', cheer: 0.05 });
  if (ball) drawBallPath(ctx, t, ball, { trail: 4 });
  const n = Math.min(44, Math.round(44 * prog(G3.s, G3.e, t)));
  if (t > 59.3) scoreboard(ctx, t, 59.3, 999, 1440, 160, 'GARY TO WIN', [['NEED', '1', COL.red], ['BLOCKS', String(n), n >= 44 ? COL.yellow : '#fff']], { w: 420, rh: 60 });
  if (inM) pill(ctx, t, G3.s, G3.e, 960, 640, '⏩  FAST FORWARD');
  if (t > T.n3times) bigWord(ctx, t, T.n3times, 999, 860, 380, '44 BLOCKS', COL.red, 110);
  if (t > G3.e) label(ctx, t, G3.e, 999, 860, 480, 'STILL NEED 1', '#1b2a4a', 44);
  turnBanner(ctx, t, T.n3gary);
  hud(ctx, t, '#3', '44 NOT OUT', T.n3);
}

// =============== #2 12 OFF 68 ===============
const M2a = { s: 69.4, e: 71.6, per: 0.55 }, M2b = { s: 72.3, e: 74.5, per: 0.37 }, SW2 = 71.95;
function s2A(ctx, t) {
  const swapped = t > SW2;
  let sb = stanceIdle(t), ball = null;
  const M = swapped ? M2b : M2a;
  const inM = t > M.s && t < M.e;
  if (inM) {
    const i = Math.floor((t - M.s) / M.per), t0 = M.s + i * M.per, u = (t - t0) / M.per;
    if (!swapped) {
      sb = track(u, [[0, P.stance], [0.35, P.backlift, 'out'], [0.5, drive, 'in'], [0.75, loft, 'out'], [1, P.stance]]);
      ball = pathOf([[t0, 300, GY - 300], [t0 + 0.5 * M.per, 1440, GY - 60], [t0 + 1.5 * M.per, -100, GY - 700, 0]]);
    } else {
      sb = track(u, [[0, P.stance], [0.45, P.stance], [0.6, block, 'out'], [1, P.stance]]);
      ball = pathOf([[t0, 300, GY - 300], [t0 + 0.6 * M.per, 1440, GY - 40], [t0 + M.per, 1360, GY - 6, 10]]);
    }
  } else if (t > 74.7) sb = batRaise(t);
  const ns = t > 74.7 ? batRaise(t + 0.4) : stillNS(t);
  scene(ctx, t, { batter: sb, batLook: swapped ? 'cumminsOdiBat' : 'maxwell', ns, nsLook: swapped ? 'maxwell' : 'cumminsOdiBat', keepLook: 'afgKeeper', slipLook: 'afgSlip', cheer: !swapped && inM ? 1 : 0.5, ump: !swapped && inM ? () => P.umpireSix : null });
  if (ball) drawBallPath(ctx, t, ball, { trail: 6 });
  if (inM) pill(ctx, t, M.s, M.e, 960, 640, '⏩  FAST FORWARD');
  famousCard(ctx, t, 65.0, 69.0, 'MUMBAI, 2023', 'World Cup v Afghanistan');
  if (!swapped && t > 69.36) scoreboard(ctx, t, 69.36, SW2, 1440, 140, 'G. MAXWELL', [['RUNS', String(Math.min(201, Math.round(201 * prog(69.4, 71.5, t)))) + (t > 71.5 ? '*' : ''), t > 71.5 ? COL.yellow : '#fff']], { w: 400, rh: 80 });
  if (swapped) { const bb = Math.min(68, Math.round(68 * prog(M2b.s, M2b.e, t))); scoreboard(ctx, t, SW2 + 0.1, T.n2gary + 0.1, 1440, 130, 'P. CUMMINS', [['RUNS', String(Math.round(12 * bb / 68)), '#fff'], ['BALLS', String(bb), bb >= 68 ? COL.yellow : '#fff']], { w: 400, rh: 60 }); }
  if (t > 74.65) bigWord(ctx, t, 75.37, T.n2gary + 0.2, 880, 420, 'STAND: 202', COL.red, 110);
  nameTag(ctx, t, SW2 + 0.1, 74.6, GARY_X, GY - 440, 'PAT CUMMINS');
  nameTag(ctx, t, 69.5, SW2, GARY_X, GY - 440, 'G. MAXWELL', '#cfd6e4');
  hud(ctx, t, '#2', '12 OFF 68', T.n2);
}
const G2 = { s: 78.9, per: 0.33, n: 11, hit: [2, 5, 8] };
function s2B(ctx, t) {
  fieldBase(ctx, t, 0.0);
  const MX = 420;
  const i = Math.floor((t - G2.s) / G2.per), t0 = G2.s + i * G2.per, u = (t - t0) / G2.per;
  const active = t > G2.s && i < G2.n;
  machine(ctx, MX, t, active && u < 0.2);
  const lastOut = G2.s + (G2.n - 1) * G2.per + 0.25;
  const done = t > lastOut;
  drawStumps(ctx, STUMP_G, done ? bowledStumps(t, lastOut) : {});
  let g = stanceIdle(t);
  if (active) g = G2.hit.includes(i) && u > 0.3 ? mix(P.stance, { lean: -10, head: 16, face: { mouth: 'open', eye: 'closed', brow: -0.8 } }, 1) : track(u, [[0, P.stance], [0.3, P.backlift, 'out'], [0.45, drive, 'in'], [1, P.stance]]);
  if (done) g = mix(P.stance, { lean: -6, face: { mouth: 'o', eye: 'wide', brow: -0.8, look: -0.6 } }, 1);
  drawPerson(ctx, GARY_X, GY, -1, g, 'gary');
  if (active) drawBallPath(ctx, t, pathOf([[t0, MX + 60, GY - 190], [t0 + 0.3 * G2.per, 1300, GY - 6], [t0 + 0.6 * G2.per, G2.hit.includes(i) ? GARY_X - 10 : STUMP_G + 40, G2.hit.includes(i) ? GY - 300 : GY - 70], [t0 + G2.per, 1900, GY - 20]]), { trail: 6 });
  if (active && G2.hit.includes(i)) impactBurst(ctx, t, t0 + 0.6 * G2.per, GARY_X - 10, GY - 300, 0.7);
  if (done) impactBurst(ctx, t, lastOut, STUMP_G, GY - 80, 1.1);
  const n = Math.min(68, Math.round(68 * prog(G2.s, lastOut, t)));
  if (t > 79.2) scoreboard(ctx, t, 79.2, 999, 1440, 160, 'GARY v MACHINE', [['BALLS', String(n), '#fff'], ['RUNS', '0', COL.red]], { w: 440, rh: 60 });
  if (t > T.n2machine) label(ctx, t, T.n2machine, 999, MX, GY + 70, 'BOWLING MACHINE', '#1b2a4a', 34);
  if (t > T.n2wins) bigWord(ctx, t, T.n2wins, 999, 900, 400, 'MACHINE WINS', COL.red, 110);
  if (t > lastOut) dizzy(ctx, t, GARY_X, GY - 360);
  turnBanner(ctx, t, T.n2gary);
  hud(ctx, t, '#2', '12 OFF 68', T.n2);
}

// =============== #1 THE SILENCE ===============
const S1 = { Tr: 91.1, Tb: 91.68 }; S1.bowl = mkBowler(S1.Tr - 0.3, 290, 640);
const s1Ball = pathOf([[S1.Tr, REL.x, REL.y], [S1.Tr + 0.3, 1200, GY - 6], [S1.Tb - 0.12, 1460, GY - 60], [S1.Tb, STUMP_G - 6, GY - 70], [S1.Tb + 0.6, 1880, GY - 8, 40]], true);
function s1A(ctx, t) {
  const out = t > S1.Tb, won = t > 94.63;
  const bat = t < S1.Tb - 0.3 ? stanceIdle(t) : t < S1.Tb ? track(t, [[S1.Tb - 0.3, P.stance], [S1.Tb - 0.08, block, 'out']]) : mix(block, { face: { mouth: 'o', eye: 'wide', brow: -0.8, look: -0.6 } }, 1);
  const cheer = out ? (won ? 0.8 : 0) : 1;
  scene(ctx, t, { bowl: S1.bowl, ball: s1Ball, batter: bat, batLook: 'kohli', bowlerLook: 'cumminsOdi', keepLook: 'ausOdiKeeper', slipLook: 'maxwellCap', stumps: bowledStumps(t, S1.Tb), cheer, ump: t > S1.Tb + 0.4 && !won ? () => P.umpireOut : null, after: tt => tt > S1.Tb + 0.2 ? celebrate(tt) : breathe(P.stand, tt) });
  impactBurst(ctx, t, S1.Tb, STUMP_G, GY - 80, 1.1);
  famousCard(ctx, t, 85.4, 89.1, 'AHMEDABAD, 2023', 'World Cup final v India');
  if (t > 89.29 && t < S1.Tb) label(ctx, t, 89.29, S1.Tb, 960, 330, 'PLAN: SILENCE THE CROWD', '#0b5a31', 44);
  if (out && !won) { label(ctx, t, S1.Tb + 0.2, 94.6, 960, 330, 'KOHLI b CUMMINS 54', '#1b2a4a', 44); }
  if (t > 93.26 && !won) bigWord(ctx, t, 93.26, 94.6, 960, 440, 'SHHHHH...', '#5b6170', 110);
  if (won) { bigWord(ctx, t, 94.9, 999, 960, 400, 'WORLD CHAMPIONS', COL.red, 100); confetti(ctx, t, 94.63); }
  nameTag(ctx, t, 92.0, 94.6, 430, GY - 440, 'PAT CUMMINS');
  hud(ctx, t, '#1', 'THE SILENCE', T.n1);
}
function s1B(ctx, t) {
  const silent = t > T.n1walk;
  fieldBase(ctx, t, silent ? 0 : 1);
  drawStumps(ctx, STUMP_B); drawStumps(ctx, STUMP_G);
  drawPerson(ctx, UMP_X, GY, 1, breathe(P.umpire, t), 'umpire');
  const x = lerp(-140, 900, Ease.out(prog(98.0, 101.6, t)));
  const walking = t > 98.0 && t < 101.6;
  const g = walking ? withBat(cyclePose(x + 120, { A: 26, lift: 16, lean: 3, hipY: -158, arm: 14 }), 70) : breathe(mix(P.stand, { bat: { a: 20 }, grip: { x: 30, y: -150 }, face: { mouth: t > 101.6 ? 'o' : 'smile', eye: 'open', brow: t > 101.6 ? -0.6 : 0.2, look: 0.8 } }, 1), t);
  if (t > 98.0) drawPerson(ctx, x, GY, 1, g, 'gary', 1, { groundY: GY });
  drawPerson(ctx, 1776, GY, -1, keeperIdle(t), 'ausOdiKeeper');
  if (silent) {
    const tx = lerp(2050, 1200, prog(T.n1walk + 0.3, 102.4, t)), ty = GY - 30 - Math.abs(Math.sin(t * 5)) * 30;
    ctx.save(); ctx.translate(tx, ty); ctx.rotate(-t * 4); ctx.strokeStyle = '#a07a3a'; ctx.lineWidth = 4;
    for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.arc(0, 0, 18 + k * 4, k, k + 3.5); ctx.stroke(); } ctx.restore();
    bigWord(ctx, t, T.n1walk + 0.3, 999, 1100, 380, 'CROWD: SILENT', COL.red, 100);
    label(ctx, t, T.n1walk + 0.8, 999, 1100, 480, 'HE HAS NOT FACED A BALL', '#1b2a4a', 40);
  }
  turnBanner(ctx, t, T.n1gary);
  hud(ctx, t, '#1', 'THE SILENCE', T.n1);
}

// =============== OUTRO ===============
function sOutro(ctx, t) {
  drawBackdrop(ctx, t, { cheer: 0.3 });
  const cp = breathe(mix(P.stand, { hF: { x: 95, y: -250 }, eF: 1, face: { mouth: 'grin', eye: 'happy' } }, 1), t, 1.5);
  drawPerson(ctx, 560, GY, 1, cp, 'cumminsOdi');
  const hp = personPoint(560, GY, 1, 1, cp, 'hF'); trophy(ctx, hp.x, hp.y - 4, 1);
  sparkles(ctx, t, 560, GY - 260);
  nameTag(ctx, t, T.outro + 0.2, 999, 560, GY - 480, 'BOWLER · CAPTAIN · FINISHER');
  const gx = 1360;
  drawPerson(ctx, gx, GY, -1, search(t), 'garyCap');
  if (t > T.gary2 + 0.5) nameTag(ctx, t, T.gary2 + 0.5, 999, gx, GY - 460, 'COIN: STILL MISSING', '#cfd6e4');
  drawCounter(ctx, t, 1 - prog(T.outro, T.outro + 0.4, t));
}

const OUT_TIMES = [T.n5other, T.n4coin, G3.e, T.n2wins, T.n1walk + 0.3];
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
