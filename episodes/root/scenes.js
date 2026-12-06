// Episode: Joe Root's greatest moments (as attempted by Gary).
'use strict';
const COUNTER_LABEL = 'TIMES GARY FAILED';
const DURATION = NARRATION_END;
const REL = { x: 359, y: GY - 372 };

const stanceIdle = t => breathe(P.stance, t, 1.2);
const keeperIdle = t => breathe(P.keeper, t, 1.2);
const slipIdle = t => breathe(mix(P.keeper, { hip: { x: 0, y: -122 }, lean: 30, head: -20, hF: { x: 50, y: -150 }, hB: { x: 44, y: -146 } }, 1), t, 1.2, 1);
const celebrate = t => breathe(mix(P.celebrate, { face: { mouth: 'grin', eye: 'happy' } }, 1), t, 2);
const batRaise = t => { const p = breathe(mix(P.celebrate, { bat: { a: 176 }, grip: { x: 18, y: -350 } }, 1), t, 2); return p; };
const drive = { hip: { x: 18, y: -138 }, lean: 22, head: -20, fF: { x: 62, y: -8 }, fB: { x: -28, y: -8 }, bat: { a: 10 }, grip: { x: 48, y: -158 }, face: { mouth: 'flat', eye: 'open', brow: 0.7, look: 0.6, lookY: 0.4 } };
const follow = { hip: { x: 22, y: -140 }, lean: 16, head: -12, fF: { x: 66, y: -8 }, fB: { x: -30, y: -12 }, bat: { a: 168 }, grip: { x: 40, y: -300 }, eF: 1, eB: 1, face: { mouth: 'smile', eye: 'open', brow: 0.2, look: 0.8 } };
const block = mix(P.block, { face: { mouth: 'flat', brow: 0.8, look: 0.6 } }, 1);
const scoopLoad = kneel({ lean: 4, head: -4, bat: { a: 150 }, grip: { x: 40, y: -180 }, face: { mouth: 'flat', eye: 'open', brow: 0.8, look: 0.8 } });
const scoopHit = kneel({ lean: -12, head: 14, bat: { a: 200 }, grip: { x: 26, y: -230 }, face: { mouth: 'open', eye: 'open', brow: 0.6, look: -0.6, lookY: -0.8 } });
const bowledStumps = (t, Tb) => ({ s: [flyingPart(t, Tb, { x: 160, y: -620 }, 420, 80), flyingPart(t, Tb, { x: 300, y: -860 }, -700, -95), flyingPart(t, Tb, { x: 420, y: -560 }, 900, 92)], b: [flyingPart(t, Tb, { x: 200, y: -1000 }, 1500, 20), flyingPart(t, Tb, { x: 450, y: -900 }, -1300, -30)] });
const bowledStumpsB = (t, Tb) => ({ s: [flyingPart(t, Tb, { x: -160, y: -620 }, -420, -80), flyingPart(t, Tb, { x: -300, y: -860 }, 700, 95), flyingPart(t, Tb, { x: -420, y: -560 }, -900, -92)], b: [flyingPart(t, Tb, { x: -200, y: -1000 }, -1500, -20), flyingPart(t, Tb, { x: -450, y: -900 }, 1300, 30)] });
const sad = t => breathe(mix(P.stand, { lean: 14, head: -16, face: { mouth: 'frown', eye: 'half', brow: -0.7, look: 0.4, lookY: 0.6 } }, 1), t, 1);

// o: {bowl, after, afterX, bowlerLook, batter, batLook, batDraw, keepLook, slipLook, keeper, slip, ball, stumps, stumpsB, cheer, ump, extra}
function scene(ctx, t, o) {
  fieldBase(ctx, t, o.cheer ?? 0.1);
  drawStumps(ctx, STUMP_B, o.stumpsB || {});
  drawPerson(ctx, UMP_X, GY, 1, o.ump ? o.ump(t) : breathe(P.umpire, t), 'umpire');
  if (o.bowl) {
    let bx = -400, bp = null;
    if (t < o.bowl.tStride + 0.95) { const r = bowlerAt(t, o.bowl); bx = r.x; bp = r.pose; }
    else { bx = o.afterX ?? 430; bp = o.after ? o.after(t) : breathe(mix(P.stand, { face: { mouth: 'flat', look: 0.8 } }, 1), t); }
    if (bx > -200) drawPerson(ctx, bx, GY, 1, bp, o.bowlerLook || 'boland');
  }
  if (o.extra) o.extra(ctx, t);
  drawStumps(ctx, STUMP_G, o.stumps || {});
  if (o.batDraw) o.batDraw(ctx, t); else drawPerson(ctx, GARY_X, GY, -1, o.batter || stanceIdle(t), o.batLook || 'root');
  drawPerson(ctx, 1776, GY, -1, o.keeper || keeperIdle(t), o.keepLook || 'ausKeeper');
  drawPerson(ctx, 1872, GY, -1, o.slip || slipIdle(t), o.slipLook || 'warne');
  if (o.ball) drawBallPath(ctx, t, o.ball, { trail: 10 });
}
function board(ctx, x, y, w, h, title) {
  ctx.fillStyle = 'rgba(0,0,0,0.2)'; rrect(ctx, x + 10, y + 12, w, h, 18); ctx.fill();
  ctx.fillStyle = '#16233f'; rrect(ctx, x, y, w, h, 18); ctx.fill(); ctx.strokeStyle = COL.ink; ctx.lineWidth = 5; ctx.stroke();
  ctx.fillStyle = COL.yellow; ctx.font = font(900, 34, F_TITLE); ctx.textAlign = 'center'; ctx.fillText(title, x + w / 2, y + 50);
}
function sparkles(ctx, t, x, y) {
  for (let i = 0; i < 5; i++) { const a = t * 1.5 + i * 1.26; ctx.fillStyle = '#fff6b0'; ctx.beginPath(); ctx.arc(x + Math.cos(a) * 120, y + Math.sin(a) * 120, 5, 0, 7); ctx.fill(); }
}
function confetti(ctx, t, t0) {
  for (let i = 0; i < 60; i++) { const r = rng(i + 31); const y = ((t - t0) * (90 + r() * 140) + r() * 1100) % 1150 - 60; ctx.fillStyle = ['#1b2a4a', '#c8102e', '#fff', '#f6c500'][i % 4]; ctx.save(); ctx.translate(r() * W, y); ctx.rotate(t * 3 + i); ctx.fillRect(-7, -3, 14, 6); ctx.restore(); }
}

// =============== TITLE ===============
function sTitle(ctx, t) {
  drawBackdrop(ctx, t, { cheer: 0.4 });
  const k = prog(0.2, 1.0, t);
  ctx.save(); ctx.translate(960, 210); ctx.scale(lerp(0.3, 1, Ease.back(k)), lerp(0.3, 1, Ease.back(k)));
  ctx.textAlign = 'center';
  ctx.font = font(900, 180, F_TITLE); ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillText('JOE ROOT', 8, 48);
  textOutlined(ctx, 'JOE ROOT', 0, 40, COL.red, '#fff', 18);
  const kk = Ease.back(prog(T.runs, T.runs + 0.4, t));
  if (kk > 0) { ctx.save(); ctx.translate(0, 112); ctx.scale(kk, kk); ctx.font = font(900, 58, F_TITLE); textOutlined(ctx, "ENGLAND'S GREATEST RUN-SCORER", 0, 24, '#1b2a4a', '#fff', 12); ctx.restore(); }
  ctx.restore();
  const sk = prog(T.today, T.today + 0.9, t);
  if (sk > 0) {
    ctx.save(); ctx.font = font(400, 50, F_HAND); ctx.textAlign = 'center';
    const tw = ctx.measureText('greatest moments, as attempted by Gary').width;
    ctx.beginPath(); ctx.rect(960 - tw / 2 - 10, 375, (tw + 20) * sk, 80); ctx.clip();
    textOutlined(ctx, 'greatest moments, as attempted by Gary', 960, 425, '#2b4a8a', '#fff', 8);
    ctx.restore();
  }
  drawPerson(ctx, 1600, GY, -1, breathe(follow, t, 0.8), 'root');
  sparkles(ctx, t, 1600, GY - 260);
  nameTag(ctx, t, T.title + 0.4, T.n5, 1600, GY - 460, 'JOE ROOT');
  if (t > T.today - 0.3) {
    const walkEnd = T.today + 1.4;
    const x = lerp(-120, 560, Ease.out(prog(T.today - 0.3, walkEnd, t)));
    let g;
    if (t < walkEnd) g = withBat(cyclePose(x + 120, { A: 26, lift: 16, lean: 3, hipY: -158, arm: 14 }), 70);
    else if (t < T.bad) g = breathe(mix(P.stand, { bat: { a: 20 }, grip: { x: 30, y: -150 }, face: { mouth: 'smile', eye: 'open', look: 0.8 } }, 1), t, 1.5);
    else g = breathe(mix(P.stand, { bat: { a: 20 }, grip: { x: 30, y: -150 }, lean: 8, face: { mouth: 'o', eye: 'wide', brow: -0.6, look: 0.6 } }, 1), t, 1.5);
    drawPerson(ctx, x, GY, 1, g, 'gary', 1, { groundY: GY });
    if (t > T.bad) label(ctx, t, T.bad, 999, x, GY + 70, 'CAREER RUNS: 0', COL.red, 34);
  }
}

// =============== #5 THE REVERSE SCOOP ===============
const S5 = { Tr: 16.2, Tc: 16.75 }; S5.bowl = mkBowler(S5.Tr - 0.3, 290, 640);
const s5Ball = pathOf([[S5.Tr, REL.x, REL.y], [S5.Tr + 0.32, 1250, GY - 6], [S5.Tc, GARY_X - 50, GY - 190], [S5.Tc + 1.2, 2050, GY - 640, 0]]);
function s5A(ctx, t) {
  const b = t < S5.Tc - 0.45 ? stanceIdle(t) : track(t, [[S5.Tc - 0.45, P.stance], [S5.Tc - 0.12, scoopLoad, 'out'], [S5.Tc + 0.15, scoopHit, 'out'], [S5.Tc + 1.6, scoopHit], [S5.Tc + 2.2, batRaise(t), 'inOut']]);
  const kp = t > S5.Tc + 0.2 ? mix(P.stand, { hip: { x: 0, y: -160 }, lean: -14, head: 20, hF: { x: 30, y: -380 }, hB: { x: 10, y: -370 }, eF: 1, eB: 1, face: { mouth: 'o', eye: 'wide', look: -0.4, lookY: -1 } }, 1) : keeperIdle(t);
  scene(ctx, t, { bowl: S5.bowl, ball: s5Ball, batter: b, keeper: kp, cheer: t > S5.Tc ? 0.9 : 0.3, ump: t > S5.Tc + 1.0 ? () => P.umpireSix : null, after: tt => breathe(mix(P.stand, { face: { mouth: 'o', look: 0.8, lookY: -0.6 } }, 1), tt) });
  famousCard(ctx, t, 10.4, 12.1, 'THE REVERSE SCOOP', 'Ashes Test, Edgbaston 2023');
  if (t > 14.82) label(ctx, t, 14.82, T.n5gary, 960, 330, 'FIRST OVER AFTER TEA', '#1b2a4a', 40);
  if (t > 16.6) label(ctx, t, 16.6, T.n5gary, 430, GY + 70, 'SCOTT BOLAND', '#1d4a2b', 30);
  if (t > S5.Tc + 0.3) bigWord(ctx, t, S5.Tc + 0.3, T.n5gary + 0.2, 960, 450, 'SIX!', COL.red, 140);
  if (t > 19.32) label(ctx, t, 19.32, T.n5gary, 960, 560, 'FIRST SIX OF THE SERIES', '#1b2a4a', 44);
  nameTag(ctx, t, T.n5 + 0.3, 14.6, GARY_X, GY - 440, 'JOE ROOT');
  hud(ctx, t, '#5', 'THE REVERSE SCOOP', T.n5);
}
const G5 = { Tr: 23.9, Tb: 24.45, spin0: 23.95, spin1: 25.4 }; G5.bowl = mkBowler(G5.Tr - 0.3, 290, 640);
const g5Ball = pathOf([[G5.Tr, REL.x, REL.y], [G5.Tr + 0.3, 1200, GY - 6], [G5.Tb, STUMP_G - 6, GY - 80], [G5.Tb + 0.6, 1880, GY - 8, 40]], true);
function s5B(ctx, t) {
  const batDraw = (c, tt) => {
    let dir = -1, g;
    if (tt < G5.spin0) g = stanceIdle(tt);
    else if (tt < G5.spin1) { const i = Math.floor((tt - G5.spin0) / 0.09); dir = i % 2 ? 1 : -1; g = mix(scoopLoad, { face: { mouth: 'open', eye: 'wide', brow: -0.6, look: 0.6 } }, 1); }
    else { dir = 1; g = breathe(mix(P.stand, { lean: Math.sin(tt * 5) * 10, bat: { a: 30 }, grip: { x: 30, y: -150 }, face: { mouth: 'o', eye: 'closed', brow: -0.6, look: 0.4 } }, 1), tt); }
    drawPerson(c, GARY_X, GY, dir, g, 'gary');
    if (tt > G5.spin1) dizzy(c, tt, GARY_X, GY - 360);
  };
  scene(ctx, t, { bowl: G5.bowl, ball: g5Ball, batDraw, stumps: bowledStumps(t, G5.Tb), cheer: 0.1, ump: t > G5.Tb + 0.4 ? () => P.umpireOut : null, after: tt => tt > G5.Tb + 0.2 ? celebrate(tt) : breathe(P.stand, tt) });
  impactBurst(ctx, t, G5.Tb, STUMP_G, GY - 80, 1.1);
  if (t > T.n5turn) label(ctx, t, T.n5turn, 999, GARY_X - 260, 360, 'GARY: TURNED ✓', '#0b6b3a', 40);
  if (t > T.n5ball) { label(ctx, t, T.n5ball, 999, GARY_X - 260, 420, 'BALL: DID NOT', COL.red, 40); bigWord(ctx, t, T.n5ball + 0.3, 999, 860, 560, 'BOWLED!', COL.red, 120); }
  turnBanner(ctx, t, T.n5gary);
  hud(ctx, t, '#5', 'THE REVERSE SCOOP', T.n5);
}

// =============== #4 FIVE FOR EIGHT ===============
const S4 = { Tr: 33.7, Tb: 34.4 }; S4.bowl = mkBowler(S4.Tr - 0.3, 290, 380);
const s4Ball = pathOf([[S4.Tr, REL.x, REL.y], [S4.Tr + 0.45, 1300, GY - 6], [S4.Tb, STUMP_G - 6, GY - 80], [S4.Tb + 0.6, 1880, GY - 8, 40]], true);
function s4A(ctx, t) {
  const bat = t < S4.Tb - 0.25 ? stanceIdle(t) : t < S4.Tb + 0.1 ? track(t, [[S4.Tb - 0.25, P.stance], [S4.Tb, block, 'out']]) : mix(block, { face: { mouth: 'o', eye: 'wide', brow: -0.6, look: -0.6 } }, 1);
  scene(ctx, t, { bowl: S4.bowl, ball: s4Ball, batter: bat, batLook: 'indiaTest', bowlerLook: 'rootCap', keepLook: 'engKeeper', slipLook: 'engSlip', stumps: bowledStumps(t, S4.Tb), cheer: t > S4.Tb ? 0.8 : 0.3, ump: t > S4.Tb + 0.4 ? () => P.umpireOut : null, after: tt => tt > S4.Tb + 0.2 ? celebrate(tt) : breathe(P.stand, tt) });
  impactBurst(ctx, t, S4.Tb, STUMP_G, GY - 80, 1.1);
  famousCard(ctx, t, 29.2, 32.6, 'AHMEDABAD, 2021', 'Day-night Test v India');
  if (t > 33.05) label(ctx, t, 33.05, T.n4gary, 430, GY + 70, 'PART-TIME SPINNER', '#1b2a4a', 30);
  const w = Math.min(5, Math.floor(prog(34.79, 35.9, t) * 5 + (t > 34.79 ? 1 : 0)));
  const r = Math.min(8, Math.round(8 * prog(35.2, 36.4, t)));
  if (t > 34.6) scoreboard(ctx, t, 34.6, T.n4gary + 0.1, 1440, 160, 'J. ROOT · BOWLING', [['WICKETS', String(w), w >= 5 ? COL.yellow : '#fff'], ['RUNS', String(r), '#fff']], { w: 440, rh: 60 });
  if (t > 36.83) bigWord(ctx, t, 36.83, T.n4gary + 0.2, 880, 360, 'CHEAPEST EVER', COL.red, 100);
  if (t > 37.5) label(ctx, t, 37.5, T.n4gary, 880, 460, 'FIVE-FOR BY A SPINNER IN TESTS', '#1b2a4a', 40);
  nameTag(ctx, t, 34.7, T.n4gary, 430, GY - 440, 'JOE ROOT');
  hud(ctx, t, '#4', '5 FOR 8', T.n4);
}
const G4 = { s: 41.0, per: 0.47, n: 7 };
function s4B(ctx, t) {
  const inM = t > G4.s && t < G4.s + G4.n * G4.per;
  const i = Math.floor((t - G4.s) / G4.per), t0 = G4.s + i * G4.per, u = (t - t0) / G4.per;
  let gp, bp = stanceIdle(t), ball = null;
  if (inM) {
    gp = track(u, [[0, mix(P.stand, { hF: { x: 20, y: -170 }, face: { mouth: 'flat', brow: 0.6, look: 0.8 } }, 1)], [0.25, { hip: { x: 0, y: -158 }, lean: -14, head: 10, fF: { x: 62, y: -8 }, fB: { x: -40, y: -8 }, hF: { x: 58, y: -330 }, hB: { x: -84, y: -196 }, eF: 1, eB: -1, face: { mouth: 'flat', brow: 0.8, look: 0.8 } }, 'out'], [0.45, { hip: { x: 14, y: -150 }, lean: 22, head: -16, fF: { x: 62, y: -8 }, fB: { x: -30, y: -26 }, hF: { x: -40, y: -192 }, hB: { x: 34, y: -372 }, eF: -1, eB: 1, face: { mouth: 'open', brow: 0.9, look: 0.8 } }, 'in'], [1, mix(P.stand, { face: { mouth: 'o', eye: 'wide', look: 0.6, lookY: -0.8 } }, 1)]]);
    bp = track(u, [[0, P.stance], [0.45, P.stance], [0.6, P.backlift, 'out'], [0.72, drive, 'in'], [0.95, follow, 'out']]);
    ball = pathOf([[t0 + 0.12 * G4.per, 560, GY - 330], [t0 + 0.45 * G4.per, 1250, GY - 6], [t0 + 0.72 * G4.per, 1450, GY - 70], [t0 + 1.3 * G4.per, -100, GY - 620, 0]]);
  } else if (t >= G4.s + G4.n * G4.per) { gp = sad(t); bp = breathe(follow, t, 0.6); }
  else gp = breathe(mix(P.stand, { face: { mouth: 'smile', eye: 'open', look: 0.8 } }, 1), t);
  fieldBase(ctx, t, inM ? 0.7 : 0.2);
  drawStumps(ctx, STUMP_B);
  drawPerson(ctx, UMP_X, GY, 1, inM ? P_UMP_FOUR(t) : breathe(P.umpire, t), 'umpire');
  drawPerson(ctx, 520, GY, 1, gp, 'garyField');
  drawStumps(ctx, STUMP_G);
  drawPerson(ctx, GARY_X, GY, -1, bp, 'testBat');
  drawPerson(ctx, 1776, GY, -1, keeperIdle(t), 'greenKeeper');
  if (ball) drawBallPath(ctx, t, ball, { trail: 6 });
  if (inM) pill(ctx, t, G4.s, G4.s + G4.n * G4.per, 960, 640, '⏩  ONE OVER');
  const runs = Math.min(40, Math.round(40 * prog(G4.s + 0.3, G4.s + G4.n * G4.per, t)));
  if (t > 42.2) scoreboard(ctx, t, 42.2, 999, 1440, 160, 'GARY · BOWLING', [['OVERS', '1', '#fff'], ['RUNS', String(runs), runs >= 40 ? COL.red : '#fff'], ['WICKETS', '0', '#fff']], { w: 440, rh: 56 });
  if (t > T.n4forty) bigWord(ctx, t, T.n4forty, 999, 860, 380, '0 FOR 40', COL.red, 120);
  if (t > 45.31) label(ctx, t, 45.31, 999, 860, 490, 'IN ONE OVER', '#1b2a4a', 44);
  if (t > T.n4forty) sweat(ctx, t, 560, GY - 380);
  turnBanner(ctx, t, T.n4gary);
  hud(ctx, t, '#4', '5 FOR 8', T.n4);
}

// =============== #3 218 ===============
const M3 = { s: 53.6, e: 56.4, per: 0.47 };
function s3A(ctx, t) {
  const inM = t > M3.s && t < M3.e, done = t > 56.6;
  let b = stanceIdle(t), ball = null;
  if (inM) {
    const i = Math.floor((t - M3.s) / M3.per), t0 = M3.s + i * M3.per, u = (t - t0) / M3.per;
    b = i % 2 === 0 ? track(u, [[0, P.stance], [0.35, P.backlift, 'out'], [0.5, drive, 'in'], [0.8, follow, 'out'], [1, P.stance]]) : track(u, [[0, P.stance], [0.45, P.stance], [0.6, block, 'out'], [1, P.stance]]);
    ball = i % 2 === 0 ? pathOf([[t0, 300, GY - 300], [t0 + 0.5 * M3.per, 1440, GY - 50], [t0 + 1.4 * M3.per, -100, GY - 6, 4]]) : pathOf([[t0, 300, GY - 300], [t0 + 0.6 * M3.per, 1440, GY - 40], [t0 + M3.per, 1360, GY - 6, 10]]);
  } else if (done) b = batRaise(t);
  scene(ctx, t, { batter: b, keepLook: 'indiaTestKeeper', slipLook: 'indiaTestField', cheer: done ? 1 : 0.4 });
  if (ball) drawBallPath(ctx, t, ball, { trail: 6 });
  if (inM) pill(ctx, t, M3.s, M3.e, 960, 640, '⏩  FAST FORWARD');
  famousCard(ctx, t, 48.9, 52.9, 'CHENNAI, 2021', 'Test v India');
  if (t > 53.21) label(ctx, t, 53.21, T.n3gary, 700, 300, 'TEST No. 100', '#1b2a4a', 44);
  const runs = Math.min(218, Math.round(218 * Ease.inOut(prog(M3.s, 56.3, t))));
  if (t > 53.4) scoreboard(ctx, t, 53.4, T.n3gary + 0.1, 1440, 160, 'J. ROOT', [['RUNS', String(runs), runs >= 218 ? COL.yellow : '#fff']], { w: 400, rh: 80 });
  if (t > 56.6) bigWord(ctx, t, 56.6, T.n3gary + 0.2, 880, 420, 'DOUBLE HUNDRED!', COL.red, 100);
  if (t > 58.03) label(ctx, t, 58.03, T.n3gary, 880, 520, 'FIRST EVER IN A 100th TEST', '#1b2a4a', 44);
  nameTag(ctx, t, T.n3 + 0.3, 48.8, GARY_X, GY - 440, 'JOE ROOT');
  hud(ctx, t, '#3', '218', T.n3);
}
const G3 = { Tr: 61.4, Tb: 61.95 }; G3.bowl = mkBowler(G3.Tr - 0.3, 290, 640);
const g3Ball = pathOf([[G3.Tr, REL.x, REL.y], [G3.Tr + 0.3, 1200, GY - 6], [G3.Tb, STUMP_G - 6, GY - 80], [G3.Tb + 0.6, 1880, GY - 8, 40]], true);
function s3B(ctx, t) {
  const g = t < G3.Tb ? stanceIdle(t) : mix(P.stance, { face: { mouth: 'o', eye: 'wide', brow: -0.8, look: -0.6 } }, 1);
  scene(ctx, t, { bowl: G3.bowl, ball: g3Ball, batter: g, batLook: 'gary', bowlerLook: 'engOdi', keepLook: 'buttlerKeep', slipLook: 'engOdi2', stumps: bowledStumps(t, G3.Tb), cheer: 0.1, ump: t > G3.Tb + 0.4 ? () => P.umpireOut : null, after: tt => tt > G3.Tb + 0.2 ? celebrate(tt) : breathe(P.stand, tt) });
  impactBurst(ctx, t, G3.Tb, STUMP_G, GY - 80, 1.1);
  if (t > 60.31) label(ctx, t, 60.31, 999, 700, 300, 'MATCH No. 100', '#1b2a4a', 44);
  const ducks = t > 63.84 ? 100 : 99;
  if (t > 60.6) scoreboard(ctx, t, 60.6, 999, 1440, 160, 'GARY · CAREER', [['THIS INNINGS', t > G3.Tb ? '0' : '-', '#fff'], ['DUCKS', String(ducks), ducks >= 100 ? COL.red : '#fff']], { w: 460, rh: 60 });
  if (t > 63.84) bigWord(ctx, t, 63.84, 999, 860, 450, '100 DUCKS!', COL.red, 120);
  turnBanner(ctx, t, T.n3gary);
  hud(ctx, t, '#3', '218', T.n3);
}

// =============== #2 TWELVE THOUSAND ===============
const S2 = { Tr: 70.1, Tc: 70.65, cut: 72.0 }; S2.bowl = mkBowler(S2.Tr - 0.3, 290, 640);
const s2Ball = pathOf([[S2.Tr, REL.x, REL.y], [S2.Tr + 0.3, 1250, GY - 6], [S2.Tc, 1450, GY - 60], [S2.Tc + 1.6, -120, GY - 6, 4]]);
function s2A(ctx, t) {
  if (t < S2.cut) {
    const b = t < S2.Tc - 0.35 ? stanceIdle(t) : track(t, [[S2.Tc - 0.35, P.stance], [S2.Tc - 0.15, P.backlift, 'out'], [S2.Tc, drive, 'in'], [S2.Tc + 0.4, follow, 'out']]);
    scene(ctx, t, { bowl: S2.bowl, ball: s2Ball, batter: b, bowlerLook: 'pakTest', keepLook: 'pakTestKeeper', slipLook: 'pakTest', cheer: t > S2.Tc ? 0.8 : 0.3 });
    famousCard(ctx, t, 67.4, 69.9, 'MULTAN, 2024', 'Test v Pakistan');
  } else {
    drawBackdrop(ctx, t, { cheer: 0.6 });
    const BX = 860, BY = 190, BW = 880, RH = 90;
    board(ctx, BX, BY, BW, 330, 'MOST TEST RUNS FOR ENGLAND');
    const sw = Ease.inOut(prog(74.6, 75.6, t));
    const rootRuns = t < 74.6 ? Math.round(lerp(12400, 12472, prog(72.4, 74.5, t))) : null;
    const rows = [['A. COOK', '12,472', '#5b6a85', lerp(0, 1, sw)], ['J. ROOT', rootRuns ? rootRuns.toLocaleString('en-GB') : '', '#c8102e', lerp(1, 0, sw)]];
    rows.forEach(([nm, v, col, slot]) => {
      const y = BY + 90 + slot * (RH + 20);
      ctx.fillStyle = col; rrect(ctx, BX + 30, y, BW - 60, RH, 12); ctx.fill(); ctx.strokeStyle = COL.ink; ctx.lineWidth = 3; ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.font = font(900, 46, F_TITLE); ctx.textAlign = 'left'; ctx.fillText(`${slot < 0.5 ? 1 : 2}.  ${nm}`, BX + 60, y + 62);
      ctx.textAlign = 'right'; ctx.fillText(v, BX + BW - 60, y + 62);
    });
    if (t > 75.6) { const s = popScale(t, 75.6, 999, 0.3, 0.2); ctx.save(); ctx.translate(BX + BW - 340, BY + 135); ctx.scale(s, s); ctx.font = font(900, 70, F_TITLE); textOutlined(ctx, '👑', 0, 20, '#fff', COL.ink, 0); ctx.restore(); }
    drawPerson(ctx, 440, GY, 1, t > 75.0 ? batRaise(t) : breathe(mix(P.stand, { bat: { a: 20 }, grip: { x: 30, y: -150 }, face: { mouth: 'smile', look: 0.8 } }, 1), t), 'root');
    if (t > 76.23) label(ctx, t, 76.23, T.n2gary, BX + BW / 2, BY + 400, "ENGLAND'S LEADING TEST RUN-SCORER", '#1b2a4a', 40);
    if (t > 75.6) confetti(ctx, t, 75.6);
  }
  nameTag(ctx, t, T.n2 + 0.3, 67.3, GARY_X, GY - 440, 'JOE ROOT');
  hud(ctx, t, '#2', '12,000', T.n2);
}
const G2 = { Tr: 79.5, Tc: 80.05, smash: 80.75 }; G2.bowl = mkBowler(G2.Tr - 0.3, 290, 640);
const SB = { x: 560, y: 210, w: 440, h: 170 };
function s2B(ctx, t) {
  const b = t < G2.Tc - 0.35 ? stanceIdle(t) : t < G2.Tc + 0.6 ? track(t, [[G2.Tc - 0.35, P.stance], [G2.Tc - 0.15, P.backlift, 'out'], [G2.Tc, drive, 'in'], [G2.Tc + 0.4, follow, 'out']]) : mix(follow, { face: { mouth: 'o', eye: 'wide', brow: -0.6, look: 0.8, lookY: -0.8 } }, 1);
  const extra = c => {
    if (t < G2.smash) {
      c.fillStyle = '#14223f'; rrect(c, SB.x - SB.w / 2, SB.y, SB.w, SB.h, 14); c.fill(); c.strokeStyle = COL.ink; c.lineWidth = 6; c.stroke();
      c.fillStyle = '#5a6272'; c.fillRect(SB.x - 14, SB.y + SB.h, 28, GY - 300 - SB.y - SB.h);
      c.font = font(900, 40, F_TITLE); c.textAlign = 'center'; c.fillStyle = COL.yellow; c.fillText('GARY', SB.x, SB.y + 60); c.fillStyle = '#fff'; c.font = font(900, 70, F_TITLE); c.fillText('0', SB.x, SB.y + 140);
    } else {
      c.fillStyle = '#5a6272'; c.fillRect(SB.x - 14, SB.y + SB.h, 28, GY - 300 - SB.y - SB.h);
      for (let i = 0; i < 10; i++) {
        const r = rng(i + 7), dt = t - G2.smash;
        const px = SB.x + (r() - 0.5) * SB.w + (r() - 0.5) * 600 * dt, py = SB.y + r() * SB.h - 300 * dt + 900 * dt * dt;
        if (py > GY + 40) continue;
        c.save(); c.translate(px, py); c.rotate(dt * (r() * 10 - 5)); c.fillStyle = i % 3 ? '#14223f' : COL.yellow; c.strokeStyle = COL.ink; c.lineWidth = 3; c.fillRect(-35, -22, 70, 44); c.strokeRect(-35, -22, 70, 44); c.restore();
      }
    }
  };
  scene(ctx, t, { bowl: G2.bowl, batter: b, batLook: 'gary', bowlerLook: 'engOdi', keepLook: 'buttlerKeep', slipLook: 'engOdi2', extra, cheer: 0.1, after: tt => tt > G2.smash ? breathe(mix(P.handsOnHead, {}, 1), tt) : breathe(P.stand, tt) });
  if (t > G2.Tr && t < G2.smash + 0.05) drawBallPath(ctx, t, pathOf([[G2.Tr, REL.x, REL.y], [G2.Tr + 0.3, 1250, GY - 6], [G2.Tc, 1450, GY - 60], [G2.smash, SB.x + 60, SB.y + 90]]), { trail: 10 });
  impactBurst(ctx, t, G2.smash, SB.x, SB.y + 90, 1.6);
  if (t > T.n2board) bigWord(ctx, t, T.n2board, 999, 1100, 380, 'SCOREBOARD: BROKEN', COL.red, 90);
  if (t > T.n2board + 0.5) label(ctx, t, T.n2board + 0.5, 999, 1100, 480, 'GARY: STILL ON 0', '#1b2a4a', 44);
  turnBanner(ctx, t, T.n2gary);
  hud(ctx, t, '#2', '12,000', T.n2);
}

// =============== #1 SECOND ===============
function s1A(ctx, t) {
  drawBackdrop(ctx, t, { cheer: t > 91.53 ? 1 : 0.5 });
  const BX = 820, BY = 170, BW = 940, RH = 80;
  ctx.save(); ctx.globalAlpha = prog(87.9, 88.3, t); if (ctx.globalAlpha <= 0) { ctx.restore(); } else {
  board(ctx, BX, BY, BW, 520, 'MOST TEST RUNS · ALL TIME');
  // Root climbs from 5th to 2nd as he passes Dravid, Kallis and Ponting
  const passes = [90.12, 90.71, 91.53];
  let pos = 4; passes.forEach(p => { pos -= Ease.inOut(prog(p - 0.1, p + 0.4, t)); });
  const others = [['S. TENDULKAR', '15,921', 0], ['R. PONTING', '13,378', 1], ['J. KALLIS', '13,289', 2], ['R. DRAVID', '13,288', 3]];
  const rowY = s => BY + 80 + s * (RH + 12);
  others.forEach(([nm, v, i]) => {
    const s = i === 0 ? 0 : i + clamp(i + 1 - pos, 0, 1);
    const y = rowY(s);
    ctx.fillStyle = i === 0 ? '#c99a2e' : '#5b6a85'; rrect(ctx, BX + 30, y, BW - 60, RH, 12); ctx.fill(); ctx.strokeStyle = COL.ink; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.font = font(900, 40, F_TITLE); ctx.textAlign = 'left'; ctx.fillText(`${Math.round(s) + 1}.  ${nm}`, BX + 60, y + 54);
    ctx.textAlign = 'right'; ctx.fillText(v, BX + BW - 60, y + 54);
  });
  const ry = rowY(pos);
  ctx.fillStyle = '#c8102e'; rrect(ctx, BX + 30, ry, BW - 60, RH, 12); ctx.fill(); ctx.strokeStyle = COL.yellow; ctx.lineWidth = 5; ctx.stroke();
  ctx.fillStyle = '#fff'; ctx.font = font(900, 40, F_TITLE); ctx.textAlign = 'left'; ctx.fillText(`${Math.round(pos) + 1}.  J. ROOT`, BX + 60, ry + 54);
  if (t > 89.4 && t < 92.0) { ctx.textAlign = 'right'; ctx.fillText('▲', BX + BW - 60, ry + 54); }
  ctx.restore(); }
  drawPerson(ctx, 420, GY, 1, t > 91.6 ? batRaise(t) : breathe(mix(P.stand, { bat: { a: 20 }, grip: { x: 30, y: -150 }, face: { mouth: 'smile', look: 0.8 } }, 1), t), 'root');
  famousCard(ctx, t, 84.5, 87.9, 'OLD TRAFFORD, 2025', 'Test v India');
  if (t > 88.16) pill(ctx, t, 88.16, 92.0, BX + BW / 2, BY - 30, 'IN A SINGLE DAY');
  if (t > 92.13) label(ctx, t, 92.13, T.n1gary, BX + BW / 2, BY - 22, 'ONLY ONE NAME ABOVE HIM', '#1b2a4a', 36);
  if (t > 91.6) confetti(ctx, t, 91.6);
  nameTag(ctx, t, T.n1 + 0.3, 84.4, 420, GY - 440, 'JOE ROOT');
  hud(ctx, t, '#1', 'SECOND', T.n1);
}
function s1B(ctx, t) {
  drawBackdrop(ctx, t, { cheer: 0.05 });
  const BX = 860, BY = 190, BW = 820, RH = 84;
  const bs = popScale(t, 97.1, 999, 0.3, 0.2); if (bs <= 0) { turnBanner(ctx, t, T.n1gary); drawPerson(ctx, 480, GY, 1, breathe(mix(P.stand, { bat: { a: 20 }, grip: { x: 30, y: -150 }, face: { mouth: 'smile', look: 0.8 } }, 1), t, 1.5), 'gary'); hud(ctx, t, '#1', 'SECOND', T.n1); return; }
  board(ctx, BX, BY, BW, 420, "MOST DUCKS · GARY'S CLUB");
  const rows = [['GARY', '100', '#c8102e'], ['SMITH', '4', '#5b6a85'], ['NAIDOO', '2', '#5b6a85']];
  const k = prog(T.n1ducks, T.n1ducks + 0.6, t);
  rows.forEach(([nm, v, col], i) => {
    if (i === 0 && t < T.n1top) return;
    const y = BY + 90 + i * (RH + 14);
    const s = i === 0 ? popScale(t, T.n1top, 999, 0.3, 0.2) : Math.min(1, k * 2);
    if (s <= 0) return;
    ctx.save(); ctx.translate(BX + BW / 2, y + RH / 2); ctx.scale(s, s);
    ctx.fillStyle = col; rrect(ctx, -BW / 2 + 30, -RH / 2, BW - 60, RH, 12); ctx.fill(); ctx.strokeStyle = i === 0 ? COL.yellow : COL.ink; ctx.lineWidth = i === 0 ? 5 : 3; ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.font = font(900, 44, F_TITLE); ctx.textAlign = 'left'; ctx.fillText(`${i + 1}.  ${nm}`, -BW / 2 + 60, 16);
    ctx.textAlign = 'right'; ctx.fillText(v, BW / 2 - 60, 16); ctx.restore();
  });
  const proud = t > T.n1top;
  const g = proud ? breathe(mix(P.celebrate, { bat: { a: 176 }, grip: { x: 18, y: -350 }, face: { mouth: 'grin', eye: 'happy' } }, 1), t, 2) : breathe(mix(P.stand, { bat: { a: 20 }, grip: { x: 30, y: -150 }, face: { mouth: 'smile', look: 0.8 } }, 1), t, 1.5);
  drawPerson(ctx, 480, GY, 1, g, 'gary');
  if (proud) bigWord(ctx, t, T.n1top + 0.2, 999, BX + BW / 2, BY + 500, 'No. 1!', COL.red, 110);
  turnBanner(ctx, t, T.n1gary);
  hud(ctx, t, '#1', 'SECOND', T.n1);
}

// =============== OUTRO ===============
function sOutro(ctx, t) {
  drawBackdrop(ctx, t, { cheer: 0.3 });
  drawPerson(ctx, 560, GY, 1, breathe(follow, t, 0.8), 'root');
  sparkles(ctx, t, 560, GY - 260);
  nameTag(ctx, t, T.outro + 0.2, 999, 560, GY - 460, 'STILL SCORING');
  const gx = 1360;
  drawPerson(ctx, gx, GY, -1, breathe(mix(P.stand, { bat: { a: 20 }, grip: { x: 30, y: -150 }, face: { mouth: 'smile', eye: 'open', brow: 0.4, look: 0.6 } }, 1), t, 1.2), 'gary');
  if (t > T.gary2 + 0.5) scoreboard(ctx, t, T.gary2 + 0.5, 999, gx, 200, 'GARY', [['RUNS', '0', COL.red]], { w: 300, rh: 80 });
  if (t > T.gary2 + 0.5) nameTag(ctx, t, T.gary2 + 0.5, 999, gx, GY - 460, 'STILL ON 0', '#cfd6e4');
  drawCounter(ctx, t, 1 - prog(T.outro, T.outro + 0.4, t));
}

const OUT_TIMES = [G5.Tb, T.n4forty, G3.Tb, G2.smash, T.n1ducks];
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
