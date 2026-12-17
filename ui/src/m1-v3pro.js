// STS-S101 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// STS-S101 plugin face, v3 — the S101's own part of the line's plugin layer (ui/src/sts-pro.js): its colours (signal
// red on the screen), its Quick Controls, the engine's own numbers for what the screen draws (the
// VCO's pulse, saw and sub from its cycle count, the source mixer, the 4-pole loop, the envelope with its RC attack), the
// modulation as cables, the overlays that follow the touch and its hooks. The pages are ui/src/m1-v3.js. Mono.
var V3P = { name: 'S101', screen: '#ff6b5e', deep: '#b83a30', light: '#ffd3cc', dim: '#b0605a', led: '#ff4a3c', dimAcid: '#9a4a44', light2: '#ffd3cc' };
var V3PAGES = [['SOUND', 0], ['MOD', 2], ['PLAY', 3]], PAGES = V3PAGES;
function productTick() { eng.active = eng.amp > 0.0005 ? 1 : 0; }

var QC_DEFAULT = ['cut', 'res', 'fenv', 'ed', 'vol'], QC = QC_DEFAULT.slice();
var QC_CHOICES = ['pwv', 'sqv', 'swv', 'sblv', 'nzv', 'cut', 'res', 'fenv', 'kyb', 'ea', 'ed', 'es', 'er', 'punch', 'lrt', 'vmod', 'fmod', 'glt', 'drv', 'dbl', 'vol', 'tune'];
var QC_NAMES = { pwv: 'Pulse width', sqv: 'Pulse level', swv: 'Saw level', sblv: 'Sub level', nzv: 'Noise level', cut: 'Cutoff', res: 'Resonance', fenv: 'Filter env', kyb: 'Keyboard track', ea: 'Attack', ed: 'Decay', es: 'Sustain', er: 'Release',
  punch: 'Punch', lrt: 'LFO rate', vmod: 'VCO LFO mod', fmod: 'Filter LFO mod', glt: 'Portamento', drv: 'Drive', dbl: 'Doubling', vol: 'Volume', tune: 'Fine tune' };
var QC_GROUPS = [['Source', ['pwv', 'sqv', 'swv', 'sblv', 'nzv']], ['Filter', ['cut', 'res', 'fenv', 'kyb']], ['Envelope', ['ea', 'ed', 'es', 'er', 'punch']], ['Mod', ['lrt', 'vmod', 'fmod']], ['Play', ['glt', 'drv', 'dbl', 'tune', 'vol']]];
var V3QCLAB = { pwv: 'WIDTH', sqv: 'PULSE', swv: 'SAW', sblv: 'SUB', nzv: 'NOISE', cut: 'CUTOFF', res: 'RESONANCE', fenv: 'ENV', kyb: 'KYBD', ea: 'ATTACK', ed: 'DECAY', es: 'SUSTAIN', er: 'RELEASE', punch: 'PUNCH', lrt: 'LFO RATE', vmod: 'VCO MOD', fmod: 'VCF MOD',
  glt: 'PORTA', drv: 'DRIVE', dbl: 'DOUBLING', vol: 'VOLUME', tune: 'TUNE' };
function infoOf(k) { return INFO[k] || ''; }
function modNow(k) {
  if (k === 'cut' && eng.amp > 0.002) return Math.max(0, Math.min(100, Math.log(Math.max(20, eng.fc) / 20) / Math.LN2 / 9.6 * 100));
  if (k === 'pwv' && eng.amp > 0.002 && vals.pws !== 1) return Math.max(0, Math.min(100, (0.5 - eng.pw) / 0.48 * 100));
  return null;
}

// ---- the engine's numbers, for drawing only ----------------------------------------------------------
function s1Times() { return { a: 0.0015 * Math.pow(2667, Math.pow(vals.ea / 100, 0.6)), d: 0.003 * Math.pow(4000, Math.sqrt(vals.ed / 100)), s: Math.pow(vals.es / 100, 1.3), r: 0.003 * Math.pow(4000, Math.sqrt(vals.er / 100)) }; }
function s1Env(t) { var e = s1Times(); if (t < e.a) return Math.min(1, 1.3 * (1 - Math.exp(-1.466 * t / e.a))); return e.s + (1 - e.s) * Math.exp(-3 * (t - e.a) / e.d); }
function s1EnvG(x, w, Y) { var e = s1Times(); return v3adsrGeom(e, x, w, Y, function (u) { return Math.min(1, 1.3 * (1 - Math.exp(-1.466 * u))); }, function (u) { return Math.exp(-6.9 * u); }); }
/** the cutoff (Hz) for a note and the envelope: CUTOFF over 9.6 octaves + ENV × 8 octaves + the keyboard (from C2) */
function s1CutAt(note, env) { var o = shown.cut / 100 * 9.6 + shown.fenv / 100 * 8 * env + shown.kyb / 100 * (note - 48) / 12; return Math.max(12, Math.min(22000, 20 * Math.pow(2, o))); }
function s1K() { var r = shown.res / 100; return r < 0.8 ? 4 * r / 0.8 : 4 + 1.2 * (r - 0.8) / 0.2; }
function s1Resp(f, fc) { var k = Math.min(3.98, s1K()), x = f / fc, ar = 1 - x * x, ai = 2 * x, br = ar * ar - ai * ai + k, bi = 2 * ar * ai, d = br * br + bi * bi, g0 = 1 + k; return [g0 * br / d, -g0 * bi / d]; }
function s1Db(f, fc) { var h = s1Resp(f, fc); return 10 * Math.log(h[0] * h[0] + h[1] * h[1] + 1e-12) / Math.LN10; }
function s1Rng() { return [-12, 0, 12, 24][Math.round(vals.rng)]; }
/** the pulse's width as the engine sets it (by hand, the envelope at its top, the LFO at its middle) */
function s1Duty() { var pm = vals.pws < 0.5 ? 1 : vals.pws < 1.5 ? 1 : 0.5; return eng.amp > 0.002 && Math.round(vals.pws) !== 1 ? eng.pw : 0.5 - 0.48 * shown.pwv / 100 * pm; }
function s1Sub(c) { var m = Math.round(vals.sbm); return m === 0 ? (c % 2 === 0 ? 1 : -1) : m === 1 ? (c < 2 ? 1 : -1) : (c === 0 ? 1.5 : -0.5) * 1.1547; }
/** the source mixer over two cycles of the VCO — or four, when the sub is two octaves down (the window follows its period) */
function s1Mix(note) {
  note = Math.round(note);
  var four = Math.round(vals.sbm) > 0 && vals.sblv > 0.5, f = 440 * Math.pow(2, (note + s1Rng() + 12 * (Math.round(vals.octave) - 1) - 69) / 12), du = s1Duty();
  var key = [note, vals.rng, vals.octave, Math.round(du * 400), shown.sqv, shown.swv, shown.sblv, vals.sbm, shown.nzv].map(function (v) { return Math.round(v * 20); }).join(',');
  return v3spec('mix', key, four ? f / 2 : f, function (t, i) {
    var c = four ? t * 2 : t, a = c % 1, cy = Math.floor(c) % 4;
    return shown.swv / 100 * (2 * a - 1) * 0.5 + shown.sqv / 100 * ((a < du ? 1 : -1) - (2 * du - 1)) * 0.5 + shown.sblv / 100 * s1Sub(cy) * 0.5 + shown.nzv / 100 * v3noiseAt(i) * 0.5;
  });
}
function s1Note() { return eng.amp > 0.002 ? eng.pitch : 48; }
function s1Lead() { return eng.amp > 0.002 ? eng.fc : null; }

// ---- the modulation: the LFO and the envelope to the VCO, the pulse width, the VCF and the VCA ----------------------------------
var S1DST = ['VCO', 'PW', 'VCF', 'VCA'];
function s1Route(si, di) {
  if (si === 0) { if (di === 0) return { amt: vals.vmod / 100, on: vals.vmod > 0.4 }; if (di === 1) return { amt: vals.pwv / 100, on: Math.round(vals.pws) === 2 }; if (di === 2) return { amt: vals.fmod / 100, on: vals.fmod > 0.4 }; return null; }
  if (di === 0) return null; if (di === 1) return { amt: vals.pwv / 100, on: Math.round(vals.pws) === 0 }; if (di === 2) return { amt: vals.fenv / 100, on: vals.fenv > 0.4 }; return { amt: 1, on: vals.vcam > 0.5 };
}
function s1Ensure(k, v) { if (vals[k] < 0.5) setVal(k, v); }
function s1Link(si, di) {
  if (di === 0) s1Ensure('vmod', 20); else if (di === 1) { setVal('pws', si === 0 ? 2 : 0); s1Ensure('pwv', 50); }
  else if (di === 2) s1Ensure(si === 0 ? 'fmod' : 'fenv', 30); else setVal('vcam', 1);
  return null;
}
function s1Cut(si, di) { if (di === 0) setVal('vmod', 0); else if (di === 1) setVal('pws', 1); else if (di === 2) setVal(si === 0 ? 'fmod' : 'fenv', 0); else setVal('vcam', 0); }
function s1CablesCfg() {
  return { src: [['LFO', LFO_WAVES[Math.round(vals.lwv)] + ' · ' + (vals.lsy > 0.5 ? LFO_DIVS[Math.round(vals.ldv)] : fmt('lrt', vals.lrt)), eng.amp > 0.0005 ? Math.max(-1, Math.min(1, eng.lfo)) : null], ['ENV', '', null]],
    dst: S1DST, route: s1Route, link: s1Link, cut: s1Cut, why: function (si) { return si === 0 ? 'reaches the VCO, the pulse width and the VCF' : 'reaches the pulse width, the VCF and the VCA'; } };
}

// ---- the overlays that follow the touch -----------------------------------------------------------------------------------
function v3ProductTouchKind(k) { if (/^(cut|res|fenv|kyb)$/.test(k)) return 'filter'; if (/^(ea|ed|es|er)$/.test(k)) return 'env2'; if (/^(pwv|sqv|swv|sblv|nzv)$/.test(k)) return 'osc'; return 'readout'; }
function v3ProductTouch(tc, H) {
  var k = tc.key, kind = tc.kind, note = s1Note(), i;
  if (kind === 'filter') {
    v3ftouch(H, s1Db, s1CutAt(note, 0), shown.fenv > 0.5 ? s1CutAt(note, 1) : null, s1Lead(), 'VCF',
      [['cut', 'CUT', fmt('cut', vals.cut)], ['res', 'RES', fmt('res', vals.res)], ['fenv', 'ENV', fmt('fenv', vals.fenv)], ['kyb', 'KYBD', fmt('kyb', vals.kyb)]]);
    return true;
  }
  if (kind === 'env2') {
    var ks = ['ea', 'ed', 'es', 'er'], st = 'adsr'.charAt(ks.indexOf(k)), x = H.x0 + 70, w = H.w0 - 140, y = H.y0 + 68, h = 108, Y = function (l) { return y + h - (h - 6) * l - 3; }, G = s1EnvG(x, w, Y);
    v3envTouch(H, G, st, v3adsrLab(G, st, Y, x), eng.amp > 0.002 ? eng.env : null, 'ENV', ks.map(function (q, j) { return [q, 'ADSR'.charAt(j), fmt(q, vals[q])]; }));
    return true;
  }
  if (kind === 'osc') {
    var S = s1Mix(note), ow = [], ox = H.x0 + 120, ow0 = H.w0 - 240, oy = H.y0 + 66, oh = 112;
    hline(ox, ox + ow0, oy + oh / 2, V3C.amber, 0.2);
    for (i = 0; i < V3N; i++) ow.push([ox + ow0 * i / (V3N - 1), oy + oh / 2 - (oh / 2 - 6) * S.wave[i] / Math.max(0.2, S.peak)]);
    v3path(ow); glowOn(V3C.amber, 6, 0.8); rgba(V3C.amber, 1); g.set_line_width(2.2); g.set_line_join('round'); g.stroke(); glowOff();
    H.head('SOURCE MIXER'); H.legend([['pwv', 'PW', fmt('pwv', vals.pwv)], ['sqv', 'PULSE', fmt('sqv', vals.sqv)], ['swv', 'SAW', fmt('swv', vals.swv)], ['sblv', 'SUB', fmt('sblv', vals.sblv)], ['nzv', 'NOISE', fmt('nzv', vals.nzv)]]);
    return true;
  }
  return false;
}

// ---- hooks ----------------------------------------------------------------------------------------------------------------
function productPage() { if (page === 0) v3Page(s1SoundScreen, s1SoundDeck); else if (page === 2) v3Page(s1ModScreen, s1ModDeck); else v3Page(s1PlayScreen, s1PlayDeck); }
function productPanelOpen() { return false; }
function productClick(r, x, y, cmd, sh) { if (r.kind === 'fscr') return v3fscrClick(x, y, r, 'cut', 'res'); if (r.kind === 'mnode' || r.kind === 'mcable') return v3cableClick(r, x, y); return false; }
function productDrag(x, y, but, cmd, sh) { if (drag.id === 'fscr') return v3fscrDrag(x, y, but, sh); if (drag.id === 'mlink') return v3cableDrag(x, y, but); return false; }
function productTip(id) {
  if (id.indexOf('bt:') === 0) return [{ 0: 'SOUND', 2: 'MOD', 3: 'PLAY' }[+id.slice(3)], { 0: 'The VCO, the source mixer, the VCF, the envelope and the VCA', 2: 'The LFO and the modulation: drag a source onto a destination on the screen', 3: 'Portamento, the keys, the bender, velocity and the effects' }[+id.slice(3)]];
  if (id === 'fscr') return ['Filter', 'Drag sideways for CUTOFF, up or down for RESONANCE (Shift: finer)'];
  var ct = v3cableTip(id); if (ct !== undefined) return ct;
  return undefined;
}
