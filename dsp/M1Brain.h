// STS-S101 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// What the M4L STS-S101's v8ui brain does that a plugin must do with its editor closed (ui/src/device.js forward /
// chosen / sound / midinote / bend / cc / touch): a mono note stack with LOW or LAST priority (a change of sounding
// note while a key is still down is legato), bend, the mod wheel and aftertouch. The plugin has no sequencer: every key
// plays the synth. It owns the buffer the engine writes (meter). One thread at a time (the plugin calls it from
// ProcessBlock).
#pragma once
#include "M1Gen.h"
#include "M1Params.h"

class M1Brain
{
public:
  explicit M1Brain(M1Gen& e);
  /** the engine's state as when gen~ compiles, then the brain's bufnames(): every parameter */
  void reset(double fs);
  void setParam(int idx, double uiValue);         // UI units (key as in ui/params.json)
  void midinote(int n, int v);                    // v = 0: note off
  void bend(double c);                            // −1 … 1
  void cc(int n, int v);
  void touch(int v);                              // channel aftertouch 0 … 127
  /** MIDI all notes off from the host (not a CC): nothing held, the gate closed */
  void allNotesOff();
  double val(int idx) const { return mVals[idx]; }
  const double* meter() const { return mMeter; }
private:
  void forward(int idx);
  int chosen() const;
  void sound(int n, bool legato);
  void setGen(int i, double v) { if (i >= 0) mE.setIndex(i, v); }
  M1Gen& mE;
  double mVals[kNumParams];
  int mGen[kNumParams];
  int gKn = -1, gKv = -1, gKs = -1, gKt = -1, gKg = -1, gBend = -1, gWheel = -1, gAtv = -1;
  int mHeld[128]; int mNHeld = 0;
  int mHeldVel[128];
  int mSounding = -1;
  double mKt = 0;
  double mMeter[kM1MeterBuf] = {};
};
