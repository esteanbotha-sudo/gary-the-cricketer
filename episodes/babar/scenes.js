// Episode: Babar Azam's greatest moments (as attempted by Gary).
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
const follow = { hip: { x: 22, y: -140 }, lean: 16, head: -12, fF: { x: 66, y: -8 }, fB: { x: -30, y: -12 }, bat: { a: 168 }, grip: { x: 40, y: -300 }, eF: 1, eB: 1, face: { mouth: 'smile', eye: 'open', brow: 0.2, look: 0.8 } };
const block = mix(P.block, { face: { mouth: 'flat', brow: 0.8, look: 0.6 } }, 1);
const bowledStumps = (t, Tb) => ({ s: [flyingPart(t, Tb, { x: 160, y: -620 }, 420, 80), flyingPart(t, Tb, { x: 300, y: -860 }, -700, -95), flyingPart(t, Tb, { x: 420, y: -560 }, 900, 92)], b: [flyingPart(t, Tb, { x: 200, y: -1000 }, 1500, 20), flyingPart(t, Tb, { x: 450, y: -900 }, -1300, -30)] });
const runPose = (x, lean = 18) => withBat(cyclePose(x * 1.3, { A: 40, lift: 34, lean, hipY: -150, arm: 20 }), 80);
const stillNS = t => withBat(breathe(mix(P.stand, { lean: 10, face: { mouth: 'flat', look: 0.8 } }, 1), t), 70);

// o: {bowl, after, afterX, bowlerLook, batter, batLook, batDraw, keepLook, slipLook, keeper, slip, ball, stumps, stumpsB, cheer, ump, extra}
function scene(ctx, t, o) {
  fieldBase(ctx, t, o.cheer ?? 0.1);
  drawStumps(ctx, STUMP_B, o.stumpsB || {});
  drawPerson(ctx, UMP_X, GY, 1, o.ump ? o.ump(t) : breathe(P.umpire, t), 'umpire');
  if (o.bowl) {
    let bx = -400, bp = null;
    if (t < o.bowl.tStride + 0.95) { const r = bowlerAt(t, o.bowl); bx = r.x; bp = r.pose; }
    else { bx = o.afterX ?? 430; bp = o.after ? o.after(t) : breathe(mix(P.stand, { face: { mouth: 'flat', look: 0.8 } }, 1), t); }
    if (bx > -200) drawPerson(ctx, bx, GY, 1, bp, o.bowlerLook || 'engOdi');
  }
  if (o.extra) o.extra(ctx, t);
  drawStumps(ctx, STUMP_G, o.stumps || {});
  if (o.batDraw) o.batDraw(ctx, t); else drawPerson(ctx, GARY_X, GY, -1, o.batter || stanceIdle(t), o.batLook || 'babar');
  drawPerson(ctx, 1776, GY, -1, o.keeper || keeperIdle(t), o.keepLook || 'buttlerKeep');
  drawPerson(ctx, 1872, GY, -1, o.slip || slipIdle(t), o.slipLook || 'engOdi');
  if (o.ball) drawBallPath(ctx, t, o.ball, { trail: 10 });
}
function looseBat(ctx, x, y, ang) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  ctx.fillStyle = '#e8cf98'; ctx.strokeStyle = COL.ink; ctx.lineWidth = 3;
  rrect(ctx, -11, -10, 22, 110, 6); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#333'; ctx.fillRect(-4, -60, 8, 52); ctx.strokeRect(-4, -60, 8, 52);
  ctx.restore();
}
function board(ctx, x, y, w, h, title) {
  ctx.fillStyle = 'rgba(0,0,0,0.2)'; rrect(ctx, x + 10, y + 12, w, h, 18); ctx.fill();
  ctx.fillStyle = '#16233f'; rrect(ctx, x, y, w, h, 18); ctx.fill(); ctx.strokeStyle = COL.ink; ctx.lineWidth = 5; ctx.stroke();
  ctx.fillStyle = COL.yellow; ctx.font = font(900, 34, F_TITLE); ctx.textAlign = 'center'; ctx.fillText(title, x + w / 2, y + 50);
}
function clockFace(ctx, x, y, r, hours) {
  ctx.fillStyle = '#fff'; ctx.strokeStyle = COL.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.stroke();
  const a1 = hours / 12 * Math.PI * 2 - Math.PI / 2, a2 = hours * Math.PI * 2 - Math.PI / 2;
  ctx.lineCap = 'round'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a1) * r * 0.5, y + Math.sin(a1) * r * 0.5); ctx.stroke();
  ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a2) * r * 0.8, y + Math.sin(a2) * r * 0.8); ctx.stroke();
}
function tray(ctx, x, y) {
  ctx.fillStyle = '#c0c4cc'; ctx.strokeStyle = COL.ink; ctx.lineWidth = 3; ctx.fillRect(x - 50, y, 100, 10); ctx.strokeRect(x - 50, y, 100, 10);
  for (let i = 0; i < 4; i++) { ctx.fillStyle = ['#3fa9f5', '#f6c500', '#3fa9f5', '#e84a4a'][i]; ctx.fillRect(x - 40 + i * 22, y - 34, 14, 34); ctx.strokeRect(x - 40 + i * 22, y - 34, 14, 34); }
}

// =============== TITLE ===============
function sTitle(ctx, t) {
  drawBackdrop(ctx, t, { cheer: 0.4 });
  const k = prog(0.2, 1.0, t);
  ctx.save(); ctx.translate(960, 210); ctx.scale(lerp(0.3, 1, Ease.back(k)), lerp(0.3, 1, Ease.back(k)));
  ctx.textAlign = 'center';
  ctx.font = font(900, 180, F_TITLE); ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillText('BABAR AZAM', 8, 48);
  textOutlined(ctx, 'BABAR AZAM', 0, 40, COL.red, '#fff', 18);
  const kk = Ease.back(prog(T.elegant, T.elegant + 0.4, t));
  if (kk > 0) { ctx.save(); ctx.translate(0, 112); ctx.scale(kk, kk); ctx.font = font(900, 64, F_TITLE); textOutlined(ctx, 'PURE ELEGANCE', 0, 24, '#0b6b3a', '#fff', 12); ctx.restore(); }
  ctx.restore();
  const sk = prog(T.today, T.today + 0.9, t);
  if (sk > 0) {
    ctx.save(); ctx.font = font(400, 50, F_HAND); ctx.textAlign = 'center';
    const tw = ctx.measureText('greatest moments, as attempted by Gary').width;
    ctx.beginPath(); ctx.rect(960 - tw / 2 - 10, 355, (tw + 20) * sk, 80); ctx.clip();
    textOutlined(ctx, 'greatest moments, as attempted by Gary', 960, 405, '#2b4a8a', '#fff', 8);
    ctx.restore();
  }
  drawPerson(ctx, 1600, GY, -1, breathe(follow, t, 0.8), 'babar');
  for (let i = 0; i < 5; i++) { const a = t * 1.5 + i * 1.26; ctx.fillStyle = '#fff6b0'; ctx.beginPath(); ctx.arc(1600 + Math.cos(a) * 120, GY - 260 + Math.sin(a) * 120, 5, 0, 7); ctx.fill(); }
  nameTag(ctx, t, T.title + 0.4, T.n5, 1600, GY - 460, 'BABAR AZAM');
  if (t > T.today - 0.3) {
    const walkEnd = T.today + 1.4;
    const x = lerp(-120, 560, Ease.out(prog(T.today - 0.3, walkEnd, t)));
    let g;
    if (t < walkEnd) g = withBat(cyclePose(x + 120, { A: 26, lift: 16, lean: 3, hipY: -158, arm: 14 }), 70);
    else if (t < T.bad) g = breathe(mix(P.stand, { bat: { a: 20 }, grip: { x: 30, y: -150 }, face: { mouth: 'smile', eye: 'open', look: 0.8 } }, 1), t, 1.5);
    else { const w = Math.sin(t * 7) * 14; g = mix(follow, { lean: 16 + w, fB: { x: -60, y: -90 }, face: { mouth: 'open', eye: 'wide', brow: -0.6, look: 0.6 } }, 1); }
    if (!g.face) g.face = { mouth: 'smile', eye: 'open', look: 0.8 };
    drawPerson(ctx, x, GY, 1, g, 'gary', 1, { groundY: GY });
    if (t > T.bad) label(ctx, t, T.bad, 999, x, GY + 70, 'NOT ELEGANT', COL.red, 34);
  }
}

// =============== #5 THE COVER DRIVE ===============
const S5 = { Tr: 16.15, Tc: 16.75 }; S5.bowl = mkBowler(S5.Tr - 0.3, 290, 640);
const s5Ball = pathOf([[S5.Tr, REL.x, REL.y], [S5.Tr + 0.32, 1250, GY - 6], [S5.Tc, 1450, GY - 60], [S5.Tc + 1.6, -120, GY - 6, 4]]);
function s5A(ctx, t) {
  const b = t < S5.Tc - 0.35 ? stanceIdle(t) : track(t, [[S5.Tc - 0.35, P.stance], [S5.Tc - 0.15, P.backlift, 'out'], [S5.Tc, drive, 'in'], [S5.Tc + 0.4, follow, 'out']]);
  scene(ctx, t, { bowl: S5.bowl, ball: s5Ball, batter: t > S5.Tc + 0.4 ? breathe(follow, t, 0.6) : b, cheer: t > S5.Tc ? 0.9 : 0.3, ump: t > 18.6 ? P_UMP_FOUR : null, after: tt => breathe(mix(P.stand, { face: { mouth: 'o', look: -0.6 } }, 1), tt) });
  if (t > S5.Tc + 0.4) for (let i = 0; i < 6; i++) { const a = t * 1.5 + i * 1.05; ctx.fillStyle = '#fff6b0'; ctx.beginPath(); ctx.arc(GARY_X + Math.cos(a) * 130, GY - 260 + Math.sin(a) * 120, 5, 0, 7); ctx.fill(); }
  famousCard(ctx, t, 13.6, 15.4, 'THE COVER DRIVE', "Babar's signature shot");
  if (t > 15.54) label(ctx, t, 15.54, T.n5gary, 1250, 440, 'HEAD STILL ✓', '#0b6b3a', 40);
  if (t > 16.19) label(ctx, t, 16.19, T.n5gary, 1250, 500, 'FRONT FOOT OUT ✓', '#0b6b3a', 40);
  if (t > 18.6) bigWord(ctx, t, 18.6, T.n5gary + 0.2, 760, 330, 'FOUR!', COL.red, 130);
  nameTag(ctx, t, T.n5 + 0.3, 13.5, GARY_X, GY - 440, 'BABAR AZAM');
  hud(ctx, t, '#5', 'THE COVER DRIVE', T.n5);
}
const G5 = { Tr: 21.75, Tc: 22.35, land: 23.4 }; G5.bowl = mkBowler(G5.Tr - 0.3, 290, 640);
function s5B(ctx, t) {
  let b;
  if (t < G5.Tc - 0.35) b = stanceIdle(t);
  else if (t < G5.Tc + 0.4) b = track(t, [[G5.Tc - 0.35, P.stance], [G5.Tc - 0.15, P.backlift, 'out'], [G5.Tc, drive, 'in'], [G5.Tc + 0.4, follow, 'out']]);
  else { b = mix(follow, { face: { mouth: 'o', eye: 'wide', brow: -0.6, look: -0.4, lookY: 0.6 } }, 1); delete b.bat; delete b.grip; }
  scene(ctx, t, { bowl: G5.bowl, batter: b, batLook: 'gary', cheer: 0.05, after: tt => breathe(mix(P.stand, { face: { mouth: 'grin', look: 0.8 } }, 1), tt) });
  if (t > G5.Tc) {
    const u = prog(G5.Tc, G5.land, t);
    const x = lerp(GARY_X - 40, 700, u), y = t < G5.land ? GY - 300 - Math.sin(u * Math.PI) * 300 + u * 280 : GY - 20;
    looseBat(ctx, x, y, t < G5.land ? t * 14 : 1.5);
    if (t > G5.land) impactBurst(ctx, t, G5.land, 700, GY - 20, 0.7);
  }
  // the ball: straight past the bat into the keeper's gloves, then dropped at Gary's feet
  if (t > G5.Tr && t < G5.Tc + 1.6) drawBallPath(ctx, t, pathOf([[G5.Tr, REL.x, REL.y], [G5.Tr + 0.32, 1250, GY - 6], [G5.Tc + 0.1, 1640, GY - 70], [G5.Tc + 0.5, 1730, GY - 110], [G5.Tc + 1.1, 1600, GY - 8, 20]], true), { trail: 8 });
  if (t > T.n5bat) label(ctx, t, T.n5bat, 999, 700, GY + 70, 'BAT: AT COVER', COL.red, 36);
  if (t > T.n5ball) { bigWord(ctx, t, T.n5ball, 999, 1060, 400, 'BALL: STILL HERE', COL.red, 90); ctx.strokeStyle = COL.red; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(1600, GY - 8, 30, 0, 7); ctx.stroke(); }
  turnBanner(ctx, t, T.n5gary);
  hud(ctx, t, '#5', 'THE COVER DRIVE', T.n5);
}

// =============== #4 NUMBER ONE ===============
function s4A(ctx, t) {
  drawBackdrop(ctx, t, { cheer: 0.5 });
  const BX = 900, BY = 190, BW = 820, RH = 90;
  board(ctx, BX, BY, BW, 330, 'ICC ODI BATTING RANKINGS');
  const sw = Ease.inOut(prog(32.2, 33.4, t));
  const rows = [['B. AZAM', '#0b6b3a', lerp(1, 0, sw)], ['V. KOHLI', '#1f6fd1', lerp(0, 1, sw)]];
  rows.forEach(([nm, col, slot]) => {
    const y = BY + 90 + slot * (RH + 20);
    ctx.fillStyle = col; rrect(ctx, BX + 30, y, BW - 60, RH, 12); ctx.fill(); ctx.strokeStyle = COL.ink; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.font = font(900, 46, F_TITLE); ctx.textAlign = 'left'; ctx.fillText(`${slot < 0.5 ? 1 : 2}.  ${nm}`, BX + 60, y + 62);
  });
  if (t > 33.5) { const s = popScale(t, 33.5, 999, 0.3, 0.2); ctx.save(); ctx.translate(BX + BW - 90, BY + 135); ctx.scale(s, s); ctx.font = font(900, 70, F_TITLE); textOutlined(ctx, '👑', 0, 20, '#fff', COL.ink, 0); ctx.restore(); }
  const pp = t > 33.5 ? celebrate(t) : breathe(mix(P.stand, { bat: { a: 20 }, grip: { x: 30, y: -150 }, face: { mouth: 'smile', look: 0.8 } }, 1), t);
  if (t > 33.5) { pp.bat = { a: 176 }; pp.grip = { x: 18, y: -350 }; }
  drawPerson(ctx, 480, GY, 1, pp, 'babar');
  famousCard(ctx, t, 29.6, 31.6, 'APRIL 2021', 'ICC ODI batting rankings');
  if (t > 36.08) label(ctx, t, 36.08, T.n4gary, BX + BW / 2, BY + 390, "KOHLI'S RUN AT No.1:", '#1b3f8f', 40);
  if (t > 39.0) bigWord(ctx, t, 39.0, T.n4gary + 0.2, BX + BW / 2, BY + 480, '1,258 DAYS', COL.red, 90);
  nameTag(ctx, t, T.n4 + 0.3, 29.5, 480, GY - 440, 'BABAR AZAM');
  hud(ctx, t, '#4', 'NUMBER ONE', T.n4);
}
function s4B(ctx, t) {
  drawBackdrop(ctx, t, { cheer: 0.05 });
  const BX = 900, BY = 120, BW = 700;
  board(ctx, BX, BY, BW, 700, "GARY'S CLUB · TEAM SHEET");
  const names = ['PATEL', 'SMITH', 'NAIDOO', 'KHAN', 'JONES', 'DLAMINI', 'BROWN', 'SINGH', 'VAN WYK', 'ALI', 'MOKOENA'];
  ctx.font = font(900, 32, F_TITLE); ctx.textAlign = 'left';
  names.forEach((nm, i) => { ctx.fillStyle = '#e8ecf4'; ctx.fillText(`${i + 1}. ${nm}`, BX + 60 + (i > 5 ? 330 : 0), BY + 120 + (i % 6) * 56); });
  if (t > T.n4twelve) {
    const s = popScale(t, T.n4twelve, 999, 0.3, 0.2);
    ctx.save(); ctx.translate(BX + BW / 2, BY + 500); ctx.scale(s, s); ctx.fillStyle = COL.yellow; rrect(ctx, -260, -40, 520, 80, 14); ctx.fill(); ctx.strokeStyle = COL.ink; ctx.lineWidth = 4; ctx.stroke();
    ctx.fillStyle = COL.ink; ctx.font = font(900, 44, F_TITLE); ctx.textAlign = 'center'; ctx.fillText('12. GARY (DRINKS)', 0, 16); ctx.restore();
  }
  if (t > T.n4team) bigWord(ctx, t, T.n4team, 999, BX + BW / 2, BY + 630, 'TEAM OF 11', COL.red, 80);
  const g = breathe(mix(P.stand, { hF: { x: 60, y: -170 }, hB: { x: 50, y: -168 }, eF: 1, eB: 1, face: { mouth: t > T.n4twelve ? 'frown' : 'smile', eye: 'open', brow: t > T.n4twelve ? -0.6 : 0.2, look: 0.8 } }, 1), t, 1.5);
  drawPerson(ctx, 480, GY, 1, g, 'garyField');
  const hp = personPoint(480, GY, 1, 1, g, 'hF'); tray(ctx, hp.x, hp.y - 4);
  turnBanner(ctx, t, T.n4gary);
  hud(ctx, t, '#4', 'NUMBER ONE', T.n4);
}

// =============== #3 196 ===============
const M3 = { s: 57.6, e: 63.3, per: 0.57 };
function s3A(ctx, t) {
  const inM = t > M3.s && t < M3.e, saved = t > T.n3s + 12.4;
  let b = stanceIdle(t), ball = null;
  if (inM) {
    const i = Math.floor((t - M3.s) / M3.per), t0 = M3.s + i * M3.per, u = (t - t0) / M3.per;
    b = i % 3 === 2 ? track(u, [[0, P.stance], [0.35, P.backlift, 'out'], [0.5, drive, 'in'], [0.8, follow, 'out'], [1, P.stance]]) : track(u, [[0, P.stance], [0.45, P.stance], [0.6, block, 'out'], [1, P.stance]]);
    ball = i % 3 === 2 ? pathOf([[t0, 300, GY - 300], [t0 + 0.5 * M3.per, 1440, GY - 50], [t0 + 1.4 * M3.per, -100, GY - 6, 4]]) : pathOf([[t0, 300, GY - 300], [t0 + 0.6 * M3.per, 1440, GY - 40], [t0 + M3.per, 1360, GY - 6, 10]]);
  } else if (t >= 64.49) b = breathe(mix(P.celebrate, { bat: { a: 176 }, grip: { x: 18, y: -350 } }, 1), t, 2);
  scene(ctx, t, { batter: b, batLook: 'babarTest', keepLook: 'ausKeeper', slipLook: 'warne', cheer: t > 64.49 ? 1 : 0.4 });
  if (ball) drawBallPath(ctx, t, ball, { trail: 6 });
  if (inM) pill(ctx, t, M3.s, M3.e, 960, 610, '⏩  FAST FORWARD');
  famousCard(ctx, t, 52.0, 54.4, 'KARACHI, 2022', 'Test v Australia, 4th innings');
  if (t > 54.59 && t < 57.6) label(ctx, t, 54.59, 57.6, 960, 400, 'TARGET: 506 · NEED A MIRACLE', COL.red, 44);
  const hrs = 10 + 7 / 60;
  const h = Math.min(hrs, hrs * prog(M3.s, M3.e, t));
  if (t > 57.6) { const s = popScale(t, 57.6, T.n3gary + 0.1, 0.3, 0.2); if (s > 0) { ctx.save(); ctx.translate(700, 330); ctx.scale(s, s); clockFace(ctx, 0, 0, 70, h + 10); ctx.restore(); label(ctx, t, 57.6, T.n3gary, 700, 450, `BATTED: ${Math.floor(h)}h ${Math.round((h % 1) * 60)}m`, COL.ink, 38); } }
  const balls = Math.min(425, Math.round(425 * prog(M3.s, 60.2, t)));
  const runs = Math.min(196, Math.round(196 * Ease.inOut(prog(M3.s, 63.3, t))));
  if (t > 57.6) scoreboard(ctx, t, 57.6, T.n3gary + 0.1, 1460, 150, 'B. AZAM', [['RUNS', String(runs), runs >= 196 ? COL.yellow : '#fff'], ['BALLS', String(balls), '#fff']], { w: 440, rh: 60 });
  if (t > 64.49) bigWord(ctx, t, 64.49, T.n3gary + 0.2, 1000, 520, 'TEST SAVED!', COL.red, 100);
  nameTag(ctx, t, T.n3 + 0.3, 51.9, GARY_X, GY - 440, 'BABAR AZAM');
  hud(ctx, t, '#3', '196', T.n3);
}
function s3B(ctx, t) {
  const night = clamp(prog(66.8, 69.6, t));
  drawBackdrop(ctx, t, { cheer: 0.0 });
  ctx.fillStyle = `rgba(10,18,48,${0.5 * night})`; ctx.fillRect(0, 0, W, H);
  const h = lerp(9, 19, prog(66.4, 69.7, t));
  ctx.save(); ctx.translate(1280, 440); clockFace(ctx, 0, 0, 110, h); ctx.restore();
  label(ctx, t, 66.4, 999, 1280, 610, `${Math.floor(h)}:${String(Math.floor((h % 1) * 60)).padStart(2, '0')}`, COL.yellow, 50);
  const wig = Math.sin(t * 9);
  const g = mix(sitDown, { fF: { x: 90, y: -60 + wig * 20 }, hF: { x: 90, y: -80 + wig * 20 }, hB: { x: 70, y: -70 - wig * 16 }, eF: -1, eB: -1, face: { mouth: 'open', eye: 'open', brow: -0.6, look: 0.8, lookY: 0.6 } }, 1);
  drawPerson(ctx, 560, GY, 1, g, 'garyField', 1, { groundY: GY });
  // a pad that won't go on
  ctx.save(); ctx.translate(560 + 100, GY - 80 + wig * 20); ctx.rotate(0.5 + wig * 0.3); ctx.fillStyle = '#f4f4f0'; ctx.strokeStyle = COL.ink; ctx.lineWidth = 3; rrect(ctx, -20, -60, 40, 120, 12); ctx.fill(); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.translate(360, GY - 12); ctx.fillStyle = '#f4f4f0'; ctx.strokeStyle = COL.ink; ctx.lineWidth = 3; rrect(ctx, -60, -20, 120, 40, 12); ctx.fill(); ctx.stroke(); ctx.restore();
  if (t > T.n3pads) label(ctx, t, T.n3pads, 999, 560, GY + 70, 'PADS ON: 0 OF 2', COL.red, 36);
  if (t > T.n3pads + 0.5) bigWord(ctx, t, T.n3pads + 0.5, 999, 1280, 200, 'CLOSE OF PLAY', COL.red, 90);
  turnBanner(ctx, t, T.n3gary);
  hud(ctx, t, '#3', '196', T.n3, { dark: true });
}

// =============== #2 FIVE THOUSAND ===============
const S2 = { Tr: 76.7, Tc: 77.25 }; S2.bowl = mkBowler(S2.Tr - 0.3, 290, 640);
const s2Ball = pathOf([[S2.Tr, REL.x, REL.y], [S2.Tr + 0.3, 1250, GY - 6], [S2.Tc, 1450, GY - 60], [S2.Tc + 1.6, -120, GY - 6, 4]]);
function s2A(ctx, t) {
  const b = t < S2.Tc - 0.35 ? stanceIdle(t) : t < 78.6 ? track(t, [[S2.Tc - 0.35, P.stance], [S2.Tc - 0.15, P.backlift, 'out'], [S2.Tc, drive, 'in'], [S2.Tc + 0.4, follow, 'out']]) : breathe(mix(P.celebrate, { bat: { a: 176 }, grip: { x: 18, y: -350 } }, 1), t, 2);
  scene(ctx, t, { bowl: S2.bowl, ball: s2Ball, batter: b, bowlerLook: 'nzBat', keepLook: 'nzBat', slipLook: 'nzBat', cheer: t > S2.Tc ? 0.9 : 0.3 });
  famousCard(ctx, t, 74.2, 76.2, 'KARACHI, 2023', 'ODI v New Zealand');
  if (t > 76.2) scoreboard(ctx, t, 76.2, 79.0, 1460, 150, 'ODI RUNS', [['', t > S2.Tc ? '5,000' : '4,996', t > S2.Tc ? COL.yellow : '#fff']], { w: 380, rh: 90 });
  if (t > 79.0) {
    const k = Ease.out3(prog(79.0, 80.2, t)), x0 = 520, full = 900;
    label(ctx, t, 79.0, T.n2gary, x0 + 400, 300, 'INNINGS TO 5,000 ODI RUNS', COL.ink, 36);
    [['B. AZAM', 97, '#0b6b3a'], ['H. AMLA', 101, '#7d8796'], ['V. RICHARDS', 114, '#7d8796'], ['V. KOHLI', 114, '#7d8796']].forEach(([nm, v, col], i) => {
      const y = 320 + i * 64, w = full * v / 114 * k;
      ctx.fillStyle = col; ctx.fillRect(x0, y, w, 50); ctx.strokeStyle = COL.ink; ctx.lineWidth = 3; ctx.strokeRect(x0, y, w, 50);
      ctx.font = font(900, 28, F_TITLE); ctx.fillStyle = '#fff'; ctx.textAlign = 'left'; if (k > 0.5) ctx.fillText(nm, x0 + 14, y + 35);
      ctx.fillStyle = COL.ink; if (k > 0.9) ctx.fillText(String(v), x0 + w + 12, y + 35);
    });
  }
  if (t > 81.62) bigWord(ctx, t, 81.62, T.n2gary + 0.2, 980, 640, 'FASTEST EVER', COL.red, 90);
  nameTag(ctx, t, T.n2 + 0.3, 74.1, GARY_X, GY - 440, 'BABAR AZAM');
  hud(ctx, t, '#2', '5,000', T.n2);
}
const G2 = { Tr: 83.5, Tb: 84.05, go: 84.6, gone: 85.3 }; G2.bowl = mkBowler(G2.Tr - 0.3, 290, 640);
const g2Ball = pathOf([[G2.Tr, REL.x, REL.y], [G2.Tr + 0.3, 1200, GY - 6], [G2.Tb, STUMP_G - 6, GY - 80], [G2.Tb + 0.6, 1880, GY - 8, 40]], true);
function s2B(ctx, t) {
  const batDraw = (c, tt) => {
    if (tt < G2.go) { drawPerson(c, GARY_X, GY, -1, tt < G2.Tb ? stanceIdle(tt) : mix(P.stance, { face: { mouth: 'o', eye: 'wide', brow: -0.8, look: -0.6 } }, 1), 'gary'); return; }
    if (tt > G2.gone) return;
    const x = lerp(GARY_X, -200, Ease.in(prog(G2.go, G2.gone, tt)));
    c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineWidth = 6; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(x + 60, GY - 60 - i * 50); c.lineTo(x + 260 + i * 30, GY - 60 - i * 50); c.stroke(); }
    drawPerson(c, x, GY, -1, runPose(x * 3, 30), 'gary');
  };
  scene(ctx, t, { bowl: G2.bowl, ball: g2Ball, stumps: bowledStumps(t, G2.Tb), batDraw, after: tt => tt > G2.Tb + 0.2 ? celebrate(tt) : breathe(P.stand, tt), ump: t > G2.Tb + 0.3 ? () => P.umpireOut : null, cheer: 0.2 });
  impactBurst(ctx, t, G2.Tb, STUMP_G, GY - 80, 1.1);
  if (t > G2.go) {
    const s = popScale(t, G2.go, 999, 0.3, 0.2);
    ctx.save(); ctx.translate(960, 380); ctx.scale(s, s); ctx.fillStyle = '#fff'; ctx.strokeStyle = COL.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 0, 70, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillRect(-12, -96, 24, 22); ctx.strokeRect(-12, -96, 24, 22);
    const a = -Math.PI / 2 + Math.min(t - G2.go, 0.7) * 8; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 52, Math.sin(a) * 52); ctx.stroke(); ctx.restore();
  }
  if (t > T.n2pav) bigWord(ctx, t, T.n2pav, 999, 960, 530, 'PAVILION IN 0.7s', COL.red, 90);
  turnBanner(ctx, t, T.n2gary);
  hud(ctx, t, '#2', '5,000', T.n2);
}

// =============== #1 TEN WICKETS ===============
const R1 = [96.9, 98.1, 99.3];
function s1A(ctx, t) {
  // Babar (striker, right) and Rizwan (non-striker, left) keep swapping ends
  let k = -1; R1.forEach((r, i) => { if (t >= r) k = i; });
  const runDur = 0.9, swaps = R1.filter(r => t > r + runDur).length;
  const running = k >= 0 && t < R1[k] + runDur;
  const u = running ? Ease.inOut((t - R1[k]) / runDur) : 0;
  const L = 470, R = GARY_X;
  const babarRight = (swaps % 2 === 0);
  const won = t > 100.9;
  let bx, rx, bp, rp;
  if (running) {
    const fromR = (k % 2 === 0); // Babar starts at right on even runs
    bx = fromR ? lerp(R, L, u) : lerp(L, R, u); rx = fromR ? lerp(L, R, u) : lerp(R, L, u);
    bp = runPose(bx); rp = runPose(rx);
  } else if (won) { bx = 1060; rx = 860; bp = celebrate(t); rp = celebrate(t + 0.4); bp.bat = { a: 176 }; bp.grip = { x: 18, y: -350 }; rp.bat = { a: 176 }; rp.grip = { x: 18, y: -350 }; }
  else { bx = babarRight ? R : L; rx = babarRight ? L : R; bp = babarRight ? stanceIdle(t) : stillNS(t); rp = babarRight ? stillNS(t) : stanceIdle(t); }
  const pre = R1[0] - 0.5;
  if (k < 0 && t > pre) bp = track(t, [[pre, P.stance], [pre + 0.2, P.backlift, 'out'], [pre + 0.35, drive, 'in'], [pre + 0.5, follow, 'out']]);
  fieldBase(ctx, t, won ? 1 : 0.6);
  drawStumps(ctx, STUMP_B);
  drawPerson(ctx, UMP_X, GY, 1, breathe(P.umpire, t), 'umpire');
  drawStumps(ctx, STUMP_G);
  drawPerson(ctx, 1776, GY, -1, keeperIdle(t), 'indiaKeeper');
  drawPerson(ctx, 1872, GY, -1, slipIdle(t), 'kohliCap');
  const dirOf = (x, isRunToR) => running ? (isRunToR ? 1 : -1) : (x > 960 ? -1 : 1);
  drawPerson(ctx, rx, GY, running ? (k % 2 === 0 ? 1 : -1) : (won ? 1 : (rx > 960 ? -1 : 1)), rp, 'rizwan');
  drawPerson(ctx, bx, GY, running ? (k % 2 === 0 ? -1 : 1) : (won ? -1 : (bx > 960 ? -1 : 1)), bp, 'babar');
  if (won) confetti(ctx, t);
  famousCard(ctx, t, 91.0, 93.3, 'DUBAI, 2021', 'T20 World Cup v India');
  if (t > 93.5 && t < 96.9) label(ctx, t, 93.5, 96.9, 960, 360, 'WORLD CUP RECORD v INDIA: 0 WINS', COL.red, 44);
  const runs = Math.min(152, Math.round(152 * Ease.inOut(prog(96.4, 100.6, t))));
  if (t > 96.4) scoreboard(ctx, t, 96.4, T.n1gary + 0.1, 1460, 150, 'PAKISTAN', [['SCORE', `${runs}/0`, runs >= 152 ? COL.yellow : '#fff'], ['TARGET', '152', '#fff']], { w: 400, rh: 60 });
  if (t > 97.67) { label(ctx, t, 97.67, 100.8, bx, GY - 420, 'BABAR', '#0b6b3a', 30); label(ctx, t, 97.67, 100.8, rx, GY - 420, 'RIZWAN', '#0b6b3a', 30); }
  if (t > 100.9) bigWord(ctx, t, 100.9, T.n1gary + 0.2, 900, 400, 'WON BY 10 WICKETS', COL.red, 90);
  nameTag(ctx, t, T.n1 + 0.3, 90.9, GARY_X, GY - 440, 'BABAR AZAM');
  hud(ctx, t, '#1', '10 WICKETS', T.n1);
}
function confetti(ctx, t) {
  for (let i = 0; i < 60; i++) { const r = rng(i + 31); const y = ((t - 100.9) * (90 + r() * 140) + r() * 1100) % 1150 - 60; ctx.fillStyle = ['#0b6b3a', '#9be15d', '#fff', '#f6c500'][i % 4]; ctx.save(); ctx.translate(r() * W, y); ctx.rotate(t * 3 + i); ctx.fillRect(-7, -3, 14, 6); ctx.restore(); }
}
const G1 = { hit: 104.8, cross: 105.75, arrive: 106.75, out: 107.35 };
function s1B(ctx, t) {
  const L = 470, R = GARY_X;
  let gx = R, mx = L, gp, mp, gd = -1, md = 1;
  if (t < G1.hit - 0.4) { gp = stanceIdle(t); mp = stillNS(t); }
  else if (t < G1.hit) { gp = track(t, [[G1.hit - 0.4, P.stance], [G1.hit - 0.15, P.backlift, 'out'], [G1.hit, drive, 'in']]); mp = stillNS(t); }
  else if (t < G1.cross) { const u = prog(G1.hit, G1.cross, t); gx = lerp(R, 880, u); mx = lerp(L, 1160, u); gp = runPose(gx); mp = runPose(mx); gd = -1; md = 1; }
  else if (t < G1.arrive) { const u = prog(G1.cross, G1.arrive, t); gx = lerp(880, R - 40, u); mx = lerp(1160, R + 40, u); gp = runPose(gx); mp = runPose(mx); gd = 1; md = 1; }
  else { gx = R - 40; mx = R + 40; gp = mix(P.stand, { face: { mouth: 'o', eye: 'wide', brow: -0.8, look: -0.8 } }, 1); mp = mix(P.handsOnHead, {}, 1); gd = -1; md = -1; gp = withBat(gp, 70); }
  const outNow = t > G1.out;
  fieldBase(ctx, t, 0.1);
  drawStumps(ctx, STUMP_B, outNow ? bowledStumps(t, G1.out) : {});
  drawPerson(ctx, UMP_X, GY, 1, outNow ? P.umpireOut : breathe(P.umpire, t), 'umpire');
  drawStumps(ctx, STUMP_G);
  drawPerson(ctx, 1776, GY, -1, t > G1.hit ? mix(P.stand, { hF: { x: 80, y: -250 }, eF: 1, face: { mouth: 'grin', look: -0.4 } }, 1) : keeperIdle(t), 'engKeeper');
  drawPerson(ctx, mx, GY, md, mp, 'garyMateBat');
  drawPerson(ctx, gx, GY, gd, gp, 'gary');
  if (t > G1.hit && t < G1.out + 0.3) drawBallPath(ctx, t, pathOf([[G1.hit, 1450, GY - 60], [G1.hit + 0.5, 1700, GY - 8, 20], [G1.arrive, 1760, GY - 200], [G1.out, STUMP_B + 6, GY - 80]]), { trail: 8 });
  impactBurst(ctx, t, G1.out, STUMP_B, GY - 80, 1.2);
  if (t > T.n1same) bigWord(ctx, t, T.n1same, 999, 1000, 360, 'SAME END!', COL.red, 120);
  if (t > G1.out + 0.2) label(ctx, t, G1.out + 0.2, 999, 1000, 460, 'RUN OUT · NOBODY HOME', '#1b3a8c', 44);
  turnBanner(ctx, t, T.n1gary);
  hud(ctx, t, '#1', '10 WICKETS', T.n1);
}

// =============== OUTRO ===============
function sOutro(ctx, t) {
  drawBackdrop(ctx, t, { cheer: 0.3 });
  drawPerson(ctx, 560, GY, 1, breathe(follow, t, 0.8), 'babar');
  for (let i = 0; i < 5; i++) { const a = t * 1.5 + i * 1.26; ctx.fillStyle = '#fff6b0'; ctx.beginPath(); ctx.arc(560 + Math.cos(a) * 120, GY - 260 + Math.sin(a) * 120, 5, 0, 7); ctx.fill(); }
  nameTag(ctx, t, T.outro + 0.2, 999, 560, GY - 460, 'ELEGANCE ITSELF');
  const gx = 1360;
  drawStumps(ctx, gx + 110, { s: [{ dx: -30, dy: -2, r: -70 }, { dx: 10, r: 80 }, { dx: 40, r: 60 }], b: [{ dx: -80 }, { dx: 60 }] });
  drawPerson(ctx, gx, GY, -1, breathe(mix(follow, { face: { mouth: 'smile', eye: 'closed', brow: 0.4, look: 0.6 } }, 1), t, 0.8), 'gary');
  if (t > T.gary2) label(ctx, t, T.gary2, 999, gx, GY + 70, 'OUT (ELEGANTLY)', COL.red, 36);
  if (t > T.gary2 + 0.5) nameTag(ctx, t, T.gary2 + 0.5, 999, gx, GY - 460, 'ELEGANTLY OUT', '#cfd6e4');
  drawCounter(ctx, t, 1 - prog(T.outro, T.outro + 0.4, t));
}

const OUT_TIMES = [T.n5ball, T.n4twelve, T.n3pads + 0.5, T.n2pav, G1.out];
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
