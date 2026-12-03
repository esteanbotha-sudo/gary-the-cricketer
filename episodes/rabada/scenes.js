// Episode: Kagiso Rabada's greatest moments (as attempted by Gary).
'use strict';
const COUNTER_LABEL = 'TIMES GARY FAILED';
const DURATION = NARRATION_END;
const REL = { x: 359, y: GY - 372 };

const stanceIdle = t => breathe(P.stance, t, 1.2);
const keeperIdle = t => breathe(P.keeper, t, 1.2);
const slipIdle = t => breathe(mix(P.keeper, { hip: { x: 0, y: -122 }, lean: 30, head: -20, hF: { x: 50, y: -150 }, hB: { x: 44, y: -146 } }, 1), t, 1.2, 1);
const celebrate = t => breathe(mix(P.celebrate, { face: { mouth: 'grin', eye: 'happy' } }, 1), t, 2);
const sitDown = mix(P.stand, { hip: { x: -30, y: -62 }, lean: -26, head: 14, fF: { x: 70, y: -8 }, fB: { x: 50, y: -8 }, hF: { x: 40, y: -110 }, hB: { x: -30, y: -90 }, face: { mouth: 'o', eye: 'half', brow: -0.8 } }, 1);
const umpWide = { hip: { x: 0, y: -162 }, lean: 0, fF: { x: 16, y: -8 }, fB: { x: -14, y: -8 }, hF: { x: 120, y: -262 }, hB: { x: -110, y: -264 }, eF: -1, eB: -1, face: { mouth: 'frown', brow: 0.6, look: 0.4 } };
const umpNoBall = { hip: { x: 0, y: -162 }, lean: 0, fF: { x: 16, y: -8 }, fB: { x: -14, y: -8 }, hF: { x: 120, y: -262 }, hB: { x: 20, y: -168 }, eF: -1, eB: -1, face: { mouth: 'flat', brow: 0.8, look: 0.4 } };
const bowledStumps = (t, Tb) => ({ s: [flyingPart(t, Tb, { x: 160, y: -620 }, 420, 80), flyingPart(t, Tb, { x: 300, y: -860 }, -700, -95), flyingPart(t, Tb, { x: 420, y: -560 }, 900, 92)], b: [flyingPart(t, Tb, { x: 200, y: -1000 }, 1500, 20), flyingPart(t, Tb, { x: 450, y: -900 }, -1300, -30)] });
// compressed delivery (no run-up): u in [0,1], release at u=0.316, ball at stumps ~u=0.9
function quickBowl(t, st, per, x0 = 290) {
  const u = clamp((t - st) / per);
  const r = bowlerAt(u * 0.95, mkBowler(0, x0, 0));
  return { x: r.x, pose: r.pose, tRel: st + per * 0.316 };
}
function wBadge(ctx, t, t0, t1, x, y, txt = 'W', r = 30) {
  const s = popScale(t, t0, t1, 0.25, 0.2); if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = COL.red; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.stroke();
  ctx.font = font(900, r * 1.15, F_TITLE); ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.fillText(txt, 0, r * 0.4); ctx.restore();
}
function confetti(ctx, t, t0, n = 50) {
  if (t < t0) return;
  for (let i = 0; i < n; i++) { const r = rng(i + 17); const y = ((t - t0) * (90 + r() * 140) + r() * 1100) % 1150 - 60; ctx.fillStyle = ['#f6c500', '#0b5a31', '#fff', COL.red][i % 4]; ctx.save(); ctx.translate(r() * W, y); ctx.rotate(t * 3 + i); ctx.fillRect(-7, -3, 14, 6); ctx.restore(); }
}

// o: {bowl, quick, after, afterX, bowlerLook, batter, batLook, keepLook, slipLook, keeper, keeperDraw, slip, ball, stumps, cheer, ump}
function scene(ctx, t, o) {
  fieldBase(ctx, t, o.cheer ?? 0.1);
  drawStumps(ctx, STUMP_B);
  drawPerson(ctx, UMP_X, GY, 1, o.ump ? o.ump(t) : breathe(P.umpire, t), 'umpire');
  let bx = -400, bp = null;
  if (o.quick) { bx = o.quick.x; bp = o.quick.pose; }
  else if (o.bowl) {
    if (t < o.bowl.tStride + 0.95) { const r = bowlerAt(t, o.bowl); bx = r.x; bp = r.pose; }
    else { bx = o.afterX ?? 430; bp = o.after ? o.after(t) : breathe(mix(P.stand, { face: { mouth: 'flat', look: 0.8 } }, 1), t); }
  } else if (o.after) { bx = o.afterX ?? 430; bp = o.after(t); }
  if (bx > -200) drawPerson(ctx, bx, GY, 1, bp, o.bowlerLook || 'rabada');
  drawStumps(ctx, STUMP_G, o.stumps || {});
  drawPerson(ctx, GARY_X, GY, -1, o.batter || stanceIdle(t), o.batLook || 'england');
  if (o.keeperDraw) o.keeperDraw(ctx, t);
  else drawPerson(ctx, 1776, GY, -1, o.keeper || keeperIdle(t), o.keepLook || 'saKeeper');
  drawPerson(ctx, 1872, GY, -1, o.slip || slipIdle(t), o.slipLook || 'saField');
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
function stage(ctx, t) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#141a33'); g.addColorStop(1, '#2a2050'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // curtains
  ctx.fillStyle = '#7a1424'; for (const [x0, d] of [[0, 1], [W, -1]]) { ctx.beginPath(); ctx.moveTo(x0, 0); ctx.lineTo(x0 + d * 220, 0); ctx.quadraticCurveTo(x0 + d * 120, 500, x0 + d * 170, GY); ctx.lineTo(x0, GY); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = '#7a1424'; ctx.fillRect(0, 0, W, 60);
  // spotlights
  for (const [x, ph] of [[640, 0], [1280, 1.3]]) { const sx = x + Math.sin(t * 0.8 + ph) * 60; const gg = ctx.createLinearGradient(0, 0, 0, GY); gg.addColorStop(0, 'rgba(255,245,200,0.0)'); gg.addColorStop(1, 'rgba(255,245,200,0.22)'); ctx.fillStyle = gg; ctx.beginPath(); ctx.moveTo(sx - 30, 0); ctx.lineTo(sx + 30, 0); ctx.lineTo(sx + 260, GY); ctx.lineTo(sx - 260, GY); ctx.closePath(); ctx.fill(); }
  // floor
  ctx.fillStyle = '#3b2a1e'; ctx.fillRect(0, GY, W, H - GY); ctx.fillStyle = '#5b4030'; ctx.fillRect(0, GY, W, 14);
  // banner
  ctx.save(); ctx.font = font(900, 40, F_TITLE); ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(246,197,0,0.85)'; ctx.fillText('★ CRICKET AWARDS ★', 960, 120); ctx.restore();
}
function awardTable(ctx) {
  ctx.fillStyle = '#e9e4d6'; ctx.strokeStyle = COL.ink; ctx.lineWidth = 4; ctx.fillRect(1020, GY - 130, 760, 130); ctx.strokeRect(1020, GY - 130, 760, 130);
  ctx.fillStyle = '#0b5a31'; ctx.fillRect(1020, GY - 130, 760, 22);
}
function mace(ctx, x, y, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = COL.ink; ctx.lineWidth = 3;
  ctx.fillStyle = '#d9b44a'; ctx.fillRect(-6, -150, 12, 170); ctx.strokeRect(-6, -150, 12, 170);
  ctx.fillStyle = '#e8e8f0'; ctx.beginPath(); ctx.arc(0, -170, 28, 0, 7); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#a08030'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(0, -170, 28, 10, 0, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.ellipse(0, -170, 10, 28, 0, 0, 7); ctx.stroke();
  ctx.restore();
}
function bottle(ctx, x, y, ang, cork = true) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  ctx.fillStyle = '#1f6b3a'; ctx.strokeStyle = COL.ink; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-16, 40); ctx.lineTo(-16, -10); ctx.quadraticCurveTo(-16, -30, -6, -40); ctx.lineTo(-6, -64); ctx.lineTo(6, -64); ctx.lineTo(6, -40); ctx.quadraticCurveTo(16, -30, 16, -10); ctx.lineTo(16, 40); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#f6c500'; ctx.fillRect(-16, 0, 32, 20); ctx.strokeRect(-16, 0, 32, 20);
  ctx.fillStyle = '#e0d4a8'; ctx.fillRect(-7, -72, 14, 10);
  if (cork) { ctx.fillStyle = '#b07a44'; ctx.fillRect(-7, -82, 14, 12); ctx.strokeRect(-7, -82, 14, 12); }
  ctx.restore();
}

// =============== TITLE ===============
function sTitle(ctx, t) {
  drawBackdrop(ctx, t, { cheer: 0.4 });
  const k = prog(0.2, 1.0, t);
  ctx.save(); ctx.translate(960, 210); ctx.scale(lerp(0.3, 1, Ease.back(k)), lerp(0.3, 1, Ease.back(k)));
  ctx.textAlign = 'center';
  ctx.font = font(900, 170, F_TITLE); ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillText('KAGISO RABADA', 8, 48);
  textOutlined(ctx, 'KAGISO RABADA', 0, 40, COL.red, '#fff', 18);
  ctx.restore();
  const sk = prog(T.today, T.today + 0.9, t);
  if (sk > 0) {
    ctx.save(); ctx.font = font(400, 50, F_HAND); ctx.textAlign = 'center';
    const tw = ctx.measureText('greatest moments, as attempted by Gary').width;
    ctx.beginPath(); ctx.rect(960 - tw / 2 - 10, 355, (tw + 20) * sk, 80); ctx.clip();
    textOutlined(ctx, 'greatest moments, as attempted by Gary', 960, 405, '#2b4a8a', '#fff', 8);
    ctx.restore();
  }
  const pp = breathe(mix(P.stand, { hF: { x: 40, y: -200 }, eF: 1, ball: 'F', face: { mouth: 'flat', eye: 'open', brow: 0.6, look: 0.8 } }, 1), t, 1.2);
  drawPerson(ctx, 1600, GY, -1, pp, 'rabada');
  nameTag(ctx, t, T.title + 0.4, T.n5, 1600, GY - 440, 'KAGISO RABADA');
  [[2.77, 'FAST'], [3.1, 'FIERCE'], [3.62, 'ACCURATE']].forEach(([t0, txt], i) => label(ctx, t, t0, T.today + 0.5, 1400 + i * 200, GY + 70, txt, '#0b5a31', 32));
  if (t > T.today - 0.3) {
    const walkEnd = T.today + 1.4;
    const x = lerp(-120, 560, Ease.out(prog(T.today - 0.3, walkEnd, t)));
    let g;
    if (t < walkEnd) { g = cyclePose(x + 120, { A: 26, lift: 16, lean: 3, hipY: -158, arm: 14 }); g.ball = 'F'; g.face = { mouth: 'smile', eye: 'open', brow: 0.2, look: 0.8 }; }
    else if (t < T.bad) g = breathe(mix(P.stand, { hF: { x: 40, y: -200 }, eF: 1, ball: 'F', face: { mouth: 'smirk', eye: 'open', brow: 0.4, look: 0.8 } }, 1), t, 1.5);
    else g = breathe(mix(P.stand, { hip: { x: 0, y: -150 }, lean: 34, head: -10, hF: { x: 50, y: -104 }, hB: { x: 36, y: -100 }, ball: 'F', face: { mouth: 'open', eye: 'half', brow: -0.6, look: 0.4 } }, 1), t, 3);
    drawPerson(ctx, x, GY, 1, g, 'garyField');
    if (t > T.bad) { const hp = personPoint(x, GY, 1, 1, g, 'head'); sweat(ctx, t, hp.x, hp.y); label(ctx, t, T.bad, 999, x, GY + 70, 'FAST AT GETTING TIRED', COL.red, 32); }
  }
}

// =============== #5 SIX AWARDS ===============
const AW = [17.4, 17.75, 18.1, 18.45, 18.8, 19.15];
function s5A(ctx, t) {
  stage(ctx, t);
  awardTable(ctx);
  AW.forEach((pt, i) => { const s = popScale(t, pt, 999, 0.3, 0.2); if (s > 0) trophy(ctx, 1100 + i * 120, GY - 130, s * 0.95, i % 2 ? '#e8e8f0' : '#f6c531'); });
  const n = AW.filter(x => t > x).length;
  const pp = t > 19.3 ? celebrate(t) : breathe(mix(P.stand, { face: { mouth: 'smile', eye: 'open', look: 0.8 } }, 1), t);
  drawPerson(ctx, 640, GY, 1, pp, 'rabadaSuit');
  famousCard(ctx, t, 14.25, 16.6, 'CSA AWARDS, 2016', 'Cricket South Africa annual awards');
  if (t > 15.92) label(ctx, t, 15.92, T.n5gary, 640, GY + 70, 'AGED 21', COL.yellow, 40);
  if (t > 17.4) label(ctx, t, 17.4, T.n5gary, 1400, 430, `AWARDS: ${n}`, '#fff', 56);
  if (t > 19.75) bigWord(ctx, t, 19.75, T.n5gary + 0.2, 1000, 300, 'RECORD!', COL.red, 120);
  nameTag(ctx, t, T.n5 + 0.3, 14.2, 640, GY - 460, 'KAGISO RABADA');
  hud(ctx, t, '#5', 'SIX AWARDS', T.n5, { dark: true });
}
const D5 = { walk: 22.8, give: 23.0, drop: 26.3, land: 26.65 };
function s5B(ctx, t) {
  stage(ctx, t);
  awardTable(ctx);
  const x = lerp(-120, 860, Ease.out(prog(T.n5gary - 0.2, D5.walk, t)));
  let g;
  if (t < D5.walk) g = cyclePose(x + 120, { A: 26, lift: 16, lean: 3, hipY: -158, arm: 14 });
  else if (t < D5.drop) g = breathe(mix(P.stand, { hF: { x: 50, y: -300 }, eF: 1, face: { mouth: 'grin', eye: 'happy', look: 0.6, lookY: -0.4 } }, 1), t, 2);
  else g = mix(P.handsOnHead, { face: { mouth: 'o', eye: 'wide', brow: -1, look: 0.6, lookY: 0.8 } }, 1);
  drawPerson(ctx, x, GY, 1, g, 'garySuit');
  if (t > D5.give && t < D5.drop) { const hp = personPoint(x, GY, 1, 1, g, 'hF'); trophy(ctx, hp.x + 4, hp.y + 14, 0.75, '#c9a15a'); }
  else if (t >= D5.drop && t < D5.land) { const u = prog(D5.drop, D5.land, t); trophy(ctx, x + 60, lerp(GY - 290, GY, u * u), 0.75, '#c9a15a'); }
  else if (t >= D5.land) {
    for (let i = 0; i < 9; i++) { const r = rng(i + 3); const dt = Math.min(t - D5.land, 0.7); const px = x + 60 + (r() - 0.5) * 900 * dt; const py = GY - 10 - (300 * dt - 600 * dt * dt) * r(); ctx.save(); ctx.translate(px, Math.min(GY - 6, py)); ctx.rotate(i + dt * 6); ctx.fillStyle = i % 3 ? '#c9a15a' : '#5b3a1e'; ctx.strokeStyle = COL.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-14, -8); ctx.lineTo(16, -4); ctx.lineTo(4, 12); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
    impactBurst(ctx, t, D5.land, x + 60, GY - 20, 1);
  }
  if (t > T.n5wide && t < D5.drop + 1.2) label(ctx, t, T.n5wide, 999, x + 4, GY - 480, 'MOST WIDES', COL.yellow, 50);
  if (t > D5.land) bigWord(ctx, t, D5.land, 999, 1260, 330, 'CRASH!', COL.red, 120);
  turnBanner(ctx, t, T.n5gary);
  hud(ctx, t, '#5', 'SIX AWARDS', T.n5, { dark: true });
}

// =============== #4 THIRTEEN WICKETS ===============
const S4 = { Tr: 32.65, Tb: 33.2 }; S4.bowl = mkBowler(S4.Tr - 0.3, 290, 640);
const s4Ball = pathOf([[S4.Tr, REL.x, REL.y], [S4.Tr + 0.3, 1200, GY - 6], [S4.Tb, STUMP_G - 6, GY - 80], [S4.Tb + 0.6, 1880, GY - 8, 40]], true);
const W4 = Array.from({ length: 13 }, (_, i) => i === 0 ? 33.25 : 34.0 + i * 0.2);
function s4A(ctx, t) {
  scene(ctx, t, {
    bowl: S4.bowl, ball: s4Ball, stumps: bowledStumps(t, S4.Tb),
    batter: t < S4.Tb ? stanceIdle(t) : mix(P.stance, { face: { mouth: 'o', eye: 'wide', brow: -0.8, look: -0.6 } }, 1),
    after: t2 => t2 > S4.Tb + 0.2 ? celebrate(t2) : breathe(P.stand, t2), cheer: t > S4.Tb ? 0.9 : 0.3, ump: t > S4.Tb + 0.4 ? () => P.umpireOut : null,
  });
  impactBurst(ctx, t, S4.Tb, STUMP_G, GY - 80, 1.2);
  famousCard(ctx, t, 31.0, 33.0, 'CENTURION, 2016', 'Test v England');
  const nW = W4.filter(x => t > x).length;
  W4.forEach((x, i) => wBadge(ctx, t, x, T.n4gary + 0.1, 600 + (i % 7) * 80, i < 7 ? 340 : 420));
  if (t > 33.4) scoreboard(ctx, t, 33.4, T.n4gary + 0.1, 1460, 150, 'K. RABADA', [['WICKETS', String(nW), COL.yellow], ['RUNS', String(Math.round(144 * Ease.out3(prog(33.4, 36.8, t)))), '#fff']], { w: 460, rh: 60 });
  if (t > 33.53) label(ctx, t, 33.53, T.n4gary, 430, GY + 70, 'AGED 20', COL.yellow, 40);
  if (t > 37.91) { label(ctx, t, 37.91, T.n4gary, 840, 540, 'YOUNGEST SOUTH AFRICAN', COL.red, 44); }
  if (t > 39.6) label(ctx, t, 39.6, T.n4gary, 840, 595, 'TO TAKE 10 IN A TEST', '#0b5a31', 40);
  nameTag(ctx, t, 33.5, 36.5, 430, GY - 450, 'KAGISO RABADA');
  hud(ctx, t, '#4', '13 WICKETS', T.n4);
}
const G4 = { first: 42.7, ff: 43.9, per: 0.2 };
const G4st = [G4.first, ...Array.from({ length: 12 }, (_, i) => G4.ff + i * G4.per)];
function g4Index(t) { let k = -1; for (let i = 0; i < G4st.length; i++) if (t >= G4st[i]) k = i; return k; }
function s4B(ctx, t) {
  const k = g4Index(t), done = t > G4st[12] + G4.per;
  let quick = null, ball = null, afterX = 290;
  if (!done && k >= 0) {
    const per = k === 0 ? 0.95 : G4.per;
    quick = quickBowl(t, G4st[k], per, 340);
    const tr = quick.tRel, high = k % 2 === 0;
    ball = pathOf([[tr, REL.x + 50, REL.y], [tr + per * 0.5, 1556, high ? GY - 470 : GY - 520], [tr + per * 1.3, 2000, high ? GY - 520 : GY - 600]]);
  }
  const nW = Math.min(13, Math.max(0, k + (t > (k >= 0 ? G4st[k] + 0.3 : 0) ? 1 : 0)));
  const keeperDraw = (c, tt) => {
    if (tt > T.n4keep - 0.2) { const pl = plank(26, { face: { mouth: 'open', eye: 'closed', brow: -0.8 } }); drawPerson(c, 1700, pl.Y, -1, pl.pose, 'saKeeper'); const hp = personPoint(1700, pl.Y, -1, 1, pl.pose, 'head'); sweat(c, tt, hp.x, hp.y - 10); return; }
    const jump = !done && k >= 0 ? Math.max(0, Math.sin(((tt - G4st[k]) / (k === 0 ? 0.95 : G4.per)) * Math.PI)) : 0;
    const pk = jump > 0 ? mix(P.stand, { hip: { x: 0, y: -162 - jump * 70 }, fF: { x: 14, y: -8 - jump * 70 }, fB: { x: -12, y: -8 - jump * 70 }, hF: { x: 20, y: -400 - jump * 70 }, hB: { x: -10, y: -390 - jump * 70 }, eF: 1, eB: 1, face: { mouth: 'open', eye: 'wide', brow: -0.6, look: 0.4, lookY: -1 } }, 1) : keeperIdle(tt);
    drawPerson(c, 1776, GY, -1, pk, 'saKeeper', 1, { groundY: GY });
  };
  scene(ctx, t, {
    quick: done ? null : quick, after: done ? (tt => breathe(mix(P.stand, { face: { mouth: 'grin', eye: 'happy', look: 0.8 } }, 1), tt)) : (k < 0 ? (tt => breathe(mix(P.stand, { ball: 'F', face: { mouth: 'smile', look: 0.8 } }, 1), tt)) : null),
    afterX: done ? 410 : 340, bowlerLook: 'garyField', ball, keeperDraw,
    batter: mix(P.stance, { face: { mouth: 'flat', look: -0.2, lookY: -0.8 } }, 1), cheer: 0.05, ump: t > G4.first + 0.6 ? () => umpWide : null,
  });
  if (t > G4.ff && !done) pill(ctx, t, G4.ff, G4st[12] + G4.per, 960, 610, '⏩  FAST FORWARD');
  if (t > 43.8) label(ctx, t, 43.8, 999, 760, 300, `WIDES: ${nW}`, COL.ink, 56);
  if (t > T.n4wides) bigWord(ctx, t, T.n4wides, 999, 960, 430, '13 WIDES', COL.red, 100);
  if (t > T.n4keep) label(ctx, t, T.n4keep, 999, 1560, GY - 380, 'KEEPER: EXHAUSTED', COL.red, 40);
  turnBanner(ctx, t, T.n4gary);
  hud(ctx, t, '#4', '13 WICKETS', T.n4);
}

// =============== #3 THE HAT-TRICK ===============
const H3 = [54.2, 55.05, 55.9], H3per = 0.85, H3hit = H3.map(s => s + 0.9 * H3per);
function s3A(ctx, t) {
  let quick = null, ball = null, stumps = {}, k = -1;
  H3.forEach((s, i) => { if (t >= s) k = i; });
  const done = t > H3[2] + H3per;
  if (k >= 0 && !done) {
    quick = quickBowl(t, H3[k], H3per, 340);
    const tr = quick.tRel, tb = H3hit[k];
    ball = pathOf([[tr, REL.x + 50, REL.y], [tr + 0.25, 1200, GY - 6], [tb, STUMP_G - 6, GY - 80], [tb + 0.6, 1880, GY - 8, 40]], true);
    stumps = bowledStumps(t, tb);
  } else if (done) stumps = bowledStumps(t, H3hit[2]);
  const lastHit = H3hit.filter(x => t > x).pop();
  const batter = lastHit && t - lastHit < 0.6 ? mix(P.stance, { face: { mouth: 'o', eye: 'wide', brow: -0.8, look: -0.6 } }, 1) : stanceIdle(t);
  scene(ctx, t, {
    quick: done ? null : quick, after: k < 0 ? (tt => breathe(mix(P.stand, { ball: 'F', face: { mouth: 'flat', look: 0.8 } }, 1), tt)) : (done ? celebrate : null), afterX: done ? 410 : 340,
    bowlerLook: 'rabadaOdi', batLook: 'banBat', keepLook: 'saOdiKeeper', slipLook: 'saOdiSlip', ball, stumps,
    batter, cheer: t > H3hit[0] ? 0.8 : 0.3, ump: done ? () => P.umpireOut : null,
  });
  H3hit.forEach((h, i) => impactBurst(ctx, t, h, STUMP_G, GY - 80, 1));
  famousCard(ctx, t, 52.4, 54.3, 'DHAKA, 2015', 'ODI debut v Bangladesh');
  H3hit.forEach((h, i) => wBadge(ctx, t, h, T.n3gary + 0.1, 860 + i * 100, 330, 'W', 38));
  if (t > 56.57) bigWord(ctx, t, 56.57, 58.3, 960, 450, 'HAT-TRICK!', COL.red, 110);
  if (t > 57.4) scoreboard(ctx, t, 57.4, T.n3gary + 0.1, 1460, 150, 'K. RABADA', [['FIGURES', '6 / 16', COL.yellow]], { w: 420, rh: 80 });
  if (t > 58.46) label(ctx, t, 58.46, T.n3gary, 940, 470, 'BEST EVER BY AN ODI DEBUTANT', '#0b5a31', 44);
  nameTag(ctx, t, T.n3 + 0.3, 52.3, 430, GY - 430, 'KAGISO RABADA');
  hud(ctx, t, '#3', 'THE HAT-TRICK', T.n3);
}
const G3 = { st: [63.12, 64.67, 65.87], per: 0.9 };
G3.rel = G3.st.map(s => s + G3.per * 0.316);
G3.hit = [63.85, 65.3, 67.1];
function s3B(ctx, t) {
  let k = -1; G3.st.forEach((s, i) => { if (t >= s) k = i; });
  const bonked = t > G3.hit[2];
  let quick = null;
  if (k >= 0 && !bonked) quick = quickBowl(t, G3.st[k], G3.per, 340);
  const ump = t > G3.hit[0] ? (() => mix(P.umpire, { lean: -18, head: 14, hF: { x: 10, y: -300 }, hB: { x: -10, y: -300 }, eF: 1, eB: 1, face: { mouth: 'o', eye: 'closed', brow: -0.8 } }, 1)) : null;
  const keeperDraw = (c, tt) => {
    if (tt > G3.hit[1]) { const pl = plank(26, { face: { mouth: 'o', eye: 'closed', brow: -0.8 } }); drawPerson(c, 1760, pl.Y, -1, pl.pose, 'saOdiKeeper'); const hp = personPoint(1760, pl.Y, -1, 1, pl.pose, 'head'); dizzy(c, tt, hp.x, hp.y - 30); }
    else drawPerson(c, 1776, GY, -1, keeperIdle(tt), 'saOdiKeeper');
  };
  scene(ctx, t, {
    quick, after: k < 0 ? (tt => breathe(mix(P.stand, { ball: 'F', face: { mouth: 'smile', look: 0.8 } }, 1), tt)) : (tt => mix(sitDown, { face: { mouth: 'o', eye: 'closed', brow: -0.8 } }, 1)), afterX: k < 0 ? 340 : 410,
    bowlerLook: 'garyField', batLook: 'banBat', slipLook: 'saOdiSlip', keeperDraw, ump,
    batter: mix(P.stance, { face: { mouth: 'flat', brow: 0.6, look: 0.2 } }, 1), cheer: 0.05,
  });
  // ball 1: backwards into the umpire
  if (t > G3.rel[0] && t < G3.hit[0] + 0.8) drawBallPath(ctx, t, pathOf([[G3.rel[0], REL.x + 50, REL.y], [G3.hit[0], 205, GY - 300], [G3.hit[0] + 0.7, 120, GY - 8, 10]]), { trail: 8 });
  if (t > G3.hit[0]) { dizzy(ctx, t, UMP_X - 10, GY - 360); }
  impactBurst(ctx, t, G3.hit[0], 205, GY - 300, 0.8);
  // ball 2: wild bouncer into the keeper
  if (t > G3.rel[1] && t < G3.hit[1] + 0.8) drawBallPath(ctx, t, pathOf([[G3.rel[1], REL.x + 50, REL.y], [G3.rel[1] + 0.12, 900, GY - 6], [G3.hit[1], 1770, GY - 260], [G3.hit[1] + 0.7, 1600, GY - 8, 10]]), { trail: 8 });
  impactBurst(ctx, t, G3.hit[1], 1770, GY - 260, 0.9);
  // ball 3: straight up, onto Gary's head
  if (t > G3.rel[2] && t < G3.hit[2] + 0.8) drawBallPath(ctx, t, pathOf([[G3.rel[2], REL.x + 50, REL.y], [G3.rel[2] + 0.4, 430, 60], [G3.hit[2], 410, GY - 330], [G3.hit[2] + 0.7, 520, GY - 8, 10]]), { trail: 8 });
  impactBurst(ctx, t, G3.hit[2], 410, GY - 330, 1);
  if (bonked) dizzy(ctx, t, 390, GY - 300);
  [['UMPIRE', G3.hit[0]], ['KEEPER', G3.hit[1]], ['HIMSELF', G3.hit[2]]].forEach(([txt, h], i) => { if (t > h) label(ctx, t, h, 999, 1000, 330 + i * 70, `✕ ${txt}`, COL.red, 52); });
  turnBanner(ctx, t, T.n3gary);
  hud(ctx, t, '#3', 'THE HAT-TRICK', T.n3);
}

// =============== #2 THREE HUNDRED ===============
const S2 = { Tr: 74.0, Tb: 74.55 }; S2.bowl = mkBowler(S2.Tr - 0.3, 290, 640);
const s2Ball = pathOf([[S2.Tr, REL.x, REL.y], [S2.Tr + 0.3, 1200, GY - 6], [S2.Tb, STUMP_G - 6, GY - 80], [S2.Tb + 0.6, 1880, GY - 8, 40]], true);
function s2A(ctx, t) {
  scene(ctx, t, {
    bowl: S2.bowl, ball: s2Ball, stumps: bowledStumps(t, S2.Tb), batLook: 'banTest',
    batter: t < S2.Tb ? stanceIdle(t) : mix(P.stance, { face: { mouth: 'o', eye: 'wide', brow: -0.8, look: -0.6 } }, 1),
    after: t2 => t2 > S2.Tb + 0.2 ? celebrate(t2) : breathe(P.stand, t2), cheer: t > S2.Tb ? 0.9 : 0.3, ump: t > S2.Tb + 0.4 ? () => P.umpireOut : null,
  });
  impactBurst(ctx, t, S2.Tb, STUMP_G, GY - 80, 1.2);
  famousCard(ctx, t, 71.5, 73.5, 'DHAKA, 2024', 'Test v Bangladesh');
  if (t > 73.6) scoreboard(ctx, t, 73.6, T.n2gary + 0.1, 1460, 150, 'TEST WICKETS', [['', t > S2.Tb ? '300' : '299', t > S2.Tb ? COL.yellow : '#fff']], { w: 400, rh: 90 });
  if (t > 76.1) {
    const k = Ease.out3(prog(76.1, 77.2, t)), x0 = 520, full = 760;
    [['K. RABADA', 11817, '#0b5a31'], ['WAQAR YOUNIS', 12602, '#7d8796']].forEach(([nm, v, col], i) => {
      const y = 380 + i * 80, w = full * v / 12602 * k;
      ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(x0 + 6, y + 6, w, 56);
      ctx.fillStyle = col; ctx.fillRect(x0, y, w, 56); ctx.strokeStyle = COL.ink; ctx.lineWidth = 3; ctx.strokeRect(x0, y, w, 56);
      ctx.font = font(900, 30, F_TITLE); ctx.fillStyle = '#fff'; ctx.textAlign = 'left'; if (k > 0.5) ctx.fillText(nm, x0 + 16, y + 39);
      ctx.textAlign = 'left'; ctx.fillStyle = COL.ink; if (k > 0.9) ctx.fillText(Math.round(v).toLocaleString('en-US'), x0 + w + 14, y + 39);
    });
    label(ctx, t, 76.1, T.n2gary, x0 + 380, 360, 'BALLS TO 300 TEST WICKETS', COL.ink, 34);
  }
  if (t > 78.39) bigWord(ctx, t, 78.39, T.n2gary + 0.2, 1000, 600, 'FEWEST EVER', COL.red, 90);
  nameTag(ctx, t, 74.9, 77.5, 430, GY - 450, 'KAGISO RABADA');
  hud(ctx, t, '#2', '300', T.n2);
}
const G2 = { s: 80.7, e: 84.3, per: 0.3 };
function s2B(ctx, t) {
  const inM = t > G2.s && t < G2.e;
  let quick = null, ball = null;
  if (inM) {
    const i = Math.floor((t - G2.s) / G2.per), st = G2.s + i * G2.per;
    quick = quickBowl(t, st, G2.per, 370);
    ball = pathOf([[quick.tRel, REL.x + 80, REL.y], [st + G2.per * 0.7, 1300, GY - 6], [st + G2.per * 0.95, 1470, GY - 60]]);
  }
  const nb = Math.min(300, Math.round(300 * Math.pow(prog(G2.s, G2.e, t), 1.4)));
  scene(ctx, t, {
    quick, after: t < G2.s ? (tt => breathe(mix(P.stand, { ball: 'F', face: { mouth: 'smile', look: 0.8 } }, 1), tt)) : (tt => breathe(mix(P.stand, { lean: 30, hF: { x: 40, y: -110 }, hB: { x: 30, y: -100 }, face: { mouth: 'open', eye: 'half', brow: -0.6, look: 0.4 } }, 1), tt, 3)), afterX: 440,
    bowlerLook: 'garyField', batLook: 'banTest', ball, batter: inM ? mix(P.block, { face: { mouth: 'flat', look: 0.4 } }, 1) : stanceIdle(t), cheer: 0.05,
    ump: t > G2.s + 0.2 ? () => umpNoBall : null,
  });
  if (inM) pill(ctx, t, G2.s, G2.e, 960, 610, '⏩  FAST FORWARD');
  if (t > 81.6) scoreboard(ctx, t, 81.6, 999, 1460, 150, "GARY", [['NO-BALLS', String(nb), nb >= 300 ? COL.red : '#fff']], { w: 400, rh: 80 });
  if (t > T.n2lunch) {
    bigWord(ctx, t, T.n2lunch, 999, 900, 420, 'BEFORE LUNCH', COL.red, 100);
    const s = popScale(t, T.n2lunch + 0.2, 999, 0.3, 0.2);
    if (s > 0) { ctx.save(); ctx.translate(1460, 420); ctx.scale(s, s); ctx.fillStyle = '#fff'; ctx.strokeStyle = COL.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 0, 60, 0, 7); ctx.fill(); ctx.stroke(); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -44); ctx.moveTo(0, 0); ctx.lineTo(-8, -32); ctx.stroke(); ctx.restore(); }
  }
  if (t > G2.e) { const hp = { x: 460, y: GY - 300 }; sweat(ctx, t, hp.x, hp.y); }
  turnBanner(ctx, t, T.n2gary);
  hud(ctx, t, '#2', '300', T.n2);
}

// =============== #1 WORLD CHAMPIONS ===============
const S1 = { Tr: 92.4, Tb: 92.95 }; S1.bowl = mkBowler(S1.Tr - 0.3, 290, 640);
const s1Ball = pathOf([[S1.Tr, REL.x, REL.y], [S1.Tr + 0.3, 1200, GY - 6], [S1.Tb, STUMP_G - 6, GY - 80], [S1.Tb + 0.6, 1880, GY - 8, 40]], true);
function s1A(ctx, t) {
  const champ = t > 96.7;
  const after = t2 => {
    if (!champ) return t2 > S1.Tb + 0.2 ? celebrate(t2) : breathe(P.stand, t2);
    return breathe(mix(P.celebrate, { hF: { x: 40, y: -330 }, face: { mouth: 'grin', eye: 'happy' } }, 1), t2, 2);
  };
  scene(ctx, t, {
    bowl: S1.bowl, ball: s1Ball, stumps: bowledStumps(t, S1.Tb), batLook: 'ausTestBat', after, afterX: champ ? 700 : 430,
    batter: t < S1.Tb ? stanceIdle(t) : mix(P.stance, { face: { mouth: 'o', eye: 'wide', brow: -0.8, look: -0.6 } }, 1),
    keeper: champ ? celebrate(t) : null, slip: champ ? celebrate(t + 0.3) : null,
    cheer: t > S1.Tb ? 1 : 0.3, ump: t > S1.Tb + 0.4 && !champ ? () => P.umpireOut : null,
  });
  if (champ) { const pp = after(t); const hp = personPoint(700, GY, 1, 1, pp, 'hF'); mace(ctx, hp.x, hp.y + 20, 1); confetti(ctx, t, 96.7, 70); }
  impactBurst(ctx, t, S1.Tb, STUMP_G, GY - 80, 1.2);
  famousCard(ctx, t, 89.6, 91.9, "LORD'S, 2025", 'World Test Championship final');
  if (t > 93.2) scoreboard(ctx, t, 93.2, 96.6, 1460, 150, 'K. RABADA', [['1ST INNINGS', '5 / 51', COL.yellow], ['2ND INNINGS', t > 94.6 ? '4 / 59' : '-', COL.yellow]], { w: 460, rh: 60 });
  if (t > 95.56) bigWord(ctx, t, 95.56, 96.6, 840, 420, '9 WICKETS', COL.red, 110);
  if (t > 98.43) bigWord(ctx, t, 98.43, T.n1gary + 0.2, 1100, 330, 'WORLD CHAMPIONS!', COL.red, 100);
  nameTag(ctx, t, 93.2, 95.4, 430, GY - 450, 'KAGISO RABADA');
  hud(ctx, t, '#1', 'WORLD CHAMPIONS', T.n1);
}
const B1 = { pop: 103.85 };
function s1B(ctx, t) {
  drawBackdrop(ctx, t, { cheer: 0.05 });
  const gx = 860;
  const shaking = t > T.n1shake && t < B1.pop;
  let g;
  if (t < B1.pop) g = breathe(mix(P.stand, { hF: { x: 56, y: shaking ? -250 + Math.sin(t * 40) * 40 : -230 }, eF: 1, face: { mouth: 'grin', eye: shaking ? 'wide' : 'happy', look: 0.6, lookY: -0.6 } }, 1), t, 2);
  else g = mix(sitDown, { hF: { x: 70, y: -150 }, face: { mouth: 'o', eye: 'closed', brow: -1 } }, 1);
  drawPerson(ctx, gx, GY, 1, g, 'garyField', 1, { groundY: GY });
  const hp = personPoint(gx, GY, 1, 1, g, 'hF'), head = personPoint(gx, GY, 1, 1, g, 'head');
  const ang = t < B1.pop ? -0.5 + (shaking ? Math.sin(t * 40) * 0.25 : 0) : 0.5;
  bottle(ctx, hp.x, hp.y, ang, t < B1.pop);
  if (t > B1.pop) {
    // foam spray from the bottle
    for (let i = 0; i < 26; i++) { const r = rng(i + 5); const d = ((t - B1.pop) * 2 + r()) % 1; ctx.fillStyle = `rgba(255,255,240,${1 - d})`; ctx.beginPath(); ctx.arc(hp.x + 30 + d * 260 * (0.6 + r()), hp.y - 60 - d * 200 * r() + d * d * 160, 6 + r() * 8, 0, 7); ctx.fill(); }
    // cork bounces off his head
    const u = Math.min(1, (t - B1.pop) / 0.9); const cx = head.x + 20 + u * 220, cy = head.y - 30 - Math.sin(u * Math.PI) * 220 + u * 340;
    ctx.fillStyle = '#b07a44'; ctx.strokeStyle = COL.ink; ctx.lineWidth = 3; ctx.save(); ctx.translate(cx, Math.min(GY - 8, cy)); ctx.rotate(t * 12); ctx.fillRect(-8, -7, 16, 14); ctx.strokeRect(-8, -7, 16, 14); ctx.restore();
    dizzy(ctx, t, head.x, head.y - 50);
  }
  impactBurst(ctx, t, B1.pop, head.x + 10, head.y, 1);
  if (t > B1.pop) bigWord(ctx, t, B1.pop, 999, 1350, 380, 'POP!', COL.red, 140);
  if (t > B1.pop + 0.3) label(ctx, t, B1.pop + 0.3, 999, 1350, 480, 'STRAIGHT IN THE FACE', COL.ink, 40);
  turnBanner(ctx, t, T.n1gary);
  hud(ctx, t, '#1', 'WORLD CHAMPIONS', T.n1);
}

// =============== OUTRO ===============
function sOutro(ctx, t) {
  drawBackdrop(ctx, t, { cheer: 0.3 });
  const pp = breathe(mix(P.stand, { hF: { x: 40, y: -200 }, eF: 1, ball: 'F', face: { mouth: 'smile', eye: 'open', look: 0.6 } }, 1), t, 1.2);
  drawPerson(ctx, 600, GY, 1, pp, 'rabada');
  nameTag(ctx, t, T.outro + 0.2, 999, 600, GY - 460, 'FASTEST TO 300');
  const g = breathe(mix(P.stand, { lean: 26, hF: { x: 46, y: -110 }, hB: { x: 36, y: -104 }, ball: 'F', face: { mouth: 'frown', eye: 'half', brow: -0.8, look: 0.4 } }, 1), t, 3);
  drawPerson(ctx, 1320, GY, -1, g, 'garyField');
  const hp = personPoint(1320, GY, -1, 1, g, 'head'); sweat(ctx, t, hp.x, hp.y);
  if (t > T.gary2) label(ctx, t, T.gary2, 999, 1320, GY + 70, 'TEST WICKETS: 0', COL.red, 36);
  if (t > T.gary2 + 0.5) nameTag(ctx, t, T.gary2 + 0.5, 999, 1320, GY - 440, 'STILL WAITING FOR HIS FIRST', '#cfd6e4');
  drawCounter(ctx, t, 1 - prog(T.outro, T.outro + 0.4, t));
}

const OUT_TIMES = [D5.land, T.n4keep, G3.hit[2], T.n2lunch, B1.pop];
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
