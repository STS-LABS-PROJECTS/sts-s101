// STS-S101 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// STS-S101 plugin face, v3 — the pages on the line's kit:
//   SOUND — the source mixer through the 4-pole VCF as a phosphor surface, each slice at the cutoff the envelope gives that
//           far into the note; the slice the voice is at lit cyan; the filter beside it, to drag
//   MOD   — the LFO and the envelope as cables to the VCO, the pulse width, the VCF and the VCA
//   PLAY  — the voice as the engine plays it; portamento, priority, the bender, velocity and aftertouch, the effects
// Names start s1 / v3.

function s1SoundScreen() {
  var x = V3X, y = V3Y, w = V3W, note = s1Note(), S = s1Mix(note), j, live = eng.amp > 0.002;
  var on = [['sqv', 'PULSE'], ['swv', 'SAW'], ['sblv', 'SUB ' + SUB_MODES[Math.round(vals.sbm)]], ['nzv', 'NOISE']].filter(function (q) { return vals[q[0]] > 0.5; }).map(function (q) { return q[1]; });
  v3ScreenHead('VCO ' + RANGES[Math.round(vals.rng)], (on.length ? on.join(' + ') : 'SILENT') + ' · VCA ' + (vals.vcam > 0.5 ? 'ENV' : 'GATE'));
  if (V3A.headA > 0.01) {
    g.save(); if (g.set_alpha) g.set_alpha(V3A.headA);
    text('CUTOFF', x + w - 22, y + 30, F3B, 11, V3C.amber, 0.6, 1, 1.4);
    v3big(hz(20 * Math.pow(2, shown.cut / 100 * 9.6)).toUpperCase(), x + w - 22, y + 66, 32, V3C.amber, 1);
    text('RES ' + fmt('res', vals.res), x + w - 22, y + 88, F3NM, 13, V3C.amber, 0.75, 1, 0);
    if (live) { text('NOW', x + w - 22, y + 118, F3B, 11, V3C.cyan, 0.7, 1, 1.4); glowOn(V3C.cyan, 2.8, 0.8); text(noteName(eng.pitch) + ' · ' + hz(eng.fc).toUpperCase(), x + w - 22, y + 136, F3NM, 14, V3C.cyan, 1, 1, 0); glowOff(); dirty = true; }
    g.restore();
  }
  g.save(); if (g.set_alpha) g.set_alpha(1 - 0.92 * V3A.dim);
  var n = 16, e = s1Times(), T = Math.max(0.25, Math.min(6, e.a + e.d * 0.9)), fcs = [], sl = [];
  for (j = 0; j < n; j++) { var t = T * j / (n - 1); if (j === 0 && e.a < T / (n - 1)) t = e.a; fcs.push(s1CutAt(note, s1Env(t))); }
  fcs.forEach(function (fc) { sl.push(v3thru(S, function (f) { return s1Resp(f, fc); })); });
  var lead = s1Lead();
  v3surface(sl, lead ? v3nearest(fcs, lead) : -1, 1 / Math.max(0.2, S.peak), T);
  v3fgraph(x + 668, y + 66, 206, 112, s1Db, s1CutAt(note, 0), shown.fenv > 0.5 ? s1CutAt(note, 1) : null, lead, { drag: true });
  g.restore();
}
function s1SoundDeck() {
  var T0 = V3TOP, note = s1Note();
  // VCO: range, octave, the pulse's width and its source, fine tune, stretch
  v3title(24, 400, T0 + 12, 'VCO');
  v3seg('sw:rng', 'rng', 24, T0 + 34, 236, 30, RANGES, 4, { noLed: true }); v3seg('sw:octave', 'octave', 268, T0 + 34, 132, 30, ['L', 'M', 'H'], 4, { noLed: true });
  v3seg('sw:pws', 'pws', 24, T0 + 72, 376, 28, ['ENV', 'MANUAL', 'LFO'], 4);
  [['pwv', 'WIDTH'], ['tune', 'TUNE'], ['strch', 'STRETCH']].forEach(function (q, j) { v3knob(q[0], 24 + 376 / 3 * (j + 0.5), T0 + 154, 20, q[1], T0 + 192); });
  // SOURCE MIXER: the pulse, the saw, the sub (and its mode), noise
  v3title(440, 740, T0 + 12, 'SOURCE MIXER');
  v3seg('sw:sbm', 'sbm', 440, T0 + 34, 300, 30, SUB_MODES, 4, { noLed: true });
  [['sqv', 'PULSE'], ['swv', 'SAW'], ['sblv', 'SUB'], ['nzv', 'NOISE']].forEach(function (q, j) { v3knob(q[0], 440 + 75 * (j + 0.5), T0 + 136, 20, q[1], T0 + 176); });
  // VCF
  v3title(780, 974, T0 + 12, 'VCF'); v3lcd(986, T0 - 2, 90, 26);
  v3fgraph(990, T0 + 1, 82, 20, s1Db, s1CutAt(note, 0), null, s1Lead(), { small: true });
  v3knob('cut', 840, T0 + 100, 32, 'CUTOFF', T0 + 158); v3knob('res', 960, T0 + 74, 19, 'RESONANCE', T0 + 108); v3knob('fenv', 1040, T0 + 74, 19, 'ENV', T0 + 108);
  v3knob('kyb', 1000, T0 + 166, 17, 'KYBD', T0 + 198);
  // the envelope, the VCA, the output stage
  var EY = V3EY;
  v3title(24, 600, EY + 6, 'ENV'); v3seg('sw:envm', 'envm', 300, EY - 10, 300, 24, ['LFO', 'GATE', 'GATE+TRIG'], 3, { noLed: true });
  v3lcd(24, EY + 20, 360, 62); var ex = 36, ew = 336, ey = EY + 27, eh = 48, Y = function (l) { return ey + eh - (eh - 4) * l - 2; };
  v3envLcd(s1EnvG(ex, ew, Y), ex, ey, ew, eh, eng.amp > 0.002 ? eng.env : null);
  [['ea', 'ATTACK'], ['ed', 'DECAY'], ['es', 'SUSTAIN'], ['er', 'RELEASE']].forEach(function (q, j) { v3knob(q[0], 24 + 90 * (j + 0.5), EY + 114, 16, q[1], EY + 148); });
  v3knob('punch', 500, EY + 70, 24, 'PUNCH', EY + 112);
  v3title(640, 800, EY + 6, 'VCA');
  v3seg('sw:vcam', 'vcam', 640, EY + 20, 160, 32, ['GATE', 'ENV'], 4);
  v3title(840, 1076, EY + 6, 'OUTPUT');
  [['drv', 'DRIVE'], ['dbl', 'DOUBLING'], ['vol', 'VOLUME']].forEach(function (q, j) { v3knob(q[0], 840 + 236 / 3 * (j + 0.5), EY + 96, 20, q[1], EY + 140); });
}

function s1ModScreen() {
  var x = V3X, y = V3Y, w = V3W, nr = 0; for (var si = 0; si < 2; si++) for (var di = 0; di < 4; di++) { var q = s1Route(si, di); if (q && q.on) nr++; }
  v3ScreenHead(nr ? nr + (nr > 1 ? ' ROUTES' : ' ROUTE') : 'NO ROUTES', 'LFO ' + LFO_WAVES[Math.round(vals.lwv)] + (vals.lsy > 0.5 ? ' · WITH THE HOST' : ''));
  if (V3A.headA > 0.01) { g.save(); if (g.set_alpha) g.set_alpha(V3A.headA); text('LFO', x + w - 22, y + 30, F3B, 11, V3C.amber, 0.6, 1, 1.4); v3big(vals.lsy > 0.5 ? LFO_DIVS[Math.round(vals.ldv)] : fmt('lrt', vals.lrt).toUpperCase(), x + w - 22, y + 62, 26, V3C.amber, 1); g.restore(); }
  v3cables(s1CablesCfg());
}
function s1LfoShape(p) { var wv = Math.round(vals.lwv); return wv === 0 ? 1 - 4 * Math.abs(p - 0.5) : wv === 1 ? (p < 0.5 ? 1 : -1) : wv === 2 ? v3noiseAt(Math.floor(p * 6) + 2) * 0.9 : v3noiseAt(Math.floor(p * 160)) * 0.9; }
function s1ModDeck() {
  var T0 = V3TOP;
  // LFO: its wave, the shape and where it is now, its rate (or a division of the host's bar)
  v3title(24, 600, T0 + 12, 'LFO');
  v3seg('sw:lwv', 'lwv', 24, T0 + 34, 360, 30, LFO_WAVES, 4);
  v3seg('sw:lsy', 'lsy', 392, T0 + 34, 208, 30, ['FREE', 'HOST'], 4);
  var lx = 24, lw = 260, ly = T0 + 76, lh = 128, mid = ly + lh / 2, pts = [];
  v3lcd(lx, ly, lw, lh); hline(lx + 8, lx + lw - 8, mid, V3C.amber, 0.18);
  for (var k = 0; k <= 160; k++) pts.push([lx + 12 + (lw - 34) * k / 160, mid - (lh / 2 - 14) * s1LfoShape((k / 160 * 2) % 1)]);
  v3path(pts); glowOn(V3C.amber, 2.8, 0.85); rgba(V3C.amber, 1); g.set_line_width(1.6); g.stroke(); glowOff();
  if (eng.amp > 0.0005) { v3circle(lx + lw - 12, mid - (lh / 2 - 14) * Math.max(-1, Math.min(1, eng.lfo)), 4); glowOn(V3C.cyan, 4, 0.9); rgba(V3C.cyan, 1); g.fill(); glowOff(); dirty = true; }
  v3knob('lrt', 360, T0 + 132, 28, 'RATE', T0 + 186, { dim: vals.lsy > 0.5 });
  g.save(); if (vals.lsy < 0.5 && g.set_alpha) g.set_alpha(0.45); v3stepper('ldv', 'ldv', 440, T0 + 118, 160, 32, LFO_DIVS, LFO_DIVS); text('DIVISION', 520, T0 + 186, F3S, 11, V3C.label, 1, 0.5, 0.9); g.restore();
  // the LFO's depth on the VCO and the VCF
  v3title(640, 1076, T0 + 12, 'LFO DEPTH');
  v3knob('vmod', 750, T0 + 112, 30, 'VCO', T0 + 170); v3knob('fmod', 960, T0 + 112, 30, 'VCF', T0 + 170);
  // the bender and the wheel; velocity and aftertouch
  var EY = V3EY;
  v3title(24, 480, EY + 6, 'BENDER · WHEEL');
  [['bendv', 'BEND VCO'], ['bendf', 'BEND VCF'], ['wrange', 'WHEEL']].forEach(function (q, j) { v3knob(q[0], 24 + 456 / 3 * (j + 0.5), EY + 92, 24, q[1], EY + 140); });
  v3title(520, 1076, EY + 6, 'VELOCITY · AFTERTOUCH');
  [['velf', 'VEL › VCF'], ['vela', 'VEL › VCA'], ['atf', 'AT › VCF'], ['ata', 'AT › VCA']].forEach(function (q, j) { v3knob(q[0], 520 + 556 / 4 * (j + 0.5), EY + 92, 22, q[1], EY + 140); });
}

function s1PlayScreen() {
  var x = V3X, y = V3Y, w = V3W, live = eng.amp > 0.002;
  v3ScreenHead(live ? noteName(eng.pitch) : 'IDLE', 'PORTAMENTO ' + spec.glm.e[Math.round(vals.glm)].toUpperCase() + ' · PRIORITY ' + spec.prio.e[Math.round(vals.prio)].toUpperCase());
  var sx = x + 22, sy = y + 52, sw = w - 260, sh = 180, my = sy + sh / 2; rr(sx + 0.5, sy + 0.5, sw - 1, sh - 1, 3); rgba(live ? V3C.cyan : V3C.amber, live ? 0.4 : 0.14); g.set_line_width(1); g.stroke(); hline(sx + 8, sx + sw - 8, my, V3C.amber, 0.12);
  if (scope.length && live) {
    var period = (eng.fs || 48000) / (440 * Math.pow(2, (eng.pitch - 69) / 12)), n = Math.min(scope.length - 2, Math.max(64, Math.round(period * 2))), st = scope.length - n - 1, pk = 0.05, j, pts = [];
    while (st > 1 && !(scope[st - 1] < 0 && scope[st] >= 0)) st--;
    for (j = 0; j < n; j++) pk = Math.max(pk, Math.abs(scope[st + j]));
    for (j = 0; j < n; j++) pts.push([sx + 12 + (sw - 24) * j / (n - 1), my - (scope[st + j] / pk) * (sh * 0.4)]);
    v3path(pts); glowOn(V3C.cyan, 5, 0.85); rgba(V3C.cyan, 1); g.set_line_width(2); g.set_line_join('round'); g.stroke(); glowOff(); dirty = true;
  } else text('PLAY A NOTE', sx + sw / 2, my + 5, F3B, 13, V3C.amber, 0.5, 0.5, 2);
  var mx = x + w - 214; [['ENV', eng.env], ['VCA', eng.amp]].forEach(function (q, i) {
    var bx = mx + i * 100, lv = live ? clamp01(q[1] || 0) : 0; rr(bx + 0.5, sy + 0.5, 70, sh - 1, 3); rgba(V3C.amber, 0.2); g.set_line_width(1); g.stroke();
    if (lv > 0.003) { glowOn(V3C.cyan, 4, 0.8); fillBox(bx + 22, sy + sh - 8 - (sh - 40) * lv, 26, (sh - 40) * lv, 2, V3C.cyan, 1); glowOff(); }
    text(q[0], bx + 35, sy + 18, F3B, 11, V3C.amber, 0.6, 0.5, 1.2);
  });
}
function s1PlayDeck() {
  var T0 = V3TOP;
  v3title(24, 560, T0 + 12, 'PORTAMENTO');
  v3seg('sw:glm', 'glm', 24, T0 + 34, 300, 30, ['OFF', 'AUTO', 'ON'], 4);
  v3knob('glt', 174, T0 + 140, 30, 'TIME', T0 + 196, { dim: vals.glm < 0.5 });
  v3title(600, 1076, T0 + 12, 'KEYS');
  v3seg('sw:prio', 'prio', 600, T0 + 34, 300, 30, ['LOW NOTE', 'LAST NOTE'], 4);
  var EY = V3EY;
  var mods = [[24, 300, 'CHORUS', 'choon', [['chorate', 'RATE'], ['chodepth', 'DEPTH'], ['chomix', 'MIX']]], [364, 360, 'DELAY', 'dlyon', [['dlyfb', 'FEEDBACK'], ['dlymix', 'MIX'], ['dlytone', 'TONE']]], [764, 312, 'REVERB', 'revon', [['revsize', 'SIZE'], ['revdamp', 'DAMP'], ['revmix', 'MIX']]]];
  mods.forEach(function (m) {
    var x = m[0], w = m[1], on = vals[m[3]] > 0.5;
    v3title(x, x + w, EY + 6, m[2]); v3tog(m[3], x, EY + 20, 62, 32, 'ON');
    if (m[2] === 'DELAY') { v3stepper('dlt', 'dlydiv', x + 70, EY + 20, 120, 32, spec.dlydiv.e, spec.dlydiv.e); v3tog('dlypp', x + 198, EY + 20, w - 198, 32, 'PING-PONG'); }
    m[4].forEach(function (q, j) { v3knob(q[0], x + w / 3 * (j + 0.5), EY + 114, 16, q[1], EY + 148, { dim: !on }); });
  });
}
