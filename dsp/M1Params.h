// STS-S101 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// The parameter table (order = the host's parameter ids: append, never reorder). ui/params.json lists the same
// parameters for the interface: change both together.
#pragma once

enum EParam {
  kLrt = 0, kLwv, kLsy, kLdv, kRng, kOctave, kVmod, kPwv, kPws, kTune, kStrch, kSqv, kSwv, kSblv, kSbm, kNzv, kCut, kRes, kFenv, kFmod, kKyb, kVcam, kEnvm, kEa, kEd, kEs, kEr, kPunch, kGlt, kGlm, kPrio, kBendv, kBendf, kWrange, kVelf, kVela, kAtf, kAta, kDrv, kDbl, kVol, kChoon, kChorate, kChodepth, kChomix, kDlyon, kDlydiv, kDlyfb, kDlymix, kDlytone, kDlypp, kRevon, kRevsize, kRevdamp, kRevmix,
  kNumParams
};

struct M1ParamSpec { const char* key; const char* name; const char* shortName; double min, max, init;
  int nEnum; const char* const* enumLabels; const char* unit; const char* gen; double scale, off; };

static const char* const kE0[] = { "TRI", "SQR", "S&H", "NOISE" };
static const char* const kE1[] = { "Free", "Live" };
static const char* const kE2[] = { "4 BAR", "1 BAR", "1/2", "1/4", "1/8", "1/16" };
static const char* const kE3[] = { "16'", "8'", "4'", "2'" };
static const char* const kE4[] = { "L", "M", "H" };
static const char* const kE5[] = { "ENV", "MAN", "LFO" };
static const char* const kE6[] = { "−1 OCT", "−2 OCT", "−2 PLS" };
static const char* const kE7[] = { "Gate", "Env" };
static const char* const kE8[] = { "LFO", "Gate", "Gate+Trig" };
static const char* const kE9[] = { "Off", "Auto", "On" };
static const char* const kE10[] = { "Low", "Last" };
static const char* const kE11[] = { "Off", "On" };
static const char* const kE12[] = { "1/16", "1/8T", "1/8", "1/4T", "1/8D", "1/4", "1/4D", "1/2" };

static const M1ParamSpec kM1Params[kNumParams] = {
  { "lrt", "LFO Rate", "LFO Rate", 0.0, 100.0, 50.0, 0, nullptr, "pct", "lrt", 0.01, 0.0 },
  { "lwv", "LFO Wave", "LFO Wave", 0.0, 3.0, 0.0, 4, kE0, "enum", "lwv", 1.0, 0.0 },
  { "lsy", "LFO Sync", "LFO Sync", 0.0, 1.0, 0.0, 2, kE1, "enum", "lsy", 1.0, 0.0 },
  { "ldv", "LFO Division", "LFO Div", 0.0, 5.0, 3.0, 6, kE2, "enum", "ldv", 1.0, 0.0 },
  { "rng", "VCO Range", "Range", 0.0, 3.0, 1.0, 4, kE3, "enum", "rng", 1.0, 0.0 },
  { "octave", "Octave", "Octave", 0.0, 2.0, 1.0, 3, kE4, "enum", "octs", 1.0, -1.0 },
  { "vmod", "VCO LFO Mod", "VCO Mod", 0.0, 100.0, 0.0, 0, nullptr, "pct", "vmod", 0.01, 0.0 },
  { "pwv", "Pulse Width", "PW", 0.0, 100.0, 50.0, 0, nullptr, "pct", "pwv", 0.01, 0.0 },
  { "pws", "PW Source", "PW Src", 0.0, 2.0, 1.0, 3, kE5, "enum", "pws", 1.0, 0.0 },
  { "tune", "Fine Tune", "Tune", -50.0, 50.0, 0.0, 0, nullptr, "cent", "tunec", 0.02, 0.0 },
  { "strch", "Stretch", "Stretch", 0.0, 100.0, 0.0, 0, nullptr, "pct", "strch", 0.01, 0.0 },
  { "sqv", "Pulse Level", "Pulse", 0.0, 100.0, 0.0, 0, nullptr, "pct", "sqv", 0.01, 0.0 },
  { "swv", "Saw Level", "Saw", 0.0, 100.0, 100.0, 0, nullptr, "pct", "swv", 0.01, 0.0 },
  { "sblv", "Sub Level", "Sub", 0.0, 100.0, 0.0, 0, nullptr, "pct", "sblv", 0.01, 0.0 },
  { "sbm", "Sub Mode", "Sub Mode", 0.0, 2.0, 0.0, 3, kE6, "enum", "sbm", 1.0, 0.0 },
  { "nzv", "Noise Level", "Noise", 0.0, 100.0, 0.0, 0, nullptr, "pct", "nzv", 0.01, 0.0 },
  { "cut", "Cutoff", "Cutoff", 0.0, 100.0, 60.0, 0, nullptr, "pct", "cut", 0.01, 0.0 },
  { "res", "Resonance", "Res", 0.0, 100.0, 20.0, 0, nullptr, "pct", "res", 0.01, 0.0 },
  { "fenv", "Filter Env", "VCF Env", 0.0, 100.0, 40.0, 0, nullptr, "pct", "fenv", 0.01, 0.0 },
  { "fmod", "Filter LFO Mod", "VCF Mod", 0.0, 100.0, 0.0, 0, nullptr, "pct", "fmod", 0.01, 0.0 },
  { "kyb", "Keyboard Track", "Kybd", 0.0, 100.0, 50.0, 0, nullptr, "pct", "kyb", 0.01, 0.0 },
  { "vcam", "VCA Mode", "VCA", 0.0, 1.0, 1.0, 2, kE7, "enum", "vcam", 1.0, 0.0 },
  { "envm", "Env Trigger", "Env Trig", 0.0, 2.0, 2.0, 3, kE8, "enum", "envm", 1.0, 0.0 },
  { "ea", "Attack", "Attack", 0.0, 100.0, 0.0, 0, nullptr, "pct", "ea", 0.01, 0.0 },
  { "ed", "Decay", "Decay", 0.0, 100.0, 40.0, 0, nullptr, "pct", "ed", 0.01, 0.0 },
  { "es", "Sustain", "Sustain", 0.0, 100.0, 40.0, 0, nullptr, "pct", "es", 0.01, 0.0 },
  { "er", "Release", "Release", 0.0, 100.0, 25.0, 0, nullptr, "pct", "er", 0.01, 0.0 },
  { "punch", "Punch", "Punch", 0.0, 100.0, 40.0, 0, nullptr, "pct", "punch", 0.01, 0.0 },
  { "glt", "Portamento", "Porta", 0.0, 100.0, 30.0, 0, nullptr, "pct", "glt", 0.01, 0.0 },
  { "glm", "Portamento Mode", "Porta Md", 0.0, 2.0, 0.0, 3, kE9, "enum", "glm", 1.0, 0.0 },
  { "prio", "Note Priority", "Priority", 0.0, 1.0, 0.0, 2, kE10, "enum", nullptr, 1.0, 0.0 },
  { "bendv", "Bend to VCO", "Bend VCO", 0.0, 12.0, 2.0, 0, nullptr, "int", "bendv", 1.0, 0.0 },
  { "bendf", "Bend to VCF", "Bend VCF", 0.0, 100.0, 0.0, 0, nullptr, "pct", "bendf", 0.01, 0.0 },
  { "wrange", "Mod Wheel Depth", "Wheel", 0.0, 100.0, 30.0, 0, nullptr, "pct", "wrange", 0.01, 0.0 },
  { "velf", "Velocity to VCF", "Vel VCF", 0.0, 100.0, 0.0, 0, nullptr, "pct", "velf", 0.01, 0.0 },
  { "vela", "Velocity to VCA", "Vel VCA", 0.0, 100.0, 0.0, 0, nullptr, "pct", "vela", 0.01, 0.0 },
  { "atf", "Aftertouch to VCF", "AT VCF", 0.0, 100.0, 0.0, 0, nullptr, "pct", "atf", 0.01, 0.0 },
  { "ata", "Aftertouch to VCA", "AT VCA", 0.0, 100.0, 0.0, 0, nullptr, "pct", "ata", 0.01, 0.0 },
  { "drv", "Drive", "Drive", 0.0, 100.0, 0.0, 0, nullptr, "pct", "drv", 0.01, 0.0 },
  { "dbl", "Doubling", "Doubling", 0.0, 100.0, 0.0, 0, nullptr, "pct", "dbl", 0.01, 0.0 },
  { "vol", "Volume", "Volume", 0.0, 100.0, 50.0, 0, nullptr, "pct", "vol", 0.02, 0.0 },
  { "choon", "Chorus On", "Chorus On", 0.0, 1.0, 0.0, 2, kE11, "enum", "choon", 1.0, 0.0 },
  { "chorate", "Chorus Rate", "Cho Rate", 0.0, 100.0, 30.0, 0, nullptr, "pct", "chorate", 0.01, 0.0 },
  { "chodepth", "Chorus Depth", "Cho Depth", 0.0, 100.0, 45.0, 0, nullptr, "pct", "chodepth", 0.01, 0.0 },
  { "chomix", "Chorus Mix", "Cho Mix", 0.0, 100.0, 50.0, 0, nullptr, "pct", "chomix", 0.01, 0.0 },
  { "dlyon", "Delay On", "Delay On", 0.0, 1.0, 0.0, 2, kE11, "enum", "dlyon", 1.0, 0.0 },
  { "dlydiv", "Delay Time", "Dly Time", 0.0, 7.0, 4.0, 8, kE12, "enum", "dlydiv", 1.0, 0.0 },
  { "dlyfb", "Delay Feedback", "Dly Fb", 0.0, 100.0, 35.0, 0, nullptr, "pct", "dlyfb", 0.01, 0.0 },
  { "dlymix", "Delay Mix", "Dly Mix", 0.0, 100.0, 25.0, 0, nullptr, "pct", "dlymix", 0.01, 0.0 },
  { "dlytone", "Delay Tone", "Dly Tone", 0.0, 100.0, 55.0, 0, nullptr, "pct", "dlytone", 0.01, 0.0 },
  { "dlypp", "Ping-Pong", "Ping-Pong", 0.0, 1.0, 1.0, 2, kE11, "enum", "dlypp", 1.0, 0.0 },
  { "revon", "Reverb On", "Reverb On", 0.0, 1.0, 0.0, 2, kE11, "enum", "revon", 1.0, 0.0 },
  { "revsize", "Reverb Size", "Rev Size", 0.0, 100.0, 45.0, 0, nullptr, "pct", "revsize", 0.01, 0.0 },
  { "revdamp", "Reverb Damp", "Rev Damp", 0.0, 100.0, 50.0, 0, nullptr, "pct", "revdamp", 0.01, 0.0 },
  { "revmix", "Reverb Mix", "Rev Mix", 0.0, 100.0, 22.0, 0, nullptr, "pct", "revmix", 0.01, 0.0 },
};

// the older plugin (with the sequencer): its parameter count, and where each of its parameters is now (−1: gone)
constexpr int kM1LegacyParams = 145;
static const int kM1LegacyMap[kM1LegacyParams] = { 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1 };

constexpr int kM1MeterLen = 544;
constexpr int kM1MeterBuf = 960;
