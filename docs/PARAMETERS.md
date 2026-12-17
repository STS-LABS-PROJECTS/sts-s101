# STS-S101 — parameters

Every parameter the host sees, in host order (the order is the parameter id: `dsp/M1Params.h`). Ranges are in the
parameter's own units; the interface may show some of them in friendlier ones (a cutoff in Hz, a time in ms).
All 55 are automatable and saved with your project.

- [Global](#global)
- [LFO](#lfo)
- [Sub](#sub)
- [Filter](#filter)
- [Portamento](#portamento)
- [Bend](#bend)
- [Velocity](#velocity)
- [Aftertouch](#aftertouch)
- [Chorus](#chorus)
- [Delay](#delay)
- [Reverb](#reverb)

## Global

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 4 | VCO Range | 16' · 8' · 4' · 2' | 8' |
| 5 | Octave | L · M · H | M |
| 6 | VCO LFO Mod | 0 … 100 % | 0 % |
| 7 | Pulse Width | 0 … 100 % | 50 % |
| 8 | PW Source | ENV · MAN · LFO | MAN |
| 9 | Fine Tune | −50 … 50 ct | 0 ct |
| 10 | Stretch | 0 … 100 % | 0 % |
| 11 | Pulse Level | 0 … 100 % | 0 % |
| 12 | Saw Level | 0 … 100 % | 100 % |
| 15 | Noise Level | 0 … 100 % | 0 % |
| 16 | Cutoff | 0 … 100 % | 60 % |
| 17 | Resonance | 0 … 100 % | 20 % |
| 20 | Keyboard Track | 0 … 100 % | 50 % |
| 21 | VCA Mode | Gate · Env | Env |
| 22 | Env Trigger | LFO · Gate · Gate+Trig | Gate+Trig |
| 23 | Attack | 0 … 100 % | 0 % |
| 24 | Decay | 0 … 100 % | 40 % |
| 25 | Sustain | 0 … 100 % | 40 % |
| 26 | Release | 0 … 100 % | 25 % |
| 27 | Punch | 0 … 100 % | 40 % |
| 30 | Note Priority | Low · Last | Low |
| 33 | Mod Wheel Depth | 0 … 100 % | 30 % |
| 38 | Drive | 0 … 100 % | 0 % |
| 39 | Doubling | 0 … 100 % | 0 % |
| 40 | Volume | 0 … 100 % | 50 % |
| 50 | Ping-Pong | Off · On | On |

## LFO

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 0 | LFO Rate | 0 … 100 % | 50 % |
| 1 | LFO Wave | TRI · SQR · S&H · NOISE | TRI |
| 2 | LFO Sync | Free · Live | Free |
| 3 | LFO Division | 4 BAR · 1 BAR · 1/2 · 1/4 · 1/8 · 1/16 | 1/4 |

## Sub

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 13 | Sub Level | 0 … 100 % | 0 % |
| 14 | Sub Mode | −1 OCT · −2 OCT · −2 PLS | −1 OCT |

## Filter

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 18 | Filter Env | 0 … 100 % | 40 % |
| 19 | Filter LFO Mod | 0 … 100 % | 0 % |

## Portamento

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 28 | Portamento | 0 … 100 % | 30 % |
| 29 | Portamento Mode | Off · Auto · On | Off |

## Bend

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 31 | Bend to VCO | 0 … 12 | 2 |
| 32 | Bend to VCF | 0 … 100 % | 0 % |

## Velocity

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 34 | Velocity to VCF | 0 … 100 % | 0 % |
| 35 | Velocity to VCA | 0 … 100 % | 0 % |

## Aftertouch

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 36 | Aftertouch to VCF | 0 … 100 % | 0 % |
| 37 | Aftertouch to VCA | 0 … 100 % | 0 % |

## Chorus

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 41 | Chorus On | Off · On | Off |
| 42 | Chorus Rate | 0 … 100 % | 30 % |
| 43 | Chorus Depth | 0 … 100 % | 45 % |
| 44 | Chorus Mix | 0 … 100 % | 50 % |

## Delay

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 45 | Delay On | Off · On | Off |
| 46 | Delay Time | 1/16 · 1/8T · 1/8 · 1/4T · 1/8D · 1/4 · 1/4D · 1/2 | 1/8D |
| 47 | Delay Feedback | 0 … 100 % | 35 % |
| 48 | Delay Mix | 0 … 100 % | 25 % |
| 49 | Delay Tone | 0 … 100 % | 55 % |

## Reverb

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 51 | Reverb On | Off · On | Off |
| 52 | Reverb Size | 0 … 100 % | 45 % |
| 53 | Reverb Damp | 0 … 100 % | 50 % |
| 54 | Reverb Mix | 0 … 100 % | 22 % |


[← back to the README](../README.md)
