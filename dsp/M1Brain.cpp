// STS-S101 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// Port of the STS-S101 v8ui brain's note handling (see M1Brain.h). Names follow ui/src/device.js.
#include "M1Brain.h"
#include <algorithm>

static int indexOf(const int* a, int n, int v) { for (int i = 0; i < n; i++) if (a[i] == v) return i; return -1; }
static void removeAt(int* a, int& n, int i) { for (int k = i; k + 1 < n; k++) a[k] = a[k + 1]; n--; }

M1Brain::M1Brain(M1Gen& e) : mE(e)
{
  for (int i = 0; i < kNumParams; i++) { mVals[i] = kM1Params[i].init; mGen[i] = kM1Params[i].gen ? mE.paramIndex(kM1Params[i].gen) : -1; }
  gKn = mE.paramIndex("kn"); gKv = mE.paramIndex("kv"); gKs = mE.paramIndex("ks"); gKt = mE.paramIndex("kt"); gKg = mE.paramIndex("kg");
  gBend = mE.paramIndex("bend"); gWheel = mE.paramIndex("wheel"); gAtv = mE.paramIndex("atv");
  mE.bind("meter", mMeter, kM1MeterBuf);
  for (int& v : mHeldVel) v = 0;
}

void M1Brain::reset(double fs)
{
  mE.reset(fs);
  std::fill(mMeter, mMeter + kM1MeterBuf, 0.0);
  mNHeld = 0; mSounding = -1; mKt = 0;
  for (int i = 0; i < kNumParams; i++) forward(i);
}

void M1Brain::forward(int idx) { const M1ParamSpec& p = kM1Params[idx]; if (mGen[idx] >= 0) mE.setIndex(mGen[idx], mVals[idx] * p.scale + p.off); }
void M1Brain::setParam(int idx, double v)
{
  if (idx < 0 || idx >= kNumParams) return;
  mVals[idx] = v; forward(idx);
}

// ---- the keys -------------------------------------------------------------------------------------------
int M1Brain::chosen() const
{
  if (!mNHeld) return -1;
  if (mVals[kPrio] > 0.5) return mHeld[mNHeld - 1];
  int m = mHeld[0]; for (int i = 1; i < mNHeld; i++) if (mHeld[i] < m) m = mHeld[i]; return m;
}
void M1Brain::sound(int n, bool legato)
{
  setGen(gKn, n); setGen(gKv, (mHeldVel[n & 127] ? mHeldVel[n & 127] : 100) / 127.0); setGen(gKs, legato ? 1 : 0); setGen(gKt, ++mKt); setGen(gKg, 1); mSounding = n;
}
void M1Brain::midinote(int n, int v)
{
  if (n < 0 || n > 127) return;
  if (v > 0)
  {
    const int before = mNHeld; if (indexOf(mHeld, mNHeld, n) < 0 && mNHeld < 128) mHeld[mNHeld++] = n; mHeldVel[n] = v;
    const int c = chosen(); if (c != mSounding || !before) sound(c, before > 0);
  }
  else
  {
    const int i = indexOf(mHeld, mNHeld, n); if (i >= 0) removeAt(mHeld, mNHeld, i);
    if (!mNHeld) { setGen(gKg, 0); mSounding = -1; return; }
    const int c = chosen(); if (c != mSounding) sound(c, true);
  }
}
void M1Brain::bend(double c) { setGen(gBend, std::max(-1.0, std::min(1.0, c))); }
void M1Brain::cc(int n, int v)
{
  if (n == 1) setGen(gWheel, v / 127.0);
  if ((n == 123 || n == 120) && v == 0) { mNHeld = 0; setGen(gKg, 0); mSounding = -1; }
}
void M1Brain::touch(int v) { setGen(gAtv, v / 127.0); }
void M1Brain::allNotesOff() { mNHeld = 0; setGen(gKg, 0); mSounding = -1; }
