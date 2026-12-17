// STS-S101 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// The voice engine: written first in GenExpr for the instrument's Max for Live version and translated to C++; this is
// now its source. tools/m1-render.cpp renders it without a host (see the README).
#include "M1Gen.h"
#include <cstring>
#include <cmath>
#include <algorithm>

static inline double gx_min(double a, double b) { return a < b ? a : (b < a ? b : a); }
static inline double gx_max(double a, double b) { return a > b ? a : (b > a ? b : a); }
static inline double gx_sign(double x) { return x > 0 ? 1.0 : x < 0 ? -1.0 : x; }
static inline double gx_clamp(double x, double a, double b) { return x < a ? a : x > b ? b : x; }
static inline double gx_mix(double a, double b, double t) { return a + (b - a) * t; }
static inline double gx_fract(double x) { return x - std::floor(x); }
static inline double gx_fixdenorm(double x) { return std::fabs(x) < 1e-30 ? 0.0 : x; }
static inline double gx_fixnan(double x) { return std::isfinite(x) ? x : 0.0; }
static inline double gx_peek(const GxBuf& b, double i, double c = 0)
{
  const double fi = std::floor(i), fc = std::floor(c);
  if (!b.data || fi < 0 || fi >= b.len || fc < 0 || fc >= b.ch) return 0.0;
  return b.data[(int) fc * b.len + (int) fi];
}
static inline void gx_poke(GxBuf& b, double v, double i, double c = 0)
{
  const double fi = std::floor(i), fc = std::floor(c);
  if (!b.data || fi < 0 || fi >= b.len || fc < 0 || fc >= b.ch) return;
  b.data[(int) fc * b.len + (int) fi] = v;
}
static inline double gx_dim(const GxBuf& b) { return b.data ? b.len : 0; }
static inline double gx_channels(const GxBuf& b) { return b.data ? b.ch : 0; }

static double f_sat(double v_x)
{
return (((((v_x) > ((3.0))) ? 1.0 : 0.0)) ? ((1.0)) : (((((((v_x) < ((-(3.0)))) ? 1.0 : 0.0)) ? ((-(1.0))) : ((((v_x * (((27.0) + (v_x * v_x))))) / (((27.0) + (((9.0) * v_x) * v_x)))))))));
return 0;
}

static double f_blep(double v_t, double v_dt)
{
  double v_r = 0, v_u = 0;
v_r = (0.0);
if ((((v_t) < (v_dt)) ? 1.0 : 0.0)) {
v_u = (v_t / v_dt);
v_r = (((v_u + v_u) - (v_u * v_u)) - (1.0));
} else if ((((v_t) > (((1.0) - v_dt))) ? 1.0 : 0.0)) {
v_u = (((v_t - (1.0))) / v_dt);
v_r = ((((v_u * v_u) + v_u) + v_u) + (1.0));
}
return v_r;
return 0;
}

static double f_subval(double v_c, double v_m)
{
  double v_v = 0;
v_v = (0.0);
if ((((v_m) < ((0.5))) ? 1.0 : 0.0)) {
v_v = ((((((std::fmod(v_c, (2.0)))) < ((0.5))) ? 1.0 : 0.0)) ? ((1.0)) : ((-(1.0))));
} else if ((((v_m) < ((1.5))) ? 1.0 : 0.0)) {
v_v = (((((v_c) < ((1.5))) ? 1.0 : 0.0)) ? ((1.0)) : ((-(1.0))));
} else {
v_v = (((((v_c) < ((0.5))) ? 1.0 : 0.0)) ? ((1.5)) : ((-(0.5))));
}
return v_v;
return 0;
}

static const char* const kParamNames[63] = { "rng", "octs", "tunec", "strch", "pwv", "pws", "vmod", "swv", "sqv", "sblv", "sbm", "nzv", "cut", "res", "fenv", "fmod", "kyb", "vcam", "envm", "ea", "ed", "es", "er", "punch", "lrt", "lwv", "lsy", "ldv", "tempo", "glt", "glm", "bend", "bendv", "bendf", "wheel", "wrange", "velf", "vela", "atf", "ata", "atv", "drv", "dbl", "vol", "kn", "kv", "kt", "kg", "ks", "choon", "chorate", "chodepth", "chomix", "dlyon", "dlydiv", "dlyfb", "dlymix", "dlytone", "dlypp", "revon", "revsize", "revdamp", "revmix" };
static const double kParamMin[63] = { 0.0, -1, -1, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 20.0, 0.0, 0.0, -1, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, -INFINITY, 0.0, -INFINITY, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0 };
static const double kParamMax[63] = { 3.0, 1.0, 1.0, 1.0, 1.0, 2.0, 1.0, 1.0, 1.0, 1.0, 2.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 2.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 3.0, 1.0, 5.0, 999.0, 1.0, 2.0, 1.0, 12.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 2.0, INFINITY, 1.0, INFINITY, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 7.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0 };

M1Gen::M1Gen()
{
  s_fir.assign((size_t) 94 * 1, 0.0); b_fir.data = s_fir.data(); b_fir.len = 94; b_fir.ch = 1;
  s_dbuf.assign((size_t) 4096 * 1, 0.0); b_dbuf.data = s_dbuf.data(); b_dbuf.len = 4096; b_dbuf.ch = 1;
  s_chb.assign((size_t) 4096 * 1, 0.0); b_chb.data = s_chb.data(); b_chb.len = 4096; b_chb.ch = 1;
  s_dyl.assign((size_t) 192000 * 1, 0.0); b_dyl.data = s_dyl.data(); b_dyl.len = 192000; b_dyl.ch = 1;
  s_dyr.assign((size_t) 192000 * 1, 0.0); b_dyr.data = s_dyr.data(); b_dyr.len = 192000; b_dyr.ch = 1;
  s_rv0.assign((size_t) 8192 * 1, 0.0); b_rv0.data = s_rv0.data(); b_rv0.len = 8192; b_rv0.ch = 1;
  s_rv1.assign((size_t) 8192 * 1, 0.0); b_rv1.data = s_rv1.data(); b_rv1.len = 8192; b_rv1.ch = 1;
  s_rv2.assign((size_t) 8192 * 1, 0.0); b_rv2.data = s_rv2.data(); b_rv2.len = 8192; b_rv2.ch = 1;
  s_rv3.assign((size_t) 8192 * 1, 0.0); b_rv3.data = s_rv3.data(); b_rv3.len = 8192; b_rv3.ch = 1;
  s_apa.assign((size_t) 2048 * 1, 0.0); b_apa.data = s_apa.data(); b_apa.len = 2048; b_apa.ch = 1;
  s_apb.assign((size_t) 2048 * 1, 0.0); b_apb.data = s_apb.data(); b_apb.len = 2048; b_apb.ch = 1;
}

void M1Gen::reset(double fs)
{
  fs_ = fs; ns_ = 2463534242u;
  g_rng = 1.0;
  g_octs = 0.0;
  g_tunec = 0.0;
  g_strch = 0.0;
  g_pwv = 0.5;
  g_pws = 1.0;
  g_vmod = 0.0;
  g_swv = 1.0;
  g_sqv = 0.0;
  g_sblv = 0.0;
  g_sbm = 0.0;
  g_nzv = 0.0;
  g_cut = 0.6;
  g_res = 0.2;
  g_fenv = 0.4;
  g_fmod = 0.0;
  g_kyb = 0.5;
  g_vcam = 1.0;
  g_envm = 2.0;
  g_ea = 0.0;
  g_ed = 0.4;
  g_es = 0.4;
  g_er = 0.25;
  g_punch = 0.4;
  g_lrt = 0.5;
  g_lwv = 0.0;
  g_lsy = 0.0;
  g_ldv = 3.0;
  g_tempo = 120.0;
  g_glt = 0.3;
  g_glm = 0.0;
  g_bend = 0.0;
  g_bendv = 2.0;
  g_bendf = 0.0;
  g_wheel = 0.0;
  g_wrange = 0.3;
  g_velf = 0.0;
  g_vela = 0.0;
  g_atf = 0.0;
  g_ata = 0.0;
  g_atv = 0.0;
  g_drv = 0.0;
  g_dbl = 0.0;
  g_vol = 1.0;
  g_kn = 48.0;
  g_kv = 0.8;
  g_kt = 0.0;
  g_kg = 0.0;
  g_ks = 0.0;
  g_choon = 0.0;
  g_chorate = 0.3;
  g_chodepth = 0.45;
  g_chomix = 0.5;
  g_dlyon = 0.0;
  g_dlydiv = 4.0;
  g_dlyfb = 0.35;
  g_dlymix = 0.25;
  g_dlytone = 0.55;
  g_dlypp = 1.0;
  g_revon = 0.0;
  g_revsize = 0.45;
  g_revdamp = 0.5;
  g_revmix = 0.22;
  g_ph = 0.0;
  g_scnt = 0.0;
  g_pitch = 48.0;
  g_target = 48.0;
  g_vel = 0.8;
  g_envv = 0.0;
  g_estage = 0.0;
  g_gamp = 0.0;
  g_lastkt = 0.0;
  g_lastkg = 0.0;
  g_ntrig = 0.0;
  g_legato = 0.0;
  g_s0 = 0.0;
  g_s1 = 0.0;
  g_s2 = 0.0;
  g_s3 = 0.0;
  g_firp = 0.0;
  g_lfoph = 0.0;
  g_lfosh = 0.0;
  g_lfonz = 0.0;
  g_lastlfo = 0.0;
  g_pk = 0.0;
  g_pkenv = 0.0;
  g_dco = 0.0;
  g_dw = 0.0;
  g_dph = 0.0;
  g_scpos = 0.0;
  g_cwi = 0.0;
  g_cph = 0.0;
  g_dwi = 0.0;
  g_dtime = 24000.0;
  g_dlpl = 0.0;
  g_dlpr = 0.0;
  g_rwi = 0.0;
  g_rl0 = 0.0;
  g_rl1 = 0.0;
  g_rl2 = 0.0;
  g_rl3 = 0.0;
  g_awi = 0.0;
  g_alive = 0.0;
  std::fill(s_fir.begin(), s_fir.end(), 0.0);
  std::fill(s_dbuf.begin(), s_dbuf.end(), 0.0);
  std::fill(s_chb.begin(), s_chb.end(), 0.0);
  std::fill(s_dyl.begin(), s_dyl.end(), 0.0);
  std::fill(s_dyr.begin(), s_dyr.end(), 0.0);
  std::fill(s_rv0.begin(), s_rv0.end(), 0.0);
  std::fill(s_rv1.begin(), s_rv1.end(), 0.0);
  std::fill(s_rv2.begin(), s_rv2.end(), 0.0);
  std::fill(s_rv3.begin(), s_rv3.end(), 0.0);
  std::fill(s_apa.begin(), s_apa.end(), 0.0);
  std::fill(s_apb.begin(), s_apb.end(), 0.0);
}

const char* M1Gen::paramName(int i) { return i >= 0 && i < kNumParams ? kParamNames[i] : nullptr; }
int M1Gen::paramIndex(const char* name) const { for (int i = 0; i < kNumParams; i++) if (!std::strcmp(name, kParamNames[i])) return i; return -1; }
void M1Gen::setIndex(int i, double v)
{
  if (i < 0 || i >= kNumParams) return;
  v = v < kParamMin[i] ? kParamMin[i] : v > kParamMax[i] ? kParamMax[i] : v;   // Math.min(max, Math.max(min, v))
  switch (i) { case 0: g_rng = v; break; case 1: g_octs = v; break; case 2: g_tunec = v; break; case 3: g_strch = v; break; case 4: g_pwv = v; break; case 5: g_pws = v; break; case 6: g_vmod = v; break; case 7: g_swv = v; break; case 8: g_sqv = v; break; case 9: g_sblv = v; break; case 10: g_sbm = v; break; case 11: g_nzv = v; break; case 12: g_cut = v; break; case 13: g_res = v; break; case 14: g_fenv = v; break; case 15: g_fmod = v; break; case 16: g_kyb = v; break; case 17: g_vcam = v; break; case 18: g_envm = v; break; case 19: g_ea = v; break; case 20: g_ed = v; break; case 21: g_es = v; break; case 22: g_er = v; break; case 23: g_punch = v; break; case 24: g_lrt = v; break; case 25: g_lwv = v; break; case 26: g_lsy = v; break; case 27: g_ldv = v; break; case 28: g_tempo = v; break; case 29: g_glt = v; break; case 30: g_glm = v; break; case 31: g_bend = v; break; case 32: g_bendv = v; break; case 33: g_bendf = v; break; case 34: g_wheel = v; break; case 35: g_wrange = v; break; case 36: g_velf = v; break; case 37: g_vela = v; break; case 38: g_atf = v; break; case 39: g_ata = v; break; case 40: g_atv = v; break; case 41: g_drv = v; break; case 42: g_dbl = v; break; case 43: g_vol = v; break; case 44: g_kn = v; break; case 45: g_kv = v; break; case 46: g_kt = v; break; case 47: g_kg = v; break; case 48: g_ks = v; break; case 49: g_choon = v; break; case 50: g_chorate = v; break; case 51: g_chodepth = v; break; case 52: g_chomix = v; break; case 53: g_dlyon = v; break; case 54: g_dlydiv = v; break; case 55: g_dlyfb = v; break; case 56: g_dlymix = v; break; case 57: g_dlytone = v; break; case 58: g_dlypp = v; break; case 59: g_revon = v; break; case 60: g_revsize = v; break; case 61: g_revdamp = v; break; case 62: g_revmix = v; break; default: break; }
}
double M1Gen::getIndex(int i) const { switch (i) { case 0: return g_rng; case 1: return g_octs; case 2: return g_tunec; case 3: return g_strch; case 4: return g_pwv; case 5: return g_pws; case 6: return g_vmod; case 7: return g_swv; case 8: return g_sqv; case 9: return g_sblv; case 10: return g_sbm; case 11: return g_nzv; case 12: return g_cut; case 13: return g_res; case 14: return g_fenv; case 15: return g_fmod; case 16: return g_kyb; case 17: return g_vcam; case 18: return g_envm; case 19: return g_ea; case 20: return g_ed; case 21: return g_es; case 22: return g_er; case 23: return g_punch; case 24: return g_lrt; case 25: return g_lwv; case 26: return g_lsy; case 27: return g_ldv; case 28: return g_tempo; case 29: return g_glt; case 30: return g_glm; case 31: return g_bend; case 32: return g_bendv; case 33: return g_bendf; case 34: return g_wheel; case 35: return g_wrange; case 36: return g_velf; case 37: return g_vela; case 38: return g_atf; case 39: return g_ata; case 40: return g_atv; case 41: return g_drv; case 42: return g_dbl; case 43: return g_vol; case 44: return g_kn; case 45: return g_kv; case 46: return g_kt; case 47: return g_kg; case 48: return g_ks; case 49: return g_choon; case 50: return g_chorate; case 51: return g_chodepth; case 52: return g_chomix; case 53: return g_dlyon; case 54: return g_dlydiv; case 55: return g_dlyfb; case 56: return g_dlymix; case 57: return g_dlytone; case 58: return g_dlypp; case 59: return g_revon; case 60: return g_revsize; case 61: return g_revdamp; case 62: return g_revmix; default: return 0; } }
bool M1Gen::set(const char* name, double v) { const int i = paramIndex(name); if (i < 0) return false; setIndex(i, v); return true; }
bool M1Gen::bind(const char* name, double* data, int len, int ch)
{
  if (!std::strcmp(name, "meter")) { b_meter.data = data; b_meter.len = len; b_meter.ch = ch; return true; }
  return false;
}
GxBuf* M1Gen::data(const char* name)
{
  if (!std::strcmp(name, "fir")) return &b_fir;
  if (!std::strcmp(name, "dbuf")) return &b_dbuf;
  if (!std::strcmp(name, "chb")) return &b_chb;
  if (!std::strcmp(name, "dyl")) return &b_dyl;
  if (!std::strcmp(name, "dyr")) return &b_dyr;
  if (!std::strcmp(name, "rv0")) return &b_rv0;
  if (!std::strcmp(name, "rv1")) return &b_rv1;
  if (!std::strcmp(name, "rv2")) return &b_rv2;
  if (!std::strcmp(name, "rv3")) return &b_rv3;
  if (!std::strcmp(name, "apa")) return &b_apa;
  if (!std::strcmp(name, "apb")) return &b_apb;
  return nullptr;
}

void M1Gen::tick(const double* in_, double* out_)
{
  for (int k = 0; k < kNumOut; k++) out_[k] = 0;
  double v_fs = 0, v_fsos = 0, v_p_ph = 0, v_p_sc = 0, v_p_pitch = 0, v_p_target = 0, v_p_vel = 0, v_p_env = 0, v_p_est = 0, v_p_ga = 0, v_p_lkt = 0, v_p_lkg = 0, v_p_nt = 0, v_p_leg = 0, v_p_s0 = 0, v_p_s1 = 0, v_p_s2 = 0, v_p_s3 = 0, v_p_firp = 0, v_p_lph = 0, v_p_lsh = 0, v_p_lnz = 0, v_p_llast = 0, v_p_pk = 0, v_p_pke = 0, v_p_dco = 0, v_p_dw = 0, v_p_dph = 0, v_p_scp = 0, v_p_cw = 0, v_p_cph = 0, v_p_dwr = 0, v_p_dtm = 0, v_p_dll = 0, v_p_dlr = 0, v_p_rw = 0, v_p_r0 = 0, v_p_r1 = 0, v_p_r2 = 0, v_p_r3 = 0, v_p_aw = 0, v_lbeats = 0, v_lhz = 0, v_lwrap = 0, v_wn = 0, v_lfo = 0, v_trig = 0, v_tleg = 0, v_glideon = 0, v_egate = 0, v_gtime = 0, v_gon = 0, v_tatk = 0, v_tdec = 0, v_trel = 0, v_slev = 0, v_gtg = 0, v_gopen = 0, v_range = 0, v_nbase = 0, v_nstr = 0, v_lmod = 0, v_note = 0, v_fvco = 0, v_dt = 0, v_pwmod = 0, v_duty = 0, v_velo = 0, v_octv = 0, v_fc = 0, v_gg = 0, v_GG = 0, v_kres = 0, v_ingain = 0, v_o = 0, v_a = 0, v_wrapped = 0, v_saw = 0, v_pul = 0, v_q = 0, v_sv = 0, v_mx = 0, v_b0 = 0, v_b1 = 0, v_b2 = 0, v_b3 = 0, v_sS = 0, v_G4 = 0, v_xin = 0, v_y4 = 0, v_uu = 0, v_v0 = 0, v_y0 = 0, v_v1 = 0, v_y1 = 0, v_v2 = 0, v_y2 = 0, v_v3 = 0, v_y3 = 0, v_pa = 0, v_start = 0, v_yf = 0, v_vamp = 0, v_amp = 0, v_yv = 0, v_dg = 0, v_dd = 0, v_rp = 0, v_ri = 0, v_rf = 0, v_cpy = 0, v_cg = 0, v_pan = 0, v_yl = 0, v_yr = 0, v_fxl = 0, v_fxr = 0, v_cdep = 0, v_cbase = 0, v_crl = 0, v_ci0 = 0, v_cf0 = 0, v_cwl = 0, v_crr = 0, v_ci1 = 0, v_cf1 = 0, v_cwr = 0, v_dbeats = 0, v_dtgt = 0, v_drd = 0, v_di0 = 0, v_df0 = 0, v_di1 = 0, v_dol = 0, v_dor = 0, v_dtc = 0, v_dfb = 0, v_din = 0, v_wdl = 0, v_wdr = 0, v_rsc = 0, v_rin = 0, v_la = 0, v_va = 0, v_ya = 0, v_lb = 0, v_vb = 0, v_yb = 0, v_n0 = 0, v_n1 = 0, v_n2 = 0, v_n3 = 0, v_o0 = 0, v_o1r = 0, v_o2r = 0, v_o3 = 0, v_rdc = 0, v_rtime = 0, v_q0 = 0, v_q1 = 0, v_q2r = 0, v_q3 = 0, v_hs = 0, v_ol = 0, v_orr = 0, v_al = 0, v_ar = 0, v_o1 = 0, v_o2 = 0;
if ((((g_alive) < ((0.5))) ? 1.0 : 0.0)) {
v_fs = fs_;
v_fsos = (v_fs * (2.0));
v_p_ph = g_ph;
v_p_sc = g_scnt;
v_p_pitch = g_pitch;
v_p_target = g_target;
v_p_vel = g_vel;
v_p_env = g_envv;
v_p_est = g_estage;
v_p_ga = g_gamp;
v_p_lkt = g_lastkt;
v_p_lkg = g_lastkg;
v_p_nt = g_ntrig;
v_p_leg = g_legato;
v_p_s0 = g_s0;
v_p_s1 = g_s1;
v_p_s2 = g_s2;
v_p_s3 = g_s3;
v_p_firp = g_firp;
v_p_lph = g_lfoph;
v_p_lsh = g_lfosh;
v_p_lnz = g_lfonz;
v_p_llast = g_lastlfo;
v_p_pk = g_pk;
v_p_pke = g_pkenv;
v_p_dco = g_dco;
v_p_dw = g_dw;
v_p_dph = g_dph;
v_p_scp = g_scpos;
v_p_cw = g_cwi;
v_p_cph = g_cph;
v_p_dwr = g_dwi;
v_p_dtm = g_dtime;
v_p_dll = g_dlpl;
v_p_dlr = g_dlpr;
v_p_rw = g_rwi;
v_p_r0 = g_rl0;
v_p_r1 = g_rl1;
v_p_r2 = g_rl2;
v_p_r3 = g_rl3;
v_p_aw = g_awi;
v_lbeats = (((((g_ldv) < ((0.5))) ? 1.0 : 0.0)) ? ((16.0)) : (((((((g_ldv) < ((1.5))) ? 1.0 : 0.0)) ? ((4.0)) : (((((((g_ldv) < ((2.5))) ? 1.0 : 0.0)) ? ((2.0)) : (((((((g_ldv) < ((3.5))) ? 1.0 : 0.0)) ? ((1.0)) : (((((((g_ldv) < ((4.5))) ? 1.0 : 0.0)) ? ((0.5)) : ((0.25)))))))))))))));
v_lhz = (((((g_lsy) > ((0.5))) ? 1.0 : 0.0)) ? (((gx_max(g_tempo, (20.0)) / (60.0)) / v_lbeats)) : (((0.1) * std::pow((400.0), g_lrt))));
v_lwrap = (0.0);
v_p_lph = (v_p_lph + (v_lhz / v_fs));
if ((((v_p_lph) >= ((1.0))) ? 1.0 : 0.0)) {
v_p_lph = (v_p_lph - (1.0));
v_lwrap = (1.0);
}
v_wn = noise_();
if ((((v_lwrap) > ((0.5))) ? 1.0 : 0.0)) {
v_p_lsh = v_wn;
}
v_p_lnz = (v_p_lnz + (((v_wn - v_p_lnz)) * (((1.0) - std::exp(((0.0) - (((2.0 * 3.141592653589793) * gx_min((v_lhz * (8.0)), (2000.0))) / v_fs)))))));
v_lfo = (((((g_lwv) < ((0.5))) ? 1.0 : 0.0)) ? (((1.0) - ((4.0) * std::fabs((v_p_lph - (0.5)))))) : (((((((g_lwv) < ((1.5))) ? 1.0 : 0.0)) ? (((((((v_p_lph) < ((0.5))) ? 1.0 : 0.0)) ? ((1.0)) : ((-(1.0)))))) : (((((((g_lwv) < ((2.5))) ? 1.0 : 0.0)) ? (v_p_lsh) : (gx_clamp((v_p_lnz * (2.2)), (-(1.0)), (1.0))))))))));
v_trig = (0.0);
v_tleg = g_ks;
if ((((g_kt) != (v_p_lkt)) ? 1.0 : 0.0)) {
v_trig = (1.0);
v_p_lkt = g_kt;
v_p_target = g_kn;
v_p_vel = g_kv;
v_p_leg = g_ks;
}
if ((((v_trig) > ((0.5))) ? 1.0 : 0.0)) {
v_glideon = (((((g_glm) > ((1.5))) ? 1.0 : 0.0)) ? ((1.0)) : (((((((g_glm) > ((0.5))) ? 1.0 : 0.0)) ? (((((((v_tleg) > ((0.5))) ? 1.0 : 0.0)) ? ((1.0)) : ((0.0))))) : ((0.0))))));
if ((((v_glideon) < ((0.5))) ? 1.0 : 0.0)) {
v_p_pitch = v_p_target;
}
if ((((((((((v_tleg) < ((0.5))) ? 1.0 : 0.0)) || ((((g_envm) > ((1.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) || ((((v_p_est) < ((0.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
if ((((v_p_env) < ((0.05))) ? 1.0 : 0.0)) {
v_p_ga = (0.0);
}
v_p_est = (1.0);
v_p_nt = (v_p_nt + (1.0));
v_p_pke = (1.0);
}
}
v_egate = (((((g_kg) > ((0.5))) ? 1.0 : 0.0)) ? ((1.0)) : ((0.0)));
if (((((((v_egate) < ((0.5))) ? 1.0 : 0.0)) && ((((v_p_lkg) > ((0.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
v_p_est = (3.0);
}
v_p_lkg = v_egate;
if ((((((((((g_envm) < ((0.5))) ? 1.0 : 0.0)) && ((((v_egate) > ((0.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) && ((((v_lwrap) > ((0.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
v_p_est = (1.0);
v_p_pke = (1.0);
}
v_gtime = ((0.003) * std::pow((667.0), g_glt));
v_gon = (((((g_glm) > ((1.5))) ? 1.0 : 0.0)) ? ((1.0)) : (((((((g_glm) > ((0.5))) ? 1.0 : 0.0)) ? (v_p_leg) : ((0.0))))));
v_p_pitch = (((((v_gon) > ((0.5))) ? 1.0 : 0.0)) ? ((v_p_pitch + (((v_p_target - v_p_pitch)) * (((1.0) - std::exp(((-(1.0)) / ((v_gtime * v_fs))))))))) : (v_p_target));
v_tatk = (((0.0015) * std::pow((2667.0), std::pow(g_ea, (0.6)))) * ((((((g_ea) < ((0.05))) ? 1.0 : 0.0)) ? (((1.0) - (((0.6) * g_punch) * (((1.0) - (g_ea / (0.05))))))) : ((1.0)))));
v_tdec = ((0.003) * std::pow((4000.0), std::sqrt(g_ed)));
v_trel = ((0.003) * std::pow((4000.0), std::sqrt(g_er)));
v_slev = std::pow(g_es, (1.3));
if (((((((v_p_est) > ((0.5))) ? 1.0 : 0.0)) && ((((v_p_est) < ((1.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
v_p_env = (v_p_env + ((((1.3) - v_p_env)) * (((1.0) - std::exp(((-(1.466)) / ((v_tatk * v_fs))))))));
if ((((v_p_env) >= ((1.0))) ? 1.0 : 0.0)) {
v_p_env = (1.0);
v_p_est = (2.0);
}
} else if (((((((v_p_est) > ((1.5))) ? 1.0 : 0.0)) && ((((v_p_est) < ((2.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
v_p_env = (v_p_env + (((v_slev - v_p_env)) * (((1.0) - std::exp(((-(3.0)) / ((v_tdec * v_fs))))))));
} else if ((((v_p_est) > ((2.5))) ? 1.0 : 0.0)) {
v_p_env = (v_p_env - (v_p_env * (((1.0) - std::exp(((-(3.0)) / ((v_trel * v_fs))))))));
if ((((v_p_env) < ((0.00001))) ? 1.0 : 0.0)) {
v_p_env = (0.0);
v_p_est = (0.0);
}
}
v_gtg = (((((v_egate) > ((0.5))) ? 1.0 : 0.0)) ? ((1.0)) : (((((((((((g_vcam) > ((0.5))) ? 1.0 : 0.0)) && ((((v_p_est) > ((0.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0))) ? ((1.0)) : ((0.0))))));
v_gopen = ((0.0006) + (((0.006) * (((1.0) - g_punch))) * (((1.0) - g_punch))));
v_p_ga = (((((v_gtg) > (v_p_ga)) ? 1.0 : 0.0)) ? ((v_p_ga + ((((1.0) - v_p_ga)) * (((1.0) - std::exp(((-(1.0)) / ((v_gopen * v_fs))))))))) : ((v_p_ga - (v_p_ga * (((1.0) - std::exp(((-(1.0)) / (((0.008) * v_fs))))))))));
v_p_pke = (v_p_pke * std::exp(((-(1.0)) / (((0.0015) * v_fs)))));
v_range = (((((g_rng) < ((0.5))) ? 1.0 : 0.0)) ? ((-(12.0))) : (((((((g_rng) < ((1.5))) ? 1.0 : 0.0)) ? ((0.0)) : (((((((g_rng) < ((2.5))) ? 1.0 : 0.0)) ? ((12.0)) : ((24.0)))))))));
v_nbase = (((v_p_pitch + v_range) + ((12.0) * g_octs)) + (g_tunec * (0.5)));
v_nstr = (v_nbase + ((g_strch * (0.012)) * ((v_nbase - (60.0)))));
v_lmod = (((g_vmod * g_vmod) * (6.0)) + (((g_wheel * g_wrange) * g_wrange) * (6.0)));
v_note = ((v_nstr + (g_bend * g_bendv)) + (v_lmod * v_lfo));
v_fvco = ((440.0) * std::pow((2.0), (((v_note - (69.0))) / (12.0))));
v_dt = gx_min((v_fvco / v_fsos), (0.45));
v_pwmod = (((((g_pws) < ((0.5))) ? 1.0 : 0.0)) ? (v_p_env) : (((((((g_pws) < ((1.5))) ? 1.0 : 0.0)) ? ((1.0)) : (((0.5) + ((0.5) * v_lfo)))))));
v_duty = ((0.5) - (((0.48) * g_pwv) * v_pwmod));
v_velo = (v_p_vel - (0.8));
v_octv = ((((((((g_cut * (9.6)) + (((g_fenv * (8.0)) * v_p_env) * (((1.0) + ((g_velf * v_velo) * (1.5)))))) + ((g_kyb * (((v_p_pitch + ((12.0) * g_octs)) - (48.0)))) / (12.0))) + (((g_fmod * g_fmod) * (4.0)) * v_lfo)) + (g_bend * g_bendf)) + ((g_atf * g_atv) * (3.0))) + ((g_velf * v_velo) * (2.0))) + ((g_punch * v_p_pke) * (1.5)));
v_fc = gx_clamp(((20.0) * std::pow((2.0), v_octv)), (12.0), (22000.0));
v_gg = std::tan(((3.141592653589793 * gx_min(v_fc, (v_fsos * (0.45)))) / v_fsos));
v_GG = (v_gg / (((1.0) + v_gg)));
v_kres = (((((g_res) < ((0.8))) ? 1.0 : 0.0)) ? ((((4.0) * g_res) / (0.8))) : (((4.0) + (((1.2) * ((g_res - (0.8)))) / (0.200000)))));
v_ingain = ((((1.0) + ((0.7) * v_kres))) * (0.55));
for (v_o = (0.0); (((v_o) < ((2.0))) ? 1.0 : 0.0); v_o += (1.0)) {
v_a = (v_p_ph + v_dt);
v_wrapped = (0.0);
if ((((v_a) >= ((1.0))) ? 1.0 : 0.0)) {
v_a = (v_a - (1.0));
v_wrapped = (1.0);
v_p_sc = std::fmod(((v_p_sc + (1.0))), (4.0));
}
v_p_ph = v_a;
v_saw = ((((2.0) * v_a) - (1.0)) - f_blep(v_a, v_dt));
v_pul = (((((((v_a) < (v_duty)) ? 1.0 : 0.0)) ? ((1.0)) : ((-(1.0))))) + f_blep(v_a, v_dt));
v_q = (v_a - v_duty);
if ((((v_q) < ((0.0))) ? 1.0 : 0.0)) {
v_q = (v_q + (1.0));
}
v_pul = ((v_pul - f_blep(v_q, v_dt)) - ((((2.0) * v_duty) - (1.0))));
v_sv = f_subval(v_p_sc, g_sbm);
if ((((v_a) < (v_dt)) ? 1.0 : 0.0)) {
v_sv = (v_sv + (((0.5) * ((v_sv - f_subval(std::fmod(((v_p_sc + (3.0))), (4.0)), g_sbm)))) * f_blep(v_a, v_dt)));
} else if ((((v_a) > (((1.0) - v_dt))) ? 1.0 : 0.0)) {
v_sv = (v_sv + (((0.5) * ((f_subval(std::fmod(((v_p_sc + (1.0))), (4.0)), g_sbm) - v_sv))) * f_blep(v_a, v_dt)));
}
if ((((g_sbm) > ((1.5))) ? 1.0 : 0.0)) {
v_sv = (v_sv * (1.1547));
}
v_mx = (((((g_swv * v_saw) * (0.5)) + ((g_sqv * v_pul) * (0.5))) + ((g_sblv * v_sv) * (0.5))) + ((g_nzv * v_wn) * (0.7)));
v_b0 = (v_p_s0 / (((1.0) + v_gg)));
v_b1 = (v_p_s1 / (((1.0) + v_gg)));
v_b2 = (v_p_s2 / (((1.0) + v_gg)));
v_b3 = (v_p_s3 / (((1.0) + v_gg)));
v_sS = ((((((v_GG * v_GG) * v_GG) * v_b0) + ((v_GG * v_GG) * v_b1)) + (v_GG * v_b2)) + v_b3);
v_G4 = (((v_GG * v_GG) * v_GG) * v_GG);
v_xin = (v_mx * v_ingain);
v_y4 = ((((v_G4 * v_xin) + v_sS)) / (((1.0) + (v_kres * v_G4))));
v_uu = f_sat(((v_xin - (v_kres * v_y4)) + (v_wn * (0.00002))));
v_v0 = (((v_uu - v_p_s0)) * v_GG);
v_y0 = (v_v0 + v_p_s0);
v_p_s0 = (v_y0 + v_v0);
v_v1 = (((v_y0 - v_p_s1)) * v_GG);
v_y1 = (v_v1 + v_p_s1);
v_p_s1 = (v_y1 + v_v1);
v_v2 = (((v_y1 - v_p_s2)) * v_GG);
v_y2 = (v_v2 + v_p_s2);
v_p_s2 = (v_y2 + v_v2);
v_v3 = (((v_y2 - v_p_s3)) * v_GG);
v_y3 = (v_v3 + v_p_s3);
v_p_s3 = (v_y3 + v_v3);
v_pa = std::fmod(((v_p_firp + (1.0))), (47.0));
gx_poke(b_fir, v_y3, v_pa, (0.0));
gx_poke(b_fir, v_y3, (v_pa + (47.0)), (0.0));
v_p_firp = v_pa;
}
v_start = (v_p_firp + (1.0));
v_yf = ((((((((((((((((((((((((((0.00010451055827103651) * gx_peek(b_fir, (v_start + (2.0)), (0.0))) + ((-(0.00049581885120414968)) * gx_peek(b_fir, (v_start + (4.0)), (0.0)))) + ((0.0013718065034654988) * gx_peek(b_fir, (v_start + (6.0)), (0.0)))) + ((-(0.0030522379666525598)) * gx_peek(b_fir, (v_start + (8.0)), (0.0)))) + ((0.0059963595749628236) * gx_peek(b_fir, (v_start + (10.0)), (0.0)))) + ((-(0.010847625757932812)) * gx_peek(b_fir, (v_start + (12.0)), (0.0)))) + ((0.018581654022125804) * gx_peek(b_fir, (v_start + (14.0)), (0.0)))) + ((-(0.030992063476643916)) * gx_peek(b_fir, (v_start + (16.0)), (0.0)))) + ((0.052465979242486326) * gx_peek(b_fir, (v_start + (18.0)), (0.0)))) + ((-(0.099016831949696085)) * gx_peek(b_fir, (v_start + (20.0)), (0.0)))) + ((0.31588379840625153) * gx_peek(b_fir, (v_start + (22.0)), (0.0)))) + ((0.50000093938913315) * gx_peek(b_fir, (v_start + (23.0)), (0.0)))) + ((0.31588379840625158) * gx_peek(b_fir, (v_start + (24.0)), (0.0)))) + ((-(0.099016831949696071)) * gx_peek(b_fir, (v_start + (26.0)), (0.0)))) + ((0.052465979242486339) * gx_peek(b_fir, (v_start + (28.0)), (0.0)))) + ((-(0.030992063476643916)) * gx_peek(b_fir, (v_start + (30.0)), (0.0)))) + ((0.018581654022125808) * gx_peek(b_fir, (v_start + (32.0)), (0.0)))) + ((-(0.010847625757932808)) * gx_peek(b_fir, (v_start + (34.0)), (0.0)))) + ((0.0059963595749628271) * gx_peek(b_fir, (v_start + (36.0)), (0.0)))) + ((-(0.0030522379666525637)) * gx_peek(b_fir, (v_start + (38.0)), (0.0)))) + ((0.0013718065034654980) * gx_peek(b_fir, (v_start + (40.0)), (0.0)))) + ((-(0.00049581885120414968)) * gx_peek(b_fir, (v_start + (42.0)), (0.0)))) + ((0.00010451055827103799) * gx_peek(b_fir, (v_start + (44.0)), (0.0))))) * (2.5));
v_vamp = (((((g_vcam) > ((0.5))) ? 1.0 : 0.0)) ? (v_p_env) : ((1.0)));
v_amp = (((v_vamp * v_p_ga) * ((((1.0) - g_vela) + (g_vela * v_p_vel)))) * ((((1.0) - g_ata) + (g_ata * g_atv))));
v_yv = (v_yf * v_amp);
if ((((g_drv) > ((0.001))) ? 1.0 : 0.0)) {
v_dg = ((1.0) + ((g_drv * g_drv) * (20.0)));
v_yv = ((std::tanh((v_yv * v_dg)) / std::tanh(((0.3) * v_dg))) * (0.3));
}
v_p_dw = std::fmod(((v_p_dw + (1.0))), (4096.0));
gx_poke(b_dbuf, v_yv, v_p_dw, (0.0));
v_p_dph = (v_p_dph + ((0.6) / v_fs));
if ((((v_p_dph) >= ((1.0))) ? 1.0 : 0.0)) {
v_p_dph = (v_p_dph - (1.0));
}
v_dd = ((((0.012) + ((0.003) * std::sin(((2.0 * 3.141592653589793) * v_p_dph))))) * v_fs);
v_rp = (v_p_dw - v_dd);
if ((((v_rp) < ((0.0))) ? 1.0 : 0.0)) {
v_rp = (v_rp + (4096.0));
}
v_ri = std::floor(v_rp);
v_rf = (v_rp - v_ri);
v_cpy = ((gx_peek(b_dbuf, v_ri, (0.0)) * (((1.0) - v_rf))) + (gx_peek(b_dbuf, std::fmod(((v_ri + (1.0))), (4096.0)), (0.0)) * v_rf));
v_cg = (gx_min((g_dbl * (2.0)), (1.0)) * (0.75));
v_pan = gx_max((0.0), (((g_dbl - (0.5))) * (2.0)));
v_yl = (v_yv + ((v_cg * (((1.0) - v_pan))) * v_cpy));
v_yr = ((v_yv * (((1.0) - ((0.6) * v_pan)))) + ((v_cg * v_cpy) * (((1.0) + ((0.4) * v_pan)))));
v_fxl = v_yl;
v_fxr = v_yr;
v_p_cw = std::fmod(((v_p_cw + (1.0))), (4096.0));
gx_poke(b_chb, (((v_fxl + v_fxr)) * (0.5)), v_p_cw, (0.0));
if ((((g_choon) > ((0.5))) ? 1.0 : 0.0)) {
v_p_cph = (v_p_cph + ((((0.08) * std::pow((80.0), g_chorate))) / v_fs));
if ((((v_p_cph) >= ((1.0))) ? 1.0 : 0.0)) {
v_p_cph = (v_p_cph - (1.0));
}
v_cdep = ((((0.0004) + ((0.0046) * g_chodepth))) * v_fs);
v_cbase = ((0.007) * v_fs);
v_crl = (v_p_cw - ((v_cbase + (v_cdep * std::sin(((2.0 * 3.141592653589793) * v_p_cph))))));
if ((((v_crl) < ((0.0))) ? 1.0 : 0.0)) {
v_crl = (v_crl + (4096.0));
}
v_ci0 = std::floor(v_crl);
v_cf0 = (v_crl - v_ci0);
v_cwl = ((gx_peek(b_chb, v_ci0, (0.0)) * (((1.0) - v_cf0))) + (gx_peek(b_chb, std::fmod(((v_ci0 + (1.0))), (4096.0)), (0.0)) * v_cf0));
v_crr = (v_p_cw - ((v_cbase + (v_cdep * std::sin(((2.0 * 3.141592653589793) * ((v_p_cph + (0.25)))))))));
if ((((v_crr) < ((0.0))) ? 1.0 : 0.0)) {
v_crr = (v_crr + (4096.0));
}
v_ci1 = std::floor(v_crr);
v_cf1 = (v_crr - v_ci1);
v_cwr = ((gx_peek(b_chb, v_ci1, (0.0)) * (((1.0) - v_cf1))) + (gx_peek(b_chb, std::fmod(((v_ci1 + (1.0))), (4096.0)), (0.0)) * v_cf1));
v_fxl = ((v_fxl * (((1.0) - ((0.5) * g_chomix)))) + (((v_cwl * (0.5)) * g_chomix) * (1.4)));
v_fxr = ((v_fxr * (((1.0) - ((0.5) * g_chomix)))) + (((v_cwr * (0.5)) * g_chomix) * (1.4)));
}
v_dbeats = (((((g_dlydiv) < ((0.5))) ? 1.0 : 0.0)) ? ((0.25)) : (((((((g_dlydiv) < ((1.5))) ? 1.0 : 0.0)) ? (((1.0) / (3.0))) : (((((((g_dlydiv) < ((2.5))) ? 1.0 : 0.0)) ? ((0.5)) : (((((((g_dlydiv) < ((3.5))) ? 1.0 : 0.0)) ? (((2.0) / (3.0))) : (((((((g_dlydiv) < ((4.5))) ? 1.0 : 0.0)) ? ((0.75)) : (((((((g_dlydiv) < ((5.5))) ? 1.0 : 0.0)) ? ((1.0)) : (((((((g_dlydiv) < ((6.5))) ? 1.0 : 0.0)) ? ((1.5)) : ((2.0)))))))))))))))))))));
v_dtgt = gx_min((((v_dbeats * (60.0)) / gx_max(g_tempo, (20.0))) * v_fs), (191000.0));
v_p_dtm = (v_p_dtm + (((v_dtgt - v_p_dtm)) * (0.0003)));
v_p_dwr = std::fmod(((v_p_dwr + (1.0))), (192000.0));
v_drd = (v_p_dwr - v_p_dtm);
if ((((v_drd) < ((0.0))) ? 1.0 : 0.0)) {
v_drd = (v_drd + (192000.0));
}
v_di0 = std::floor(v_drd);
v_df0 = (v_drd - v_di0);
v_di1 = std::fmod(((v_di0 + (1.0))), (192000.0));
v_dol = ((gx_peek(b_dyl, v_di0, (0.0)) * (((1.0) - v_df0))) + (gx_peek(b_dyl, v_di1, (0.0)) * v_df0));
v_dor = ((gx_peek(b_dyr, v_di0, (0.0)) * (((1.0) - v_df0))) + (gx_peek(b_dyr, v_di1, (0.0)) * v_df0));
v_dtc = ((1.0) - std::exp(((((0.0) - ((2.0 * 3.141592653589793) * (((1200.0) + (((13000.0) * g_dlytone) * g_dlytone)))))) / v_fs)));
v_p_dll = (v_p_dll + (((v_dol - v_p_dll)) * v_dtc));
v_p_dlr = (v_p_dlr + (((v_dor - v_p_dlr)) * v_dtc));
v_dfb = (g_dlyfb * (0.93));
v_din = (((((g_dlyon) > ((0.5))) ? 1.0 : 0.0)) ? ((((v_fxl + v_fxr)) * (0.5))) : ((0.0)));
v_wdl = (0.0);
v_wdr = (0.0);
if ((((g_dlypp) > ((0.5))) ? 1.0 : 0.0)) {
v_wdl = (v_din + (v_dfb * v_p_dlr));
v_wdr = (v_dfb * v_p_dll);
} else {
v_wdl = (v_din + (v_dfb * v_p_dll));
v_wdr = (v_din + (v_dfb * v_p_dlr));
}
gx_poke(b_dyl, std::tanh(v_wdl), v_p_dwr, (0.0));
gx_poke(b_dyr, std::tanh(v_wdr), v_p_dwr, (0.0));
v_fxl = (v_fxl + ((g_dlymix * (1.2)) * v_p_dll));
v_fxr = (v_fxr + ((g_dlymix * (1.2)) * v_p_dlr));
v_rsc = (v_fs / (48000.0));
v_rin = (((((g_revon) > ((0.5))) ? 1.0 : 0.0)) ? ((((v_fxl + v_fxr)) * (0.35))) : ((0.0)));
v_p_aw = std::fmod(((v_p_aw + (1.0))), (2048.0));
v_la = std::floor(((142.0) * v_rsc));
v_va = gx_peek(b_apa, std::fmod((((v_p_aw - v_la) + (2048.0))), (2048.0)), (0.0));
v_ya = (v_va - ((0.6) * v_rin));
gx_poke(b_apa, (v_rin + ((0.6) * v_ya)), v_p_aw, (0.0));
v_lb = std::floor(((379.0) * v_rsc));
v_vb = gx_peek(b_apb, std::fmod((((v_p_aw - v_lb) + (2048.0))), (2048.0)), (0.0));
v_yb = (v_vb - ((0.6) * v_ya));
gx_poke(b_apb, (v_ya + ((0.6) * v_yb)), v_p_aw, (0.0));
v_p_rw = std::fmod(((v_p_rw + (1.0))), (8192.0));
v_n0 = std::floor(((1687.0) * v_rsc));
v_n1 = std::floor(((1999.0) * v_rsc));
v_n2 = std::floor(((2371.0) * v_rsc));
v_n3 = std::floor(((2753.0) * v_rsc));
v_o0 = gx_peek(b_rv0, std::fmod((((v_p_rw - v_n0) + (8192.0))), (8192.0)), (0.0));
v_o1r = gx_peek(b_rv1, std::fmod((((v_p_rw - v_n1) + (8192.0))), (8192.0)), (0.0));
v_o2r = gx_peek(b_rv2, std::fmod((((v_p_rw - v_n2) + (8192.0))), (8192.0)), (0.0));
v_o3 = gx_peek(b_rv3, std::fmod((((v_p_rw - v_n3) + (8192.0))), (8192.0)), (0.0));
v_rdc = ((1.0) - std::exp(((((0.0) - ((2.0 * 3.141592653589793) * (((16000.0) - ((14500.0) * g_revdamp)))))) / v_fs)));
v_p_r0 = (v_p_r0 + (((v_o0 - v_p_r0)) * v_rdc));
v_p_r1 = (v_p_r1 + (((v_o1r - v_p_r1)) * v_rdc));
v_p_r2 = (v_p_r2 + (((v_o2r - v_p_r2)) * v_rdc));
v_p_r3 = (v_p_r3 + (((v_o3 - v_p_r3)) * v_rdc));
v_rtime = ((0.35) + (((7.65) * g_revsize) * g_revsize));
v_q0 = (v_p_r0 * std::pow((10.0), (((((0.0) - (3.0))) * v_n0) / ((v_fs * v_rtime)))));
v_q1 = (v_p_r1 * std::pow((10.0), (((((0.0) - (3.0))) * v_n1) / ((v_fs * v_rtime)))));
v_q2r = (v_p_r2 * std::pow((10.0), (((((0.0) - (3.0))) * v_n2) / ((v_fs * v_rtime)))));
v_q3 = (v_p_r3 * std::pow((10.0), (((((0.0) - (3.0))) * v_n3) / ((v_fs * v_rtime)))));
v_hs = (((((v_q0 + v_q1) + v_q2r) + v_q3)) * (0.5));
gx_poke(b_rv0, ((v_yb + v_q0) - v_hs), v_p_rw, (0.0));
gx_poke(b_rv1, ((v_yb + v_q1) - v_hs), v_p_rw, (0.0));
gx_poke(b_rv2, ((v_yb + v_q2r) - v_hs), v_p_rw, (0.0));
gx_poke(b_rv3, ((v_yb + v_q3) - v_hs), v_p_rw, (0.0));
v_yl = ((v_fxl * (((1.0) - ((0.25) * g_revmix)))) + ((g_revmix * (0.9)) * ((v_p_r0 + v_p_r2))));
v_yr = ((v_fxr * (((1.0) - ((0.25) * g_revmix)))) + ((g_revmix * (0.9)) * ((v_p_r1 + v_p_r3))));
v_p_dco = (v_p_dco + ((((((v_yl + v_yr)) * (0.5)) - v_p_dco)) * (0.0005)));
v_ol = (((v_yl - v_p_dco)) * g_vol);
v_orr = (((v_yr - v_p_dco)) * g_vol);
v_al = std::fabs(v_ol);
v_ar = std::fabs(v_orr);
v_o1 = (((((v_al) <= ((0.7))) ? 1.0 : 0.0)) ? (v_ol) : ((((((((v_ol) > ((0.0))) ? 1.0 : 0.0)) ? ((1.0)) : ((-(1.0))))) * (((0.7) + ((0.3) * std::tanh((((v_al - (0.7))) / (0.3)))))))));
v_o2 = (((((v_ar) <= ((0.7))) ? 1.0 : 0.0)) ? (v_orr) : ((((((((v_orr) > ((0.0))) ? 1.0 : 0.0)) ? ((1.0)) : ((-(1.0))))) * (((0.7) + ((0.3) * std::tanh((((v_ar - (0.7))) / (0.3)))))))));
out_[0] = v_o1;
out_[1] = v_o2;
v_p_scp = std::fmod(((v_p_scp + (1.0))), (512.0));
gx_poke(b_meter, v_o1, ((32.0) + v_p_scp), (0.0));
if ((((std::fmod(v_p_scp, (32.0))) == ((0.0))) ? 1.0 : 0.0)) {
gx_poke(b_meter, v_fc, (1.0), (0.0));
gx_poke(b_meter, v_p_env, (2.0), (0.0));
gx_poke(b_meter, v_amp, (3.0), (0.0));
gx_poke(b_meter, v_note, (4.0), (0.0));
gx_poke(b_meter, g_kg, (5.0), (0.0));
gx_poke(b_meter, v_p_nt, (6.0), (0.0));
gx_poke(b_meter, v_p_scp, (7.0), (0.0));
gx_poke(b_meter, v_fs, (8.0), (0.0));
gx_poke(b_meter, v_lfo, (9.0), (0.0));
gx_poke(b_meter, v_duty, (10.0), (0.0));
}
g_ph = v_p_ph;
g_scnt = v_p_sc;
g_pitch = v_p_pitch;
g_target = v_p_target;
g_vel = v_p_vel;
g_envv = v_p_env;
g_estage = v_p_est;
g_gamp = v_p_ga;
g_lastkt = v_p_lkt;
g_lastkg = v_p_lkg;
g_ntrig = v_p_nt;
g_legato = v_p_leg;
g_s0 = v_p_s0;
g_s1 = v_p_s1;
g_s2 = v_p_s2;
g_s3 = v_p_s3;
g_firp = v_p_firp;
g_lfoph = v_p_lph;
g_lfosh = v_p_lsh;
g_lfonz = v_p_lnz;
g_lastlfo = v_p_llast;
g_pk = v_p_pk;
g_pkenv = v_p_pke;
g_dco = v_p_dco;
g_dw = v_p_dw;
g_dph = v_p_dph;
g_scpos = v_p_scp;
g_cwi = v_p_cw;
g_cph = v_p_cph;
g_dwi = v_p_dwr;
g_dtime = v_p_dtm;
g_dlpl = v_p_dll;
g_dlpr = v_p_dlr;
g_rwi = v_p_rw;
g_rl0 = v_p_r0;
g_rl1 = v_p_r1;
g_rl2 = v_p_r2;
g_rl3 = v_p_r3;
g_awi = v_p_aw;
g_alive = (0.0);
}
}
