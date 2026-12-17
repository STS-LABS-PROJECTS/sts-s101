// STS-S101 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// The voice engine: written first in GenExpr for the instrument's Max for Live version and translated to C++; this is
// now its source. tools/m1-render.cpp renders it without a host (see the README).
#pragma once
#include <vector>
#include <cmath>
#include <algorithm>

/** a buffer the engine reads and writes: channels × length, channel-major (Buffer: bound by the owner; Data: owned) */
struct GxBuf { double* data = nullptr; int len = 0; int ch = 1; };

class M1Gen
{
public:
  static constexpr int kNumIn = 1, kNumOut = 2, kNumParams = 63;
  M1Gen();
  /** all state as when gen~ compiles: Params to their defaults, Histories to their initial values, Data to zero, the noise seed */
  void reset(double fs);
  /** sets a Param by name (clamped as gen~ does); false if unknown */
  bool set(const char* name, double v);
  int paramIndex(const char* name) const;          // -1 if unknown
  void setIndex(int i, double v);                  // clamped
  double getIndex(int i) const;
  static const char* paramName(int i);
  /** binds a Buffer (by its gen~ name) to memory the owner keeps; false if unknown */
  bool bind(const char* name, double* data, int len, int ch = 1);
  GxBuf* data(const char* name);                   // a Data, or nullptr
  void tick(const double* in_, double* out_);

  double fs_ = 48000;
  double g_rng = 1.0;
  double g_octs = 0.0;
  double g_tunec = 0.0;
  double g_strch = 0.0;
  double g_pwv = 0.5;
  double g_pws = 1.0;
  double g_vmod = 0.0;
  double g_swv = 1.0;
  double g_sqv = 0.0;
  double g_sblv = 0.0;
  double g_sbm = 0.0;
  double g_nzv = 0.0;
  double g_cut = 0.6;
  double g_res = 0.2;
  double g_fenv = 0.4;
  double g_fmod = 0.0;
  double g_kyb = 0.5;
  double g_vcam = 1.0;
  double g_envm = 2.0;
  double g_ea = 0.0;
  double g_ed = 0.4;
  double g_es = 0.4;
  double g_er = 0.25;
  double g_punch = 0.4;
  double g_lrt = 0.5;
  double g_lwv = 0.0;
  double g_lsy = 0.0;
  double g_ldv = 3.0;
  double g_tempo = 120.0;
  double g_glt = 0.3;
  double g_glm = 0.0;
  double g_bend = 0.0;
  double g_bendv = 2.0;
  double g_bendf = 0.0;
  double g_wheel = 0.0;
  double g_wrange = 0.3;
  double g_velf = 0.0;
  double g_vela = 0.0;
  double g_atf = 0.0;
  double g_ata = 0.0;
  double g_atv = 0.0;
  double g_drv = 0.0;
  double g_dbl = 0.0;
  double g_vol = 1.0;
  double g_kn = 48.0;
  double g_kv = 0.8;
  double g_kt = 0.0;
  double g_kg = 0.0;
  double g_ks = 0.0;
  double g_choon = 0.0;
  double g_chorate = 0.3;
  double g_chodepth = 0.45;
  double g_chomix = 0.5;
  double g_dlyon = 0.0;
  double g_dlydiv = 4.0;
  double g_dlyfb = 0.35;
  double g_dlymix = 0.25;
  double g_dlytone = 0.55;
  double g_dlypp = 1.0;
  double g_revon = 0.0;
  double g_revsize = 0.45;
  double g_revdamp = 0.5;
  double g_revmix = 0.22;
  double g_ph = 0.0;
  double g_scnt = 0.0;
  double g_pitch = 48.0;
  double g_target = 48.0;
  double g_vel = 0.8;
  double g_envv = 0.0;
  double g_estage = 0.0;
  double g_gamp = 0.0;
  double g_lastkt = 0.0;
  double g_lastkg = 0.0;
  double g_ntrig = 0.0;
  double g_legato = 0.0;
  double g_s0 = 0.0;
  double g_s1 = 0.0;
  double g_s2 = 0.0;
  double g_s3 = 0.0;
  double g_firp = 0.0;
  double g_lfoph = 0.0;
  double g_lfosh = 0.0;
  double g_lfonz = 0.0;
  double g_lastlfo = 0.0;
  double g_pk = 0.0;
  double g_pkenv = 0.0;
  double g_dco = 0.0;
  double g_dw = 0.0;
  double g_dph = 0.0;
  double g_scpos = 0.0;
  double g_cwi = 0.0;
  double g_cph = 0.0;
  double g_dwi = 0.0;
  double g_dtime = 24000.0;
  double g_dlpl = 0.0;
  double g_dlpr = 0.0;
  double g_rwi = 0.0;
  double g_rl0 = 0.0;
  double g_rl1 = 0.0;
  double g_rl2 = 0.0;
  double g_rl3 = 0.0;
  double g_awi = 0.0;
  double g_alive = 0.0;
  std::vector<double> s_fir; GxBuf b_fir;
  std::vector<double> s_dbuf; GxBuf b_dbuf;
  std::vector<double> s_chb; GxBuf b_chb;
  std::vector<double> s_dyl; GxBuf b_dyl;
  std::vector<double> s_dyr; GxBuf b_dyr;
  std::vector<double> s_rv0; GxBuf b_rv0;
  std::vector<double> s_rv1; GxBuf b_rv1;
  std::vector<double> s_rv2; GxBuf b_rv2;
  std::vector<double> s_rv3; GxBuf b_rv3;
  std::vector<double> s_apa; GxBuf b_apa;
  std::vector<double> s_apb; GxBuf b_apb;
  GxBuf b_meter;
private:
  unsigned int ns_ = 2463534242u;
  double noise_() { ns_ ^= ns_ << 13; ns_ ^= ns_ >> 17; ns_ ^= ns_ << 5; return ns_ / 2147483648.0 - 1.0; }
};
