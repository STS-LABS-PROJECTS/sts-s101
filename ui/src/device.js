// STS-S101 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// STS-S101 · developed by Stereotape Syndicate — STS LABS
// made by the plugin build
var VERSION = "1.0.0";
var STS_MARK = [["M",0.5,0],["C",0.63261,0,0.75978,0.05268,0.85355,0.14645],["C",0.94732,0.24021,1,0.36739,1,0.5],["C",1,0.63261,0.94732,0.75978,0.85355,0.85355],["C",0.75978,0.94732,0.63261,1,0.5,1],["C",0.36739,1,0.24021,0.94732,0.14645,0.85355],["C",0.05268,0.75978,0,0.63261,0,0.5],["C",0,0.36739,0.05268,0.24021,0.14645,0.14645],["C",0.24021,0.05268,0.36739,0,0.5,0],["Z"],["M",0.5,0.11803],["C",0.45831,0.11803,0.41733,0.12485,0.37854,0.13786],["L",0.43927,0.31893],["C",0.41505,0.32705,0.3927,0.33996,0.37355,0.35687],["L",0.24711,0.21374],["C",0.24122,0.21894,0.23549,0.22433,0.22991,0.22991],["C",0.17643,0.28338,0.14045,0.35108,0.12565,0.42412],["L",0.31282,0.46206],["C",0.30775,0.4871,0.30775,0.5129,0.31282,0.53794],["L",0.12565,0.57588],["C",0.14045,0.64891,0.17643,0.71661,0.22991,0.77009],["C",0.23549,0.77567,0.24123,0.78106,0.24711,0.78626],["L",0.37355,0.64313],["C",0.3927,0.66004,0.41505,0.67295,0.43927,0.68107],["L",0.37854,0.86214],["C",0.41733,0.87515,0.45831,0.88197,0.5,0.88197],["C",0.54169,0.88197,0.58267,0.87515,0.62146,0.86214],["L",0.56073,0.68107],["C",0.58495,0.67295,0.6073,0.66004,0.62645,0.64313],["L",0.75289,0.78626],["C",0.75877,0.78106,0.76451,0.77567,0.77009,0.77009],["C",0.82357,0.71661,0.85955,0.64891,0.87435,0.57588],["L",0.68718,0.53794],["C",0.69225,0.5129,0.69225,0.4871,0.68718,0.46206],["L",0.87435,0.42412],["C",0.85955,0.35108,0.82357,0.28338,0.77009,0.22991],["C",0.76451,0.22433,0.75877,0.21894,0.75289,0.21374],["L",0.62645,0.35687],["C",0.6073,0.33996,0.58495,0.32705,0.56073,0.31893],["L",0.62146,0.13786],["C",0.58267,0.12485,0.54168,0.11803,0.5,0.11803],["Z"]];
var M = {"METER_STEP":0,"M_FC":1,"M_ENV":2,"M_AMP":3,"M_PITCH":4,"M_GATE":5,"M_NTRIG":6,"M_SCPOS":7,"M_FS":8,"M_LFO":9,"M_PW":10,"M_STEPN":11,"PAT_STRIDE":5,"ARP":100,"SCOPE":32,"SCOPE_LEN":512,"RES_OSC":0.8};
var PARAMS = [{"k":"lrt","n":"LFO Rate","s":"LFO Rate","type":"float","min":0,"max":100,"init":50,"unit":"pct","gen":"lrt","scale":0.01},{"k":"lwv","n":"LFO Wave","s":"LFO Wave","type":"enum","e":["TRI","SQR","S&H","NOISE"],"init":0,"gen":"lwv"},{"k":"lsy","n":"LFO Sync","s":"LFO Sync","type":"enum","e":["Free","Live"],"init":0,"gen":"lsy"},{"k":"ldv","n":"LFO Division","s":"LFO Div","type":"enum","e":["4 BAR","1 BAR","1/2","1/4","1/8","1/16"],"init":3,"gen":"ldv"},{"k":"rng","n":"VCO Range","s":"Range","type":"enum","e":["16'","8'","4'","2'"],"init":1,"gen":"rng"},{"k":"octave","n":"Octave","s":"Octave","type":"enum","e":["L","M","H"],"init":1,"gen":"octs","scale":1,"off":-1},{"k":"vmod","n":"VCO LFO Mod","s":"VCO Mod","type":"float","min":0,"max":100,"init":0,"unit":"pct","gen":"vmod","scale":0.01},{"k":"pwv","n":"Pulse Width","s":"PW","type":"float","min":0,"max":100,"init":50,"unit":"pct","gen":"pwv","scale":0.01},{"k":"pws","n":"PW Source","s":"PW Src","type":"enum","e":["ENV","MAN","LFO"],"init":1,"gen":"pws"},{"k":"tune","n":"Fine Tune","s":"Tune","type":"float","min":-50,"max":50,"init":0,"unit":"cent","gen":"tunec","scale":0.02},{"k":"strch","n":"Stretch","s":"Stretch","type":"float","min":0,"max":100,"init":0,"unit":"pct","gen":"strch","scale":0.01},{"k":"sqv","n":"Pulse Level","s":"Pulse","type":"float","min":0,"max":100,"init":0,"unit":"pct","gen":"sqv","scale":0.01},{"k":"swv","n":"Saw Level","s":"Saw","type":"float","min":0,"max":100,"init":100,"unit":"pct","gen":"swv","scale":0.01},{"k":"sblv","n":"Sub Level","s":"Sub","type":"float","min":0,"max":100,"init":0,"unit":"pct","gen":"sblv","scale":0.01},{"k":"sbm","n":"Sub Mode","s":"Sub Mode","type":"enum","e":["−1 OCT","−2 OCT","−2 PLS"],"init":0,"gen":"sbm"},{"k":"nzv","n":"Noise Level","s":"Noise","type":"float","min":0,"max":100,"init":0,"unit":"pct","gen":"nzv","scale":0.01},{"k":"cut","n":"Cutoff","s":"Cutoff","type":"float","min":0,"max":100,"init":60,"unit":"pct","gen":"cut","scale":0.01},{"k":"res","n":"Resonance","s":"Res","type":"float","min":0,"max":100,"init":20,"unit":"pct","gen":"res","scale":0.01},{"k":"fenv","n":"Filter Env","s":"VCF Env","type":"float","min":0,"max":100,"init":40,"unit":"pct","gen":"fenv","scale":0.01},{"k":"fmod","n":"Filter LFO Mod","s":"VCF Mod","type":"float","min":0,"max":100,"init":0,"unit":"pct","gen":"fmod","scale":0.01},{"k":"kyb","n":"Keyboard Track","s":"Kybd","type":"float","min":0,"max":100,"init":50,"unit":"pct","gen":"kyb","scale":0.01},{"k":"vcam","n":"VCA Mode","s":"VCA","type":"enum","e":["Gate","Env"],"init":1,"gen":"vcam"},{"k":"envm","n":"Env Trigger","s":"Env Trig","type":"enum","e":["LFO","Gate","Gate+Trig"],"init":2,"gen":"envm"},{"k":"ea","n":"Attack","s":"Attack","type":"float","min":0,"max":100,"init":0,"unit":"pct","gen":"ea","scale":0.01},{"k":"ed","n":"Decay","s":"Decay","type":"float","min":0,"max":100,"init":40,"unit":"pct","gen":"ed","scale":0.01},{"k":"es","n":"Sustain","s":"Sustain","type":"float","min":0,"max":100,"init":40,"unit":"pct","gen":"es","scale":0.01},{"k":"er","n":"Release","s":"Release","type":"float","min":0,"max":100,"init":25,"unit":"pct","gen":"er","scale":0.01},{"k":"punch","n":"Punch","s":"Punch","type":"float","min":0,"max":100,"init":40,"unit":"pct","gen":"punch","scale":0.01},{"k":"glt","n":"Portamento","s":"Porta","type":"float","min":0,"max":100,"init":30,"unit":"pct","gen":"glt","scale":0.01},{"k":"glm","n":"Portamento Mode","s":"Porta Md","type":"enum","e":["Off","Auto","On"],"init":0,"gen":"glm"},{"k":"prio","n":"Note Priority","s":"Priority","type":"enum","e":["Low","Last"],"init":0,"gen":null},{"k":"bendv","n":"Bend to VCO","s":"Bend VCO","type":"float","min":0,"max":12,"init":2,"unit":"int","gen":"bendv","scale":1},{"k":"bendf","n":"Bend to VCF","s":"Bend VCF","type":"float","min":0,"max":100,"init":0,"unit":"pct","gen":"bendf","scale":0.01},{"k":"wrange","n":"Mod Wheel Depth","s":"Wheel","type":"float","min":0,"max":100,"init":30,"unit":"pct","gen":"wrange","scale":0.01},{"k":"velf","n":"Velocity to VCF","s":"Vel VCF","type":"float","min":0,"max":100,"init":0,"unit":"pct","gen":"velf","scale":0.01},{"k":"vela","n":"Velocity to VCA","s":"Vel VCA","type":"float","min":0,"max":100,"init":0,"unit":"pct","gen":"vela","scale":0.01},{"k":"atf","n":"Aftertouch to VCF","s":"AT VCF","type":"float","min":0,"max":100,"init":0,"unit":"pct","gen":"atf","scale":0.01},{"k":"ata","n":"Aftertouch to VCA","s":"AT VCA","type":"float","min":0,"max":100,"init":0,"unit":"pct","gen":"ata","scale":0.01},{"k":"drv","n":"Drive","s":"Drive","type":"float","min":0,"max":100,"init":0,"unit":"pct","gen":"drv","scale":0.01},{"k":"dbl","n":"Doubling","s":"Doubling","type":"float","min":0,"max":100,"init":0,"unit":"pct","gen":"dbl","scale":0.01},{"k":"vol","n":"Volume","s":"Volume","type":"float","min":0,"max":100,"init":50,"unit":"pct","gen":"vol","scale":0.02},{"k":"choon","n":"Chorus On","s":"Chorus On","type":"enum","e":["Off","On"],"init":0,"gen":"choon"},{"k":"chorate","n":"Chorus Rate","s":"Cho Rate","type":"float","min":0,"max":100,"init":30,"unit":"pct","gen":"chorate","scale":0.01},{"k":"chodepth","n":"Chorus Depth","s":"Cho Depth","type":"float","min":0,"max":100,"init":45,"unit":"pct","gen":"chodepth","scale":0.01},{"k":"chomix","n":"Chorus Mix","s":"Cho Mix","type":"float","min":0,"max":100,"init":50,"unit":"pct","gen":"chomix","scale":0.01},{"k":"dlyon","n":"Delay On","s":"Delay On","type":"enum","e":["Off","On"],"init":0,"gen":"dlyon"},{"k":"dlydiv","n":"Delay Time","s":"Dly Time","type":"enum","e":["1/16","1/8T","1/8","1/4T","1/8D","1/4","1/4D","1/2"],"init":4,"gen":"dlydiv"},{"k":"dlyfb","n":"Delay Feedback","s":"Dly Fb","type":"float","min":0,"max":100,"init":35,"unit":"pct","gen":"dlyfb","scale":0.01},{"k":"dlymix","n":"Delay Mix","s":"Dly Mix","type":"float","min":0,"max":100,"init":25,"unit":"pct","gen":"dlymix","scale":0.01},{"k":"dlytone","n":"Delay Tone","s":"Dly Tone","type":"float","min":0,"max":100,"init":55,"unit":"pct","gen":"dlytone","scale":0.01},{"k":"dlypp","n":"Ping-Pong","s":"Ping-Pong","type":"enum","e":["Off","On"],"init":1,"gen":"dlypp"},{"k":"revon","n":"Reverb On","s":"Reverb On","type":"enum","e":["Off","On"],"init":0,"gen":"revon"},{"k":"revsize","n":"Reverb Size","s":"Rev Size","type":"float","min":0,"max":100,"init":45,"unit":"pct","gen":"revsize","scale":0.01},{"k":"revdamp","n":"Reverb Damp","s":"Rev Damp","type":"float","min":0,"max":100,"init":50,"unit":"pct","gen":"revdamp","scale":0.01},{"k":"revmix","n":"Reverb Mix","s":"Rev Mix","type":"float","min":0,"max":100,"init":22,"unit":"pct","gen":"revmix","scale":0.01}];
var RANGES = ["16'","8'","4'","2'"];
var LFO_WAVES = ["TRI","SQR","S&H","NOISE"];
var LFO_DIVS = ["4 BAR","1 BAR","1/2","1/4","1/8","1/16"];
var PW_SOURCES = ["ENV","MAN","LFO"];
var SUB_MODES = ["−1 OCT","−2 OCT","−2 PLS"];
var FACTORY = [{"name":"Bass","presets":[{"n":"Init","s":{"lrt":50,"lwv":0,"lsy":0,"ldv":3,"rng":1,"octave":1,"vmod":0,"pwv":50,"pws":1,"tune":0,"strch":0,"sqv":0,"swv":100,"sblv":0,"sbm":0,"nzv":0,"cut":60,"res":20,"fenv":40,"fmod":0,"kyb":50,"vcam":1,"envm":2,"ea":0,"ed":40,"es":40,"er":25,"punch":40,"glt":30,"glm":0,"prio":0,"bendv":2,"bendf":0,"wrange":30,"velf":0,"vela":0,"atf":0,"ata":0,"drv":0,"dbl":0,"vol":50,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Rubber Bass","s":{"lrt":50,"lwv":0,"lsy":0,"ldv":3,"rng":1,"octave":1,"vmod":0,"pwv":30,"pws":1,"tune":0,"strch":0,"sqv":70,"swv":0,"sblv":80,"sbm":0,"nzv":0,"cut":36,"res":35,"fenv":40,"fmod":0,"kyb":50,"vcam":1,"envm":2,"ea":0,"ed":5.3,"es":10,"er":0.3,"punch":60,"glt":30,"glm":0,"prio":0,"bendv":2,"bendf":0,"wrange":30,"velf":0,"vela":0,"atf":0,"ata":0,"drv":20,"dbl":0,"vol":50,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Deep Sub","s":{"lrt":50,"lwv":0,"lsy":0,"ldv":3,"rng":1,"octave":1,"vmod":0,"pwv":10,"pws":1,"tune":0,"strch":0,"sqv":30,"swv":0,"sblv":100,"sbm":0,"nzv":0,"cut":30,"res":10,"fenv":20,"fmod":0,"kyb":40,"vcam":1,"envm":2,"ea":0,"ed":16.1,"es":60,"er":2.3,"punch":40,"glt":30,"glm":0,"prio":0,"bendv":2,"bendf":0,"wrange":30,"velf":0,"vela":0,"atf":0,"ata":0,"drv":0,"dbl":0,"vol":50,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Electro Zap","s":{"lrt":50,"lwv":0,"lsy":0,"ldv":3,"rng":1,"octave":1,"vmod":0,"pwv":50,"pws":1,"tune":0,"strch":0,"sqv":0,"swv":100,"sblv":0,"sbm":0,"nzv":0,"cut":22,"res":55,"fenv":85,"fmod":0,"kyb":40,"vcam":1,"envm":2,"ea":0,"ed":0.5,"es":0,"er":0,"punch":80,"glt":30,"glm":0,"prio":0,"bendv":2,"bendf":0,"wrange":30,"velf":0,"vela":0,"atf":0,"ata":0,"drv":30,"dbl":0,"vol":50,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Synth-Pop Drive","s":{"lrt":50,"lwv":0,"lsy":0,"ldv":3,"rng":1,"octave":1,"vmod":0,"pwv":20,"pws":1,"tune":0,"strch":0,"sqv":40,"swv":80,"sblv":30,"sbm":0,"nzv":0,"cut":42,"res":20,"fenv":30,"fmod":0,"kyb":50,"vcam":1,"envm":2,"ea":0,"ed":9.1,"es":30,"er":0.5,"punch":50,"glt":30,"glm":0,"prio":0,"bendv":2,"bendf":0,"wrange":30,"velf":0,"vela":0,"atf":0,"ata":0,"drv":0,"dbl":30,"vol":50,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Wide Drive Bass","s":{"lrt":50,"lwv":0,"lsy":0,"ldv":3,"rng":1,"octave":1,"vmod":0,"pwv":30,"pws":1,"tune":0,"strch":0,"sqv":50,"swv":100,"sblv":50,"sbm":0,"nzv":0,"cut":38,"res":45,"fenv":45,"fmod":0,"kyb":50,"vcam":1,"envm":2,"ea":0,"ed":9.1,"es":25,"er":0.5,"punch":50,"glt":30,"glm":0,"prio":0,"bendv":2,"bendf":0,"wrange":30,"velf":0,"vela":30,"atf":0,"ata":0,"drv":60,"dbl":85,"vol":50,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}}]},{"name":"Acid & Lead","presets":[{"n":"Acid Line","s":{"lrt":50,"lwv":0,"lsy":0,"ldv":3,"rng":1,"octave":1,"vmod":0,"pwv":50,"pws":1,"tune":0,"strch":0,"sqv":0,"swv":100,"sblv":0,"sbm":0,"nzv":0,"cut":30,"res":74,"fenv":55,"fmod":0,"kyb":30,"vcam":1,"envm":2,"ea":0,"ed":6.3,"es":0,"er":0.1,"punch":50,"glt":22,"glm":1,"prio":0,"bendv":2,"bendf":0,"wrange":30,"velf":40,"vela":30,"atf":0,"ata":0,"drv":35,"dbl":0,"vol":50,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"PWM Lead","s":{"lrt":35,"lwv":0,"lsy":0,"ldv":3,"rng":2,"octave":1,"vmod":6,"pwv":60,"pws":2,"tune":0,"strch":0,"sqv":100,"swv":0,"sblv":0,"sbm":0,"nzv":0,"cut":60,"res":25,"fenv":25,"fmod":0,"kyb":50,"vcam":1,"envm":2,"ea":1.5,"ed":20.4,"es":70,"er":11,"punch":30,"glt":30,"glm":1,"prio":0,"bendv":2,"bendf":0,"wrange":30,"velf":0,"vela":0,"atf":0,"ata":0,"drv":0,"dbl":55,"vol":50,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Squelch Lead","s":{"lrt":50,"lwv":0,"lsy":0,"ldv":3,"rng":2,"octave":1,"vmod":0,"pwv":30,"pws":1,"tune":0,"strch":0,"sqv":50,"swv":80,"sblv":0,"sbm":0,"nzv":0,"cut":45,"res":65,"fenv":50,"fmod":0,"kyb":60,"vcam":1,"envm":2,"ea":0,"ed":16.1,"es":50,"er":6.3,"punch":40,"glt":35,"glm":2,"prio":0,"bendv":2,"bendf":0,"wrange":30,"velf":0,"vela":0,"atf":0,"ata":0,"drv":50,"dbl":0,"vol":50,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}}]},{"name":"Seq & FX","presets":[{"n":"Chip Arp","s":{"lrt":50,"lwv":0,"lsy":0,"ldv":3,"rng":2,"octave":1,"vmod":0,"pwv":80,"pws":0,"tune":0,"strch":0,"sqv":100,"swv":0,"sblv":0,"sbm":0,"nzv":0,"cut":80,"res":10,"fenv":10,"fmod":0,"kyb":50,"vcam":1,"envm":2,"ea":0,"ed":2.3,"es":20,"er":0.3,"punch":70,"glt":30,"glm":0,"prio":0,"bendv":2,"bendf":0,"wrange":30,"velf":0,"vela":0,"atf":0,"ata":0,"drv":0,"dbl":0,"vol":50,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"S&H Blips","s":{"lrt":55,"lwv":2,"lsy":0,"ldv":3,"rng":1,"octave":1,"vmod":0,"pwv":30,"pws":1,"tune":0,"strch":0,"sqv":50,"swv":50,"sblv":0,"sbm":0,"nzv":0,"cut":45,"res":70,"fenv":30,"fmod":70,"kyb":60,"vcam":1,"envm":0,"ea":0,"ed":1,"es":0,"er":25,"punch":60,"glt":30,"glm":0,"prio":0,"bendv":2,"bendf":0,"wrange":30,"velf":0,"vela":0,"atf":0,"ata":0,"drv":0,"dbl":0,"vol":50,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Noise Kit","s":{"lrt":50,"lwv":0,"lsy":0,"ldv":3,"rng":1,"octave":1,"vmod":0,"pwv":50,"pws":1,"tune":0,"strch":0,"sqv":0,"swv":0,"sblv":0,"sbm":0,"nzv":100,"cut":80,"res":30,"fenv":30,"fmod":0,"kyb":100,"vcam":1,"envm":2,"ea":0,"ed":0.5,"es":0,"er":0.1,"punch":100,"glt":30,"glm":0,"prio":0,"bendv":2,"bendf":0,"wrange":30,"velf":0,"vela":0,"atf":0,"ata":0,"drv":0,"dbl":0,"vol":50,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Singing Filter","s":{"lrt":50,"lwv":0,"lsy":0,"ldv":3,"rng":1,"octave":1,"vmod":5,"pwv":50,"pws":1,"tune":0,"strch":0,"sqv":0,"swv":0,"sblv":0,"sbm":0,"nzv":0,"cut":42,"res":88,"fenv":40,"fmod":0,"kyb":100,"vcam":1,"envm":2,"ea":9.9,"ed":40,"es":100,"er":12.3,"punch":40,"glt":35,"glm":1,"prio":0,"bendv":2,"bendf":0,"wrange":30,"velf":0,"vela":0,"atf":0,"ata":0,"drv":0,"dbl":0,"vol":50,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}}]}];
var SOUND_KEYS = ["lrt","lwv","lsy","ldv","rng","octave","vmod","pwv","pws","tune","strch","sqv","swv","sblv","sbm","nzv","cut","res","fenv","fmod","kyb","vcam","envm","ea","ed","es","er","punch","glt","glm","prio","bendv","bendf","wrange","velf","vela","atf","ata","drv","dbl","vol","choon","chorate","chodepth","chomix","dlyon","dlydiv","dlyfb","dlymix","dlytone","dlypp","revon","revsize","revdamp","revmix"];
var PRODUCT = 'STS-S101', ON_ACCENT = [0.03, 0.06, 0.14];

//
// The STS family look, shared by the devices' faces (v8ui): colours, type, rounded panels, glow strokes, knobs,
// pills, segmented switches, number fields, icon buttons, selectors, the STS mark and wordmark. The device's own
// script defines what these read: R (hit regions), hover, drag, shown / vals / spec (parameter values), fmt()
// (value text), noteFlash, spin, VERSION, STS_MARK.

var LIME = [0.79, 1.0, 0.32], PINK = [1.0, 0.34, 0.56], CYAN = [0.32, 0.84, 1.0], BLUE = [0.47, 0.6, 1.0], AMBER = [1.0, 0.74, 0.32];
var ORANGE = [1.0, 0.56, 0.2], RED = [1.0, 0.38, 0.33], VIOLET = [0.66, 0.5, 1.0];
// each STS device has its own colour (STS-ACID lime): ACCENT, and the gradients of its mark and wordmark
var ACCENT = LIME, MARK_A = LIME, MARK_B = CYAN, WORD_B = [0.45, 1, 0.8];
var INK = [0.92, 0.93, 0.95], DIM = [0.52, 0.54, 0.6], FAINT = [0.33, 0.35, 0.4];
var F_BOLD = 'Ableton Sans Bold', F_MED = 'Ableton Sans Medium', F_LIGHT = 'Ableton Sans Light';
var g = mgraphics;
// where the face runs: 'live' (the Max for Live device) or 'plugin' (the VST3/CLAP build defines HOST_KIND before this file)
var HOST = typeof HOST_KIND !== 'undefined' ? HOST_KIND : 'live';
function rgba(c, a) { g.set_source_rgba(c[0], c[1], c[2], a === undefined ? 1 : a); }
function mix(c, d, t) { return [c[0] + (d[0] - c[0]) * t, c[1] + (d[1] - c[1]) * t, c[2] + (d[2] - c[2]) * t]; }
function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
function rr(x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  g.new_path(); g.move_to(x + r, y); g.line_to(x + w - r, y); g.arc(x + w - r, y + r, r, -Math.PI / 2, 0); g.line_to(x + w, y + h - r);
  g.arc(x + w - r, y + h - r, r, 0, Math.PI / 2); g.line_to(x + r, y + h); g.arc(x + r, y + h - r, r, Math.PI / 2, Math.PI); g.line_to(x, y + r);
  g.arc(x + r, y + r, r, Math.PI, 1.5 * Math.PI); g.close_path();
}
function vgrad(y0, y1, stops) { var p = g.pattern_create_linear(0, y0, 0, y1); stops.forEach(function (s) { p.add_color_stop_rgba(s[0], s[1][0], s[1][1], s[1][2], s[2]); }); g.set_source(p); }
function font(f, size) { g.select_font_face(f); g.set_font_size(size); }
/** text with letter spacing; align 0 left, 0.5 centre, 1 right; returns the width */
function text(str, x, y, f, size, col, a, align, track) {
  font(f, size); track = track || 0; str = '' + str;
  var w = 0, ws = []; for (var i = 0; i < str.length; i++) { var cw = g.text_measure(str[i])[0]; ws.push(cw); w += cw; } w += track * Math.max(0, str.length - 1);
  var cx = x - w * (align || 0);
  if (col) rgba(col, a);
  if (!track) { g.move_to(cx, y); g.show_text(str); return w; }
  for (var k = 0; k < str.length; k++) { g.move_to(cx, y); g.show_text(str[k]); cx += ws[k] + track; }
  return w;
}
/** stroke the current path as a soft glow + core */
function glowStroke(col, a, width) {
  g.set_line_cap('round');
  rgba(col, 0.06 * a); g.set_line_width(width * 5); g.stroke_preserve();
  rgba(col, 0.14 * a); g.set_line_width(width * 2.6); g.stroke_preserve();
  rgba(col, a); g.set_line_width(width); g.stroke();
}
/** a section of the face: no card around it (v2, flat) — an open zone with a hairline on its left */
function panel(x, y, w, h) {
  if (x > 12) { g.new_path(); g.move_to(x - 3.5, y + 10); g.line_to(x - 3.5, y + h - 10); rgba([1, 1, 1], 0.07); g.set_line_width(1); g.stroke(); }
}
/** a section with its name: a small accent dot and the label, nothing boxed */
function stsSection(x, w, name, col) {
  panel(x, 6, w, 157);
  if (name) { g.new_path(); g.arc(x + 12.5, 17, 1.8, 0, 2 * Math.PI); rgba(col || ACCENT, 0.9); g.fill(); text(name, x + 19, 20, F_BOLD, 7.5, DIM, 1, 0, 1.6); }
}
/** an LED (a lamp with a soft halo when lit) */
function stsLed(cx, cy, on, col) {
  if (on) { var h = g.pattern_create_radial(cx, cy, 0, cx, cy, 7); h.add_color_stop_rgba(0, col[0], col[1], col[2], 0.45); h.add_color_stop_rgba(1, col[0], col[1], col[2], 0); g.set_source(h); g.new_path(); g.arc(cx, cy, 7, 0, 2 * Math.PI); g.fill(); }
  g.new_path(); g.arc(cx, cy, 2.6, 0, 2 * Math.PI); rgba(on ? mix(col, [1, 1, 1], 0.3) : [0.2, 0.21, 0.23], 1); g.fill();
}
/** a flat key: a soft fill, tinted when on (no outline) */
function stsKey(x, y, w, h, on, col, hot) {
  rr(x, y, w, h, Math.min(5, h / 2)); if (on) rgba(col, hot ? 0.24 : 0.17); else rgba([1, 1, 1], hot ? 0.09 : 0.05); g.fill();
}
/** a switch with an LED and its label (the family's on / off control) */
function stsLedSwitch(id, x, y, w, label, on, col, key, value) {
  var hot = hover === id, h = 16; R.push({ id: id, kind: 'toggle', extra: key, x: x, y: y, w: w, h: h });
  stsKey(x, y, w, h, on, col, hot); stsLed(x + 8.5, y + h / 2, on, col);
  if (value) text(value, x + 16 + (w - 20) / 2, y + 11.5, F_MED, 8.5, col, 1, 0.5, 0.2);
  else text(label, x + 16 + (w - 20) / 2, y + 11, F_BOLD, 7.5, on ? INK : DIM, 1, 0.5, 0.8);
}
/** the page tabs: words in a column, the page shown in the accent with a bar beside it (no boxes); the SEQ tab
 *  pulses with the steps while the sequencer runs */
function stsPageTabs(x, w, labels, seqIndex, running, onText) {
  panel(x, 6, w, 157);
  var th = 151 / labels.length;
  for (var i = 0; i < labels.length; i++) {
    var ty = 9 + i * th, sel = page === i, id = 'page:' + i, hot = hover === id;
    R.push({ id: id, kind: 'page', n: i, x: x, y: ty, w: w, h: th });
    if (sel) { rr(x + 1, ty + 5, 2.5, th - 10, 1.25); rgba(ACCENT, 1); g.fill(); rr(x + 5, ty + 2, w - 7, th - 4, 5); rgba(ACCENT, 0.1); g.fill(); }
    var run = i === seqIndex && !sel && running, pl = 0.55 + 0.45 * (seqCur >= 0 ? seqFlash[seqCur] : 0);
    var tc = sel ? ACCENT : run ? ACCENT : hot ? INK : DIM, ta = run ? pl : 1;
    if (th < 36) text(labels[i], x + w / 2 + 2, ty + th / 2 + 2.8, F_BOLD, 7.5, tc, ta, 0.5, 0.4);   // short tabs: the word across
    else { g.save(); g.translate(x + w / 2 + 4.6, ty + th / 2); g.rotate(-Math.PI / 2); text(labels[i], 0, 0, F_BOLD, 7.5, tc, ta, 0.5, 1.4); g.restore(); }
  }
}
/** the sequencer's mode switch — the same control, in the same place (the SEQ header's left end), on every device:
 *  OFF | SEQ (| ARP) */
function stsSeqMode(x, y, k, labels) { segmented('sw:' + k, k, x, y, 34 * labels.length, 16, labels, ACCENT); return x + 34 * labels.length + 4; }
/** the sequencer's clock: FREE (its own tempo) | LIVE (Live's transport; HOST in the plugin), then the tempo field */
function stsSeqSync(x, y, k, live) {
  segmented('sw:' + k, k, x, y, 60, 16, ['FREE', HOST === 'plugin' ? 'HOST' : 'LIVE'], ACCENT);
  field('f:bpm', 'bpm', x + 64, y, 52, 16, live ? 'SYNC' : vals.bpm.toFixed(1), 'BPM', live);
  return x + 120;
}


var A0 = 0.75 * Math.PI, SWEEP = 1.5 * Math.PI;
/** quiet: no label / value text under it (its label is drawn by someone else, e.g. a switch) */
function knob(k, cx, cy, r, label, col, quiet) {
  var p = spec[k], t = clamp01((shown[k] - p.min) / (p.max - p.min)), bip = p.min < 0, id = 'k:' + k;
  var hot = hover === id || (drag && drag.id === id);
  R.push({ id: id, kind: 'knob', k: k, x: cx - r - 6, y: cy - r - 6, w: 2 * r + 12, h: 2 * r + 22 });
  var tr = r + 4.5, a = A0 + t * SWEEP, from = bip ? 1.5 * Math.PI : A0;
  g.set_line_cap('round');
  g.new_path(); g.arc(cx, cy, tr, A0, A0 + SWEEP); rgba([1, 1, 1], hot ? 0.12 : 0.065); g.set_line_width(2.2); g.stroke();
  if (Math.abs(a - from) > 0.01) { g.new_path(); if (a >= from) g.arc(cx, cy, tr, from, a); else g.arc(cx, cy, tr, a, from); glowStroke(col, hot ? 1 : 0.92, 2.2); }
  // body: a flat disc, lit softly from above (v2: no rim, no drop shadow)
  vgrad(cy - r, cy + r, [[0, [hot ? 0.25 : 0.21, hot ? 0.255 : 0.215, hot ? 0.28 : 0.235], 1], [1, [0.115, 0.12, 0.135], 1]]);
  g.new_path(); g.arc(cx, cy, r, 0, 2 * Math.PI); g.fill();
  // pointer
  var ca = Math.cos(a), sa = Math.sin(a);
  g.new_path(); g.move_to(cx + ca * r * 0.32, cy + sa * r * 0.32); g.line_to(cx + ca * r * 0.78, cy + sa * r * 0.78);
  g.set_line_cap('round'); rgba(INK, 0.95); g.set_line_width(r > 16 ? 2.4 : 2); g.stroke();
  // label, or the value while hovered / dragged
  var ly = cy + r + 15;
  if (quiet) return;
  if (hot) text(fmt(k, vals[k]), cx, ly, F_MED, 9, col, 1, 0.5, 0.3);
  else text(label, cx, ly, F_BOLD, 7.5, DIM, 1, 0.5, 1.2);
}
function pill(id, x, y, w, h, label, on, col, kind, extra, size) {
  var hot = hover === id; R.push({ id: id, kind: kind || 'button', x: x, y: y, w: w, h: h, extra: extra });
  rr(x, y, w, h, h / 2);
  if (on) { vgrad(y, y + h, [[0, col, 0.95], [1, mix(col, [0, 0, 0], 0.18), 0.95]]); g.fill(); rr(x, y, w, h, h / 2); glowStroke(col, 0.5, 1); }
  else { rgba([1, 1, 1], hot ? 0.1 : 0.055); g.fill(); }
  if (label) text(label, x + w / 2, y + h / 2 + (size || 7.5) * 0.4, F_BOLD, size || 7.5, on ? [0.06, 0.07, 0.05] : (hot ? INK : DIM), 1, 0.5, size ? 0.6 : 1);
}
function segmented(id, k, x, y, w, h, labels, col) {
  var n = labels.length, sw = w / n, pos = shown[k], hot = hover === id;
  R.push({ id: id, kind: 'seg', k: k, x: x, y: y, w: w, h: h, n: n });
  rr(x, y, w, h, h / 2); rgba(hot ? [1, 1, 1] : [0, 0, 0], hot ? 0.07 : 0.3); g.fill();
  var kx = x + 2 + pos * sw; rr(kx, y + 2, sw - 4, h - 4, (h - 4) / 2); vgrad(y, y + h, [[0, col, 1], [1, mix(col, [0, 0, 0], 0.2), 1]]); g.fill();
  rr(kx, y + 2, sw - 4, h - 4, (h - 4) / 2); glowStroke(col, 0.35, 1);
  for (var i = 0; i < n; i++) { var on = Math.round(vals[k]) === i; text(labels[i], x + sw * (i + 0.5), y + h / 2 + 3, F_BOLD, 7.5, on ? [0.06, 0.07, 0.05] : DIM, 1, 0.5, 1); }
}
function field(id, k, x, y, w, h, value, unit, dim) {
  var hot = hover === id || (drag && drag.id === id); R.push({ id: id, kind: 'field', k: k, x: x, y: y, w: w, h: h });
  rr(x, y, w, h, 4); rgba([0, 0, 0], 0.3); g.fill(); if (hot) { rr(x + 0.5, y + 0.5, w - 1, h - 1, 4); rgba(ACCENT, 0.5); g.set_line_width(1); g.stroke(); }
  var vw = text(value, x + 7, y + h / 2 + 3.5, F_MED, 10, dim ? FAINT : INK, 1, 0, 0);
  text(unit, x + 11 + vw, y + h / 2 + 3, F_BOLD, 7.5, dim ? FAINT : DIM, 1, 0, 1);
}
function iconButton(id, x, y, w, h, draw) {
  var hot = hover === id; R.push({ id: id, kind: 'button', x: x, y: y, w: w, h: h });
  rr(x, y, w, h, 4); rgba([1, 1, 1], hot ? 0.1 : 0.045); g.fill();
  rgba(hot ? INK : DIM, 1); g.set_line_width(1.4); g.set_line_cap('round'); draw(x + w / 2, y + h / 2);
}
function chevron(cx, cy, d, hot) { g.new_path(); g.move_to(cx - d * 2, cy - 3.5); g.line_to(cx + d * 2, cy); g.line_to(cx - d * 2, cy + 3.5); rgba(hot ? ACCENT : DIM, 1); g.set_line_width(1.4); g.set_line_cap('round'); g.stroke(); }
function arrow(cx, cy, d) { g.new_path(); g.move_to(cx - d * 4, cy); g.line_to(cx + d * 4, cy); g.move_to(cx + d * 1, cy - 3); g.line_to(cx + d * 4, cy); g.line_to(cx + d * 1, cy + 3); g.stroke(); }

var spin = 0;
function stsMark(cx, cy, size, angle) {
  var ca = Math.cos(angle), sa = Math.sin(angle), px = function (u, v) { var X = (u - 0.5) * size, Y = (v - 0.5) * size; return [cx + X * ca - Y * sa, cy + X * sa + Y * ca]; };
  g.new_path();
  for (var i = 0; i < STS_MARK.length; i++) {
    var c = STS_MARK[i], a1, a2, a3;
    if (c[0] === 'M') { a1 = px(c[1], c[2]); g.move_to(a1[0], a1[1]); }
    else if (c[0] === 'L') { a1 = px(c[1], c[2]); g.line_to(a1[0], a1[1]); }
    else if (c[0] === 'C') { a1 = px(c[1], c[2]); a2 = px(c[3], c[4]); a3 = px(c[5], c[6]); g.curve_to(a1[0], a1[1], a2[0], a2[1], a3[0], a3[1]); }
    else g.close_path();
  }
}
function markFill(cx, cy, size) { var p = g.pattern_create_linear(cx - size / 2, cy - size / 2, cx + size / 2, cy + size / 2); p.add_color_stop_rgba(0, MARK_A[0], MARK_A[1], MARK_A[2], 1); p.add_color_stop_rgba(1, MARK_B[0], MARK_B[1], MARK_B[2], 1); g.set_source(p); }
function logo(x, y, word) {
  var cx = x + 11, cy = y + 11.5, size = 22.5;
  R.push({ id: 'logo', kind: 'button', x: x - 4, y: y - 4, w: 138, h: 28 });
  if (noteFlash > 0.02) { stsMark(cx, cy, size * (1.06 + 0.12 * (1 - noteFlash)), spin); rgba(ACCENT, 0.3 * noteFlash); g.fill(); }
  stsMark(cx, cy, size, spin); markFill(cx, cy, size); g.fill();
  // wordmark
  var tx = x + 28, by = y + 17.5;
  var w1 = text('STS', tx, by, F_LIGHT, 15, INK, 0.95, 0, 1.2);
  rr(tx + w1 + 2.5, by - 6.2, 5, 2.2, 1.1); rgba(ACCENT, 0.9); g.fill();
  var ax = tx + w1 + 10, lg = g.pattern_create_linear(ax, 0, ax + 44, 0); lg.add_color_stop_rgba(0, ACCENT[0], ACCENT[1], ACCENT[2], 1); lg.add_color_stop_rgba(1, WORD_B[0], WORD_B[1], WORD_B[2], 1);
  rgba(ACCENT, 0.08 + 0.3 * noteFlash); [[-0.7, 0], [0.7, 0], [0, -0.7], [0, 0.7]].forEach(function (d) { text(word, ax + d[0], by + d[1], F_BOLD, 15, null, 1, 0, 1.4); });
  g.set_source(lg); var wA = text(word, ax, by, F_BOLD, 15, null, 1, 0, 1.4);
  text('v' + VERSION.split('.').slice(0, 2).join('.'), ax + wA + 5, by - 0.5, F_BOLD, 7.5, DIM, 1, 0, 0.6);
}
function fit(t, maxw, f, size, track) {
  font(f, size); var wOf = function (q) { return g.text_measure(q)[0] + track * Math.max(0, q.length - 1); };
  if (wOf(t) <= maxw) return t; while (t.length > 1 && wOf(t + '…') > maxw) t = t.slice(0, -1); return t + '…';
}
// the browser, over the display: bank tabs, a two-column list, actions
function selector(id, x, y, w, h, label, col) {
  var hot = hover === id + ':prev' || hover === id + ':next' || hover === id;
  R.push({ id: id + ':prev', kind: 'gsel', key: id, d: -1, x: x, y: y, w: 18, h: h }, { id: id + ':next', kind: 'gsel', key: id, d: 1, x: x + w - 18, y: y, w: 18, h: h }, { id: id, kind: 'gsel', key: id, d: 1, x: x + 18, y: y, w: w - 36, h: h });
  rr(x, y, w, h, h / 2); rgba(hot ? col : [0, 0, 0], hot ? 0.12 : 0.3); g.fill();
  chevron(x + 10, y + h / 2, -1, hover === id + ':prev'); chevron(x + w - 10, y + h / 2, 1, hover === id + ':next');
  text(fit(label, w - 34, F_BOLD, h < 18 ? 7.5 : 8, 0.9), x + w / 2, y + h / 2 + 3, F_BOLD, h < 18 ? 7.5 : 8, col, 1, 0.5, 0.9);
}
function hz(f) { return f >= 1000 ? (f / 1000).toFixed(f >= 10000 ? 1 : 2) + ' kHz' : Math.round(f) + ' Hz'; }
function noteName(n) { n = Math.round(n); return NAMES[((n % 12) + 12) % 12] + (Math.floor(n / 12) - 2); }

//
// STS-S101 — the whole device face + brain (one embedded v8ui), drawn with the STS kit.
// Injected by the build: VERSION, STS_MARK, M (meter layout), PARAMS, RANGES, LFO_WAVES, LFO_DIVS, PW_SOURCES, SUB_MODES.
// The Live parameters stay as hidden live.* objects; this script draws every control, edits them through those
// objects, forwards them to gen~ (value × scale + off), plays MIDI (a mono note stack with low- or last-note
// priority, pitch bend, the mod wheel, aftertouch) and animates the display from the engine's meter buffer.
//
// Messages in:  bufnames <meter> · midinote <pitch> <velocity> · bend <value> · cc <number> <value> · touch <value>
// Messages out: outlet 0 <gen param> <value> (to gen~) · outlet 1 (reserved for the preset dialogs)

inlets = 1;
outlets = 2;
var PATCHER = this.patcher;
mgraphics.init();
mgraphics.relative_coords = 0;
mgraphics.autofill = 0;

// STS-S101's colours in the family: cobalt (its accent), ice silver (the second colour), a soft red for the rec light
var COBALT = [0.33, 0.55, 1.0], ICE = [0.78, 0.88, 1.0], SKY = [0.45, 0.82, 1.0], RECRED = [1.0, 0.36, 0.34], CORAL = RECRED;
ACCENT = COBALT; MARK_A = COBALT; MARK_B = SKY; WORD_B = [0.6, 0.85, 1.0];
var PRODUCT = PRODUCT || 'STS-S101';

// ==== brain =============================================================================================
var vals = {}, spec = {}, buf = { meter: null, pat: null }, listeners = [], held = [], kt = 0, sounding = -1;
var NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
PARAMS.forEach(function (p) { vals[p.k] = p.init; spec[p.k] = p; });
function bufnames(m, pt) {
  buf.meter = new Buffer(m); outlet(0, 'meter', m);
  if (pt) { buf.pat = new Buffer(pt); outlet(0, 'pat', pt); }
  attach(); PARAMS.forEach(function (q) { forward(q); }); writePattern(); writeArp(); startPresets();
  mgraphics.redraw();
}
function attach() {
  if (listeners.length) return;
  PARAMS.forEach(function (p) { listen('g_' + p.k, function (v) { var was = vals[p.k]; vals[p.k] = v; forward(p); if (was !== v) seqParam(p.k); dirty = true; }); });
  attachSteps();
}
function listen(name, fn) {
  var obj = PATCHER ? PATCHER.getnamed(name) : null; if (!obj) return;
  listeners.push(new MaxobjListener(obj, function (d) { fn(Array.isArray(d.value) ? d.value[0] : d.value); }));
  var v = obj.getvalueof(); fn(Array.isArray(v) ? v[0] : v);
}
function forward(p) { if (!p.gen) return; var v = vals[p.k]; outlet(0, p.gen, v * (p.scale === undefined ? 1 : p.scale) + (p.off || 0)); }
/** set a Live parameter (through its object, so Live records automation and undo) */
function setVal(k, v) {
  var p = spec[k]; v = p.type === 'enum' ? Math.max(0, Math.min(p.e.length - 1, Math.round(v))) : Math.max(p.min, Math.min(p.max, v));
  if (p.unit === 'int') v = Math.round(v);
  var obj = PATCHER ? PATCHER.getnamed('g_' + k) : null;
  if (obj) obj.message('float', v); else { var was = vals[k]; vals[k] = v; forward(p); if (was !== v) seqParam(k); }
  dirty = true;
}
// ---- MIDI: a mono note stack. LOW priority (the classic one): the lowest held key sounds; LAST: the newest.
// A change of sounding note while another key is still down is legato (AUTO portamento slides, GATE mode holds the
// envelope); releasing the sounding key falls back to the next by the same rule.
function chosen() {
  if (!held.length) return -1;
  if (vals.prio > 0.5) return held[held.length - 1];
  var m = held[0]; for (var i = 1; i < held.length; i++) if (held[i] < m) m = held[i]; return m;
}
var heldVel = {};
function sound(n, legato) { outlet(0, 'kn', n); outlet(0, 'kv', (heldVel[n] || 100) / 127); outlet(0, 'ks', legato ? 1 : 0); outlet(0, 'kt', ++kt); outlet(0, 'kg', 1); sounding = n; }
function midinote(n, v) {
  if (seqMidi(n, v)) return;
  if (v > 0) {
    var before = held.length; if (held.indexOf(n) < 0) held.push(n); heldVel[n] = v;
    var c = chosen(); if (c !== sounding || !before) sound(c, before > 0);
  } else {
    var i = held.indexOf(n); if (i >= 0) held.splice(i, 1);
    if (!held.length) { outlet(0, 'kg', 0); sounding = -1; return; }
    var c2 = chosen(); if (c2 !== sounding) sound(c2, true);
  }
}
/** pitch bend: 0..127 (MSB) or 0..16383 → −1..1 (the engine scales it to the VCO and VCF ranges) */
function bend(v) { var c = v > 127 ? (v - 8192) / 8192 : (v - 64) / 64; outlet(0, 'bend', Math.max(-1, Math.min(1, c))); }
function cc(n, v) { if (n === 1) outlet(0, 'wheel', v / 127); if ((n === 123 || n === 120) && v === 0) { held = []; outlet(0, 'kg', 0); sounding = -1; } }
function touch(v) { outlet(0, 'atv', v / 127); }

// ==== help ==============================================================================================
var lastInfo = '';
function setInfo(id) {
  var k = !id ? '' : /^(k|sw|st):/.test(id) ? id.split(':')[1] : '';
  var t = spec[k] ? [spec[k].n, INFO[k] || ''] : ['STS-S101', 'Drag knobs and faders (Shift = fine, double-click = reset). Drag the handle on the display: sideways for cutoff, up and down for resonance. The logo opens the About screen.'];
  if (id === 'flt') t = ['Filter', 'Drag the handle: sideways for CUTOFF, up and down for RESONANCE.'];
  var si = seqInfo(id); if (si) t = si; else if (id && (id.indexOf('p:') === 0 || id.indexOf('br:') === 0)) t = BANK_INFO;
  if (t[0] + t[1] === lastInfo) return; lastInfo = t[0] + t[1];
  try { box.message('annotation_name', t[0]); box.message('annotation', t[1]); } catch (e) { }
}
var INFO = {
  lrt: 'LFO speed, 0.1 – 40 Hz. With the sync on LIVE the LFO runs in time with the set (DIV).', lwv: 'Triangle, square, sample & hold (a new random step each cycle) or noise.',
  lsy: 'FREE: the LFO runs at its own rate. LIVE: in time with Live, by the division.', ldv: 'The LFO\'s cycle in time with Live: 4 bars down to a 1/16.',
  rng: 'The oscillator\'s range in feet: 16\' lowest, 2\' highest.', octave: 'Transposes the keyboard by an octave: Low, Middle, High.',
  vmod: 'The LFO on the oscillator\'s pitch: vibrato up to trills.', pwv: 'Pulse width: from a square (0) to a narrow pulse (100). With ENV or LFO as the source it is the depth of the movement.',
  pws: 'What moves the pulse width: the envelope, the PW knob alone (MAN), or the LFO.', tune: 'Fine tune, ±50 cents.', strch: 'Stretches the scale slightly upwards, as an old instrument would.',
  sqv: 'Level of the pulse wave.', swv: 'Level of the sawtooth.', sblv: 'Level of the sub oscillator.', sbm: 'The sub: a square one or two octaves down, or a 25 % pulse two octaves down.', nzv: 'Level of the white noise.',
  cut: 'The filter\'s cutoff, 20 Hz – 15 kHz (four poles, 24 dB per octave).', res: 'Resonance. From 80 % the filter sings on its own — play it in tune with KYBD at 100 %.',
  fenv: 'How far the envelope opens the cutoff (up to 8 octaves).', fmod: 'The LFO on the cutoff: wah, growl, sample & hold squelch.', kyb: 'How far the cutoff follows the keys (around C3). 100 %: the filter plays in tune.',
  vcam: 'GATE: the level is on while a key is held. ENV: the level follows the envelope.', envm: 'LFO: the LFO fires the envelope while a key is held. GATE: legato notes don\'t fire it again. GATE+TRIG: every note fires it.',
  ea: 'Attack time, 1.5 ms – 4 s.', ed: 'Decay time, 3 ms – 12 s.', es: 'Sustain level.', er: 'Release time, 3 ms – 12 s.',
  punch: 'The strike of the note: how fast the VCA opens and how much the filter jumps for an instant. 0 = soft, 100 = a hard click.',
  glt: 'Portamento time, 3 ms – 2 s.', glm: 'OFF; AUTO: slides only between legato notes; ON: every note slides.', prio: 'Which held key sounds: the LOWEST (the classic way) or the LAST played.',
  bendv: 'Pitch bend range for the oscillator, in semitones.', bendf: 'How far the pitch bend moves the cutoff (up to an octave).', wrange: 'How much LFO vibrato the mod wheel adds.',
  velf: 'Velocity opens the filter.', vela: 'Velocity sets the level.', atf: 'Aftertouch opens the filter.', ata: 'Aftertouch sets the level (no pressure, no sound).',
  drv: 'Drive after the VCA: the louder the note, the more it saturates.', dbl: 'Doubling: a slowly moving copy — thicker in mono up to 50 %, wider in stereo above.', vol: 'Output level (50 % = 0 dB).',
};

// ==== animation state ====================================================================================
var W = 1706, H = 169, dirty = true, R = [], hover = null, drag = null, about = false;
var shown = {}; PARAMS.forEach(function (p) { shown[p.k] = p.init; });
var eng = { fc: 900, env: 0, amp: 0, pitch: 48, gate: 0, fs: 48000, lfo: 0, pw: 0.5 }, scope = [];
var noteFlash = 0, dispFc = 900, overlay = { text: '', label: '', a: 0 }, lastNtrig = -1, wavePh = 0;
function readEngine() {
  if (!buf.meter) return;
  var h = buf.meter.peek(1, 0, 16); if (!Array.isArray(h)) return;
  eng.fc = h[M.M_FC] || eng.fc; eng.env = h[M.M_ENV]; eng.amp = h[M.M_AMP]; eng.pitch = h[M.M_PITCH]; eng.gate = h[M.M_GATE]; eng.fs = h[M.M_FS] || 48000;
  eng.lfo = h[M.M_LFO]; eng.pw = h[M.M_PW] || 0.5;
  readSeq(h);
  if (h[M.M_NTRIG] !== lastNtrig) { if (lastNtrig >= 0) noteFlash = 1; lastNtrig = h[M.M_NTRIG]; }
  var raw = buf.meter.peek(1, M.SCOPE, M.SCOPE_LEN), pos = h[M.M_SCPOS] | 0;
  if (Array.isArray(raw)) { scope = []; for (var i = 0; i < M.SCOPE_LEN; i++) scope.push(raw[(pos + 1 + i) % M.SCOPE_LEN]); }
}
function tick() {
  readEngine();
  var moving = false;
  PARAMS.forEach(function (p) { var d = vals[p.k] - shown[p.k], span = p.type === 'enum' ? 1 : p.max - p.min; if (Math.abs(d) > 1e-3 * span) { shown[p.k] += d * 0.38; moving = true; } else shown[p.k] = vals[p.k]; });
  if (noteFlash > 0.004) { noteFlash *= 0.86; moving = true; } else noteFlash = 0;
  var target = eng.amp > 0.002 ? eng.fc : knobCutoff();
  var nf = dispFc * Math.pow(target / dispFc, 0.5); if (Math.abs(Math.log(nf / dispFc)) > 0.002) moving = true; dispFc = nf;
  if (!drag && overlay.a > 0.004) { overlay.a *= 0.9; moving = true; } else if (!drag) overlay.a = 0;
  if (seqTick()) moving = true;
  if (eng.amp > 0.002) { spin += 0.006; wavePh = (wavePh + 0.03) % 1; }
  if (eng.amp > 0.0005 || moving || dirty) { dirty = false; mgraphics.redraw(); }
}
var task = new Task(tick, this); task.interval = 40; task.repeat();

// ==== formatting ========================================================================================
function knobCutoff() { return 20 * Math.pow(2, vals.cut / 100 * 9.6); }
function secs(t) { return t < 1 ? Math.round(t * 1000) + ' ms' : t.toFixed(t < 10 ? 2 : 1) + ' s'; }
function fmt(k, v) {
  var p = spec[k];
  if (p && p.type === 'enum') return p.e[Math.round(v)];
  if (k === 'cut') return hz(20 * Math.pow(2, v / 100 * 9.6));
  if (k === 'ea') return secs(0.0015 * Math.pow(2667, Math.pow(v / 100, 0.6)));
  if (k === 'ed' || k === 'er') return secs(0.003 * Math.pow(4000, Math.sqrt(v / 100)));
  if (k === 'glt') return secs(0.003 * Math.pow(667, v / 100));
  if (k === 'lrt') { var f = 0.1 * Math.pow(400, v / 100); return (f < 10 ? f.toFixed(2) : f.toFixed(1)) + ' Hz'; }
  if (k === 'tune') return (v > 0 ? '+' : '') + Math.round(v) + ' ct';
  if (k === 'bendv') return '±' + Math.round(v) + ' st';
  if (k === 'fenv') return (v / 100 * 8).toFixed(1) + ' oct';
  if (k === 'vol') { if (v < 0.5) return '−∞ dB'; var dbv = 20 * Math.log(v / 50) / Math.LN10; return (dbv > 0.05 ? '+' : dbv < -0.05 ? '−' : '') + Math.abs(dbv).toFixed(1) + ' dB'; }
  return Math.round(v) + '%';
}

// ==== controls ===========================================================================================
// The grid shared with the family: big knobs (r 20) on row A, small ones (r 12.5) on row B, labels on y 100 and
// y 156, a hairline between the rows, header switches on y 11.
var LABEL_A = 100, LABEL_B = 156, RULE_Y = 108.5, SMALL = 12.5;
function cyA(r) { return LABEL_A - 15 - r; }
function cyB(r) { return LABEL_B - 15 - r; }
function rowRule(x, w) { g.new_path(); g.move_to(x + 14, RULE_Y); g.line_to(x + w - 14, RULE_Y); rgba([1, 1, 1], 0.05); g.set_line_width(1); g.stroke(); }
/** a vertical fader in the classic panel's way: a slot, a lit level, a flat cap; drags like a knob */
function fader(k, cx, label, col) {
  var p = spec[k], t = clamp01((shown[k] - p.min) / (p.max - p.min)), id = 'k:' + k, hot = hover === id || (drag && drag.id === id);
  var top = 38, bot = 138, cy = bot - t * (bot - top);
  R.push({ id: id, kind: 'knob', k: k, x: cx - 13, y: top - 8, w: 26, h: bot - top + 32 });
  rr(cx - 1.5, top, 3, bot - top, 1.5); rgba([1, 1, 1], hot ? 0.1 : 0.06); g.fill();
  if (t > 0.003) { g.new_path(); g.move_to(cx, bot); g.line_to(cx, cy); glowStroke(col, hot ? 1 : 0.9, 2.4); }
  for (var i = 0; i <= 10; i++) { var ty = Math.round(bot - (i / 10) * (bot - top)) + 0.5; g.new_path(); g.move_to(cx + 7, ty); g.line_to(cx + (i % 5 ? 9.5 : 11.5), ty); rgba([1, 1, 1], i % 5 ? 0.08 : 0.16); g.set_line_width(1); g.stroke(); }
  rr(cx - 9, cy - 5, 18, 10, 3); vgrad(cy - 5, cy + 5, [[0, [hot ? 0.33 : 0.28, hot ? 0.34 : 0.29, hot ? 0.37 : 0.32], 1], [1, [0.14, 0.145, 0.16], 1]]); g.fill();
  g.new_path(); g.move_to(cx - 6, cy + 0.5); g.line_to(cx + 6, cy + 0.5); rgba(hot ? col : INK, 0.9); g.set_line_width(1.2); g.stroke();
  if (hot) text(fmt(k, vals[k]), cx, LABEL_B, F_MED, 9, col, 1, 0.5, 0.3);
  else text(label, cx, LABEL_B, F_BOLD, 7.5, DIM, 1, 0.5, 1.1);
}
/** a stepped rotary switch: a tick per position (the current one lit), the setting written beside */
function rotary(k, cx, cy, r, label, col) {
  var p = spec[k], n = p.e.length, v = Math.round(vals[k]), id = 'st:' + k, hot = hover === id || (drag && drag.id === id);
  R.push({ id: id, kind: 'step', k: k, x: cx - r - 8, y: cy - r - 8, w: 2 * r + 16, h: 2 * r + 26 });
  for (var i = 0; i < n; i++) {
    var a = A0 + (SWEEP * i) / (n - 1), tx = cx + Math.cos(a) * (r + 5), ty = cy + Math.sin(a) * (r + 5);
    if (i === v) { g.new_path(); g.arc(tx, ty, 3.4, 0, 2 * Math.PI); rgba(col, 0.25); g.fill(); }
    g.new_path(); g.arc(tx, ty, i === v ? 1.9 : 1.2, 0, 2 * Math.PI); rgba(i === v ? col : [1, 1, 1], i === v ? 1 : hot ? 0.36 : 0.22); g.fill();
  }
  var a2 = A0 + (SWEEP * shown[k]) / (n - 1);
  vgrad(cy - r, cy + r, [[0, [hot ? 0.25 : 0.21, hot ? 0.255 : 0.215, hot ? 0.28 : 0.235], 1], [1, [0.115, 0.12, 0.135], 1]]);
  g.new_path(); g.arc(cx, cy, r, 0, 2 * Math.PI); g.fill();
  g.new_path(); g.move_to(cx + Math.cos(a2) * r * 0.3, cy + Math.sin(a2) * r * 0.3); g.line_to(cx + Math.cos(a2) * r * 0.8, cy + Math.sin(a2) * r * 0.8); g.set_line_cap('round'); rgba(col, 1); g.set_line_width(2); g.stroke();
  var ly = cy + r + 15;
  if (hot) text(p.e[v], cx, ly, F_MED, 9, col, 1, 0.5, 0.3); else text(label, cx, ly, F_BOLD, 7.5, DIM, 1, 0.5, 1.2);
}
function hdr(id, k, x, w, labels, col) { segmented(id, k, x, 11, w, 16, labels, col || ICE); }

// ---- the panels, left to right in the classic panel's order -------------------------------------------
var X_LFO = 364, X_VCO = 482, X_MIX = 724, X_VCF = 910, X_ENV = 1144, X_OUT = 1334;
function lfoPanel() {
  var x = X_LFO, w = 112, c = x + 56; stsSection(x, w, 'LFO');
  hdr('sw:lsy', 'lsy', x + w - 68, 60, ['FREE', 'LIVE']);
  if (vals.lsy > 0.5) rotary('ldv', c, cyA(16), 16, 'DIV', COBALT); else knob('lrt', c, cyA(20), 20, 'RATE', COBALT);
  rowRule(x, w);
  rotary('lwv', c, cyB(SMALL), SMALL, 'WAVE', ICE);
  // a little lamp blinks with the LFO
  var lv = clamp01(eng.lfo * 0.5 + 0.5); stsLed(x + 20, 47, lv > 0.5, COBALT);
}
function vcoPanel() {
  var x = X_VCO, w = 236, c = function (j) { return x + 34 + j * 56; }; stsSection(x, w, 'VCO');
  hdr('sw:rng', 'rng', x + 70, 104, RANGES);
  hdr('sw:octave', 'octave', x + w - 62, 52, ['L', 'M', 'H']);
  knob('vmod', c(0), cyA(20), 20, 'MOD', COBALT); knob('pwv', c(1), cyA(20), 20, 'PW / PWM', COBALT);
  rotary('pws', c(2), cyA(SMALL + 2), SMALL + 2, 'PW SRC', ICE);
  sourceGlass(c(3) - 22, 40, 50, 50);
  rowRule(x, w);
  knob('tune', c(0), cyB(SMALL), SMALL, 'TUNE', ICE); knob('strch', c(1), cyB(SMALL), SMALL, 'STRETCH', ICE);
  knob('bendv', c(2), cyB(SMALL), SMALL, 'BEND', ICE); knob('wrange', c(3), cyB(SMALL), SMALL, 'WHEEL', ICE);
}
/** the oscillator's composite wave, as a small glass screen: what the mixer makes before the filter */
function srcWave(p, duty) {
  // p runs over two cycles of the oscillator (0..1 = two periods), so the sub shows its octave(s) down
  var q = (p * 2) % 1, saw = 2 * q - 1, pul = q < duty ? 1 : -1;
  var sub = vals.sbm < 0.5 ? (p < 0.5 ? 1 : -1) : vals.sbm < 1.5 ? (p < 0.5 ? 1 : -1) : (p < 0.25 ? 1.5 : -0.5);
  return (vals.swv * saw + vals.sqv * pul + vals.sblv * sub * 0.8) / 100;
}
function sourceGlass(x, y, w, h) {
  rr(x, y, w, h, 6); vgrad(y, y + h, [[0, [0.035, 0.04, 0.05], 1], [1, [0.02, 0.022, 0.028], 1]]); g.fill();
  var duty = eng.amp > 0.002 ? eng.pw : 0.5 - 0.48 * vals.pwv / 100 * (vals.pws > 0.5 && vals.pws < 1.5 ? 1 : 0.5);
  var mid = y + h / 2, a = h * 0.32, N = 60, sc = 0;
  for (var s = 0; s <= N; s++) sc = Math.max(sc, Math.abs(srcWave(((s / N) + wavePh) % 1, duty)));
  sc = Math.max(sc, 0.3);
  g.new_path(); g.move_to(x + 4, mid); g.line_to(x + w - 4, mid); rgba([1, 1, 1], 0.06); g.set_line_width(1); g.stroke();
  var path = function () { g.new_path(); for (var s = 0; s <= N; s++) { var px = x + 4 + (s / N) * (w - 8), v = srcWave(((s / N) + wavePh) % 1, duty) / sc; if (s) g.line_to(px, mid - v * a); else g.move_to(px, mid - v * a); } };
  path(); g.line_to(x + w - 4, mid); g.line_to(x + 4, mid); g.close_path(); vgrad(mid - a, mid + a, [[0, COBALT, 0.32], [0.5, COBALT, 0.06], [1, COBALT, 0.32]]); g.fill();
  path(); glowStroke(mix(COBALT, [1, 1, 1], 0.15), 0.95, 1.4);
}
function mixPanel() {
  var x = X_MIX, w = 180; stsSection(x, w, 'SOURCE MIXER');
  fader('sqv', x + 22, 'PULSE', COBALT); fader('swv', x + 56, 'SAW', COBALT); fader('sblv', x + 90, 'SUB', COBALT); fader('nzv', x + 124, 'NOISE', ICE);
  rotary('sbm', x + 158, 62, SMALL, 'SUB', ICE);
}
function vcfPanel() {
  var x = X_VCF, w = 228, c = function (j) { return x + 36 + j * 52; }; stsSection(x, w, 'VCF');
  knob('cut', c(0), cyA(20), 20, 'FREQ', COBALT); knob('res', c(1), cyA(20), 20, 'RES', COBALT); knob('fenv', c(2), cyA(20), 20, 'ENV', COBALT);
  knob('kyb', c(3), cyA(SMALL), SMALL, 'KYBD', ICE);
  rowRule(x, w);
  knob('fmod', c(0), cyB(SMALL), SMALL, 'LFO', ICE); knob('bendf', c(1), cyB(SMALL), SMALL, 'BEND', ICE);
  knob('velf', c(2), cyB(SMALL), SMALL, 'VEL', ICE); knob('atf', c(3), cyB(SMALL), SMALL, 'TOUCH', ICE);
}
function envPanel() {
  var x = X_ENV, w = 184; stsSection(x, w, 'ENV');
  hdr('sw:envm', 'envm', x + 50, 124, ['LFO', 'GATE', 'G+T']);
  ['ea', 'ed', 'es', 'er'].forEach(function (k, j) { fader(k, x + 24 + j * 40, ['A', 'D', 'S', 'R'][j], COBALT); });
  // the envelope's live level beside the faders
  var lv = clamp01(eng.env); rr(x + w - 12, 38, 3, 100, 1.5); rgba([1, 1, 1], 0.05); g.fill();
  if (lv > 0.003) { rr(x + w - 12, 138 - lv * 100, 3, lv * 100, 1.5); rgba(ICE, 0.8); g.fill(); }
}
function outPanel() {
  var x = X_OUT, w = 194, c = function (j) { return x + 32 + j * 52; }; stsSection(x, w, 'VCA · OUT');
  hdr('sw:vcam', 'vcam', x + w - 82, 72, ['GATE', 'ENV']);
  knob('punch', c(0), cyA(20), 20, 'PUNCH', COBALT); knob('drv', c(1), cyA(20), 20, 'DRIVE', COBALT); knob('dbl', c(2), cyA(20), 20, 'DOUBLE', COBALT);
  rowRule(x, w);
  knob('vol', c(0), cyB(SMALL), SMALL, 'VOLUME', ICE); knob('vela', c(1), cyB(SMALL), SMALL, 'VEL', ICE); knob('ata', c(2), cyB(SMALL), SMALL, 'TOUCH', ICE);
}
function portaPanel() {
  var x = X_OUT + 200, w = 166, c = x + 83; stsSection(x, w, 'PORTA');
  hdr('sw:glm', 'glm', x + w - 100, 90, ['OFF', 'AUTO', 'ON']);
  knob('glt', c, cyA(20), 20, 'TIME', COBALT); if (vals.glm < 0.5) { g.new_path(); g.arc(c, cyA(20), 27, 0, 2 * Math.PI); rgba([0.075, 0.08, 0.09], 0.6); g.fill(); }
  rowRule(x, w);
  segmented('sw:prio', 'prio', c - 45, 124, 90, 16, ['LOW', 'LAST'], ICE);
  text('PRIORITY', c, LABEL_B, F_BOLD, 7.5, DIM, 1, 0.5, 1.2);
}

// ---- the display: the filter's response where the engine has it, the output's scope, the note ------------
var FMIN = 30, FMAX = 16000, SX = 16, SY = 31, SW = 304, SH = 132;
function respDb(f, fc, k) {   // |1 / ((1 + jx)^4 + k)| with the engine's input make-up, relative to DC without resonance
  var x = f / fc, re = 1, im = 0, a, b;
  for (var i = 0; i < 4; i++) { a = re - im * x; b = im + re * x; re = a; im = b; }
  re += k; return -10 * Math.log(re * re + im * im) / Math.LN10 + 20 * Math.log(1 + 0.7 * k) / Math.LN10;
}
function kOf(r) { return r < 80 ? 4 * r / 80 : 4 + 1.2 * (r - 80) / 20; }
function screen() {
  var x = SX, y = SY, w = SW, h = SH;
  rr(x, y, w, h, 7); vgrad(y, y + h, [[0, [0.035, 0.04, 0.05], 1], [1, [0.02, 0.022, 0.028], 1]]); g.fill();
  var px = x + 8, pw = w - 16, py = y + 54, ph = h - 68;
  [100, 1000, 10000].forEach(function (f) { var gx = px + pw * Math.log(f / FMIN) / Math.log(FMAX / FMIN); g.new_path(); g.move_to(gx + 0.5, py); g.line_to(gx + 0.5, py + ph); rgba([1, 1, 1], 0.045); g.set_line_width(1); g.stroke(); text(f >= 1000 ? (f / 1000) + 'k' : '' + f, gx + 3, py + ph - 3, F_BOLD, 7.5, FAINT, 0.8, 0, 0.5); });
  // the output, as a glass trace behind the curve
  if (scope.length && eng.amp > 0.0005) {
    var period = eng.fs / (440 * Math.pow(2, (eng.pitch - 69) / 12)), n = Math.min(scope.length - 2, Math.max(64, Math.round(period * 2.5)));
    var st = scope.length - n - 1; while (st > 1 && !(scope[st - 1] < 0 && scope[st] >= 0)) st--;
    var peak = 0.05; for (var i = 0; i < n; i++) peak = Math.max(peak, Math.abs(scope[st + i]));
    var mid = py + ph * 0.55, amp = ph * 0.3;
    var sp = function () { g.new_path(); for (var j = 0; j < n; j++) { var sx = px + (pw * j) / (n - 1), sy = mid - (scope[st + j] / peak) * amp; if (j) g.line_to(sx, sy); else g.move_to(sx, sy); } };
    sp(); g.line_to(px + pw, mid); g.line_to(px, mid); g.close_path(); vgrad(mid - amp, mid + amp, [[0, ICE, 0.14], [0.5, ICE, 0.02], [1, ICE, 0.14]]); g.fill();
    sp(); rgba(ICE, 0.35); g.set_line_width(1.1); g.stroke();
  }
  var kk = kOf(vals.res), fc = Math.max(FMIN, Math.min(FMAX, dispFc));
  var y0 = py + ph * 0.32, yOf = function (db) { return db > 0 ? y0 - (db / 30) * (y0 - py) : y0 + (-db / 54) * (py + ph - y0); };
  var pts = [], floor = py + ph;
  for (var k = 0; k <= 120; k++) { var f = FMIN * Math.pow(FMAX / FMIN, k / 120), yk = yOf(Math.min(30, respDb(f, fc, Math.min(kk, 3.96)) - 2)), xk = px + (pw * k) / 120;
    if (yk >= floor) { if (pts.length) { var lp = pts[pts.length - 1], t = (floor - lp[1]) / (yk - lp[1]); pts.push([lp[0] + (xk - lp[0]) * t, floor]); } break; } pts.push([xk, yk]); }
  var lastX = pts[pts.length - 1][0];
  g.new_path(); g.move_to(pts[0][0], floor); pts.forEach(function (p) { g.line_to(p[0], p[1]); }); g.line_to(lastX, floor); g.close_path(); vgrad(py, py + ph, [[0, COBALT, 0.3], [0.6, COBALT, 0.07], [1, COBALT, 0]]); g.fill();
  g.new_path(); pts.forEach(function (p, i) { if (i) g.line_to(p[0], p[1]); else g.move_to(p[0], p[1]); }); glowStroke(mix(COBALT, [1, 1, 1], 0.15), 0.95, 1.7);
  var fk = Math.max(FMIN, Math.min(FMAX, knobCutoff())), hx = px + pw * Math.log(fk / FMIN) / Math.log(FMAX / FMIN), hy = Math.max(py + 6, yOf(Math.min(30, respDb(fk, fk, Math.min(kk, 3.96)) - 2)));
  var hh = hover === 'flt' || (drag && drag.id === 'flt'); DISP.px = px; DISP.pw = pw;
  R.push({ id: 'flt', kind: 'flt', x: hx - 11, y: hy - 11, w: 22, h: 22 });
  g.new_path(); g.arc(hx, hy, hh ? 9 : 7, 0, 2 * Math.PI); rgba(COBALT, hh ? 0.28 : 0.16); g.fill();
  g.new_path(); g.arc(hx, hy, hh ? 4.6 : 3.8, 0, 2 * Math.PI); rgba(INK, 1); g.fill(); g.new_path(); g.arc(hx, hy, hh ? 4.6 : 3.8, 0, 2 * Math.PI); glowStroke(COBALT, 0.9, 1.2);
  var live = eng.amp > 0.002;
  text(live ? noteName(eng.pitch) : '—', x + 12, y + 46, F_LIGHT, 18, INK, live ? 0.95 : 0.35, 0, 0);
  text(hz(dispFc), x + w - 12, y + 40, F_MED, 10, COBALT, 1, 1, 0.3);
  text('RES ' + Math.round(vals.res) + '%' + (vals.res >= 80 ? ' · SELF-OSC' : ''), x + w - 12, y + 51, F_BOLD, 7.5, vals.res >= 80 ? SKY : DIM, 1, 1, 1);
  presetBar(x, y - 2, w);
  [['ENV', eng.env, COBALT], ['VCA', eng.amp, ICE]].forEach(function (b, i) { var bx = x + 10 + i * 100, by = y + h - 10, bw = 60; text(b[0], bx, by + 3, F_BOLD, 7.5, FAINT, 1, 0, 1); rr(bx + 28, by, bw, 3, 1.5); rgba([1, 1, 1], 0.06); g.fill(); if (b[1] > 0.003) { rr(bx + 28, by, bw * clamp01(b[1]), 3, 1.5); rgba(b[2], 0.85); g.fill(); } });
  text(vals.prio > 0.5 ? 'LAST NOTE' : 'LOW NOTE', x + w - 12, y + h - 7, F_BOLD, 7.5, FAINT, 1, 1, 1);
  if (overlay.a > 0.01) {
    font(F_MED, 12); var tw = g.text_measure(overlay.text)[0]; font(F_BOLD, 7.5); var lw = g.text_measure(overlay.label)[0] + overlay.label.length * 1.2;
    var ow = Math.max(tw, lw) + 26, ox = x + (w - ow) / 2, oy = py + ph * 0.5 - 17;
    rr(ox, oy, ow, 34, 8); rgba([0.03, 0.035, 0.045], 0.88 * overlay.a); g.fill();
    text(overlay.label, x + w / 2, oy + 12, F_BOLD, 7.5, DIM, overlay.a, 0.5, 1.2); text(overlay.text, x + w / 2, oy + 27, F_MED, 12, COBALT, overlay.a, 0.5, 0.2);
  }
  if (browse) browser(x, y, w, h);
  if (about) aboutPanel(x, y, w, h);
}
function aboutPanel(x, y, w, h) {
  R.push({ id: 'a:bg', kind: 'about', x: x, y: y, w: w, h: h });
  rr(x, y, w, h, 7); vgrad(y, y + h, [[0, [0.04, 0.045, 0.055], 1], [1, [0.025, 0.028, 0.034], 1]]); g.fill();
  text('SEQUENCING MONO SYNTH · v' + VERSION, x + 14, y + 20, F_BOLD, 7.5, DIM, 1, 0, 0.8);
  [['KNOBS', 'drag · Shift fine · double-click reset'], ['FILTER', 'RES from 80 % sings on its own'], ['PRIORITY', 'LOW = the classic lowest-note rule'],
    ['PUNCH', 'the strike: soft at 0, a click at 100'], ['DOUBLE', 'thicker to 50 %, stereo above']].forEach(function (l, i) {
    var ly = y + 40 + i * 14; text(l[0], x + 14, ly, F_BOLD, 7.5, COBALT, 0.9, 0, 0.6); text(fit(l[1], w - 100, F_MED, 7.5, 0), x + 86, ly, F_MED, 7.5, INK, 0.85, 0, 0); });
  text(fit('© 2026 STEREOTAPE SYNDICATE · STS LABS', w - 20, F_BOLD, 7.5, 0.3), x + w / 2, y + h - 8, F_BOLD, 7.5, FAINT, 1, 0.5, 0.3);
}
var DISP = { px: 0, pw: 1 };
function paint() {
  R = []; W = mgraphics.size[0]; H = mgraphics.size[1];
  vgrad(0, H, [[0, [0.08, 0.088, 0.108], 1], [1, [0.043, 0.047, 0.058], 1]]); g.rectangle(0, 0, W, H); g.fill();
  logo(16, 7, 'S101'); screen(); pageTabs(328, 30);
  if (page === 0) { lfoPanel(); vcoPanel(); mixPanel(); vcfPanel(); envPanel(); outPanel(); portaPanel(); }
  else if (page === 1) fxPage();
  else { generatorBox(PX, 196); seqPanel(); patternBrowser(SQX + 6, 32, SQW - 12, 127); }
}

// ==== mouse =============================================================================================
function hit(x, y) { for (var i = R.length - 1; i >= 0; i--) { var r = R[i]; if (x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h) return r; } return null; }
function regions() { return R; }
function showOverlay(label, value) { overlay.label = label; overlay.text = value; overlay.a = 1; }
function onclick(x, y, but, cmd, shiftKey) {
  var r = hit(x, y); drag = null;
  if (about && (!r || r.kind === 'about')) { about = false; dirty = true; return; }
  if (bankClick(r)) return;
  if (page === 2 && patternClick(r)) return;   // saved patterns (and a click off their list closes it)
  if (!r) return;
  if (seqClick(r, x, y)) return;
  if (r.id === 'flt') { drag = { id: 'flt', x: x, y: y, c: vals.cut, e: vals.res }; showOverlay('FILTER', hz(knobCutoff()) + ' · ' + Math.round(vals.res) + '%'); }
  else if (r.id === 'logo') about = !about;
  else if (r.kind === 'knob') { drag = { id: r.id, k: r.k, y: y, v: vals[r.k] }; showOverlay(spec[r.k].n.toUpperCase(), fmt(r.k, vals[r.k])); }
  else if (r.kind === 'step') { var n = spec[r.k].e.length, v0 = Math.round(vals[r.k]); drag = { id: r.id, k: r.k, y: y, n: n, v: v0, cur: v0, step: true, moved: false }; showOverlay(spec[r.k].n.toUpperCase(), spec[r.k].e[v0]); }
  else if (r.kind === 'seg') setVal(r.k, Math.min(r.n - 1, Math.floor(((x - r.x) / r.w) * r.n)));
  else if (r.kind === 'toggle') setVal(r.extra, vals[r.extra] > 0.5 ? 0 : 1);
  dirty = true;
}
function ondrag(x, y, but, cmd, shiftKey) {
  if (!drag) return;
  if (!but) { if (drag.step && !drag.moved) { var nx = (drag.v + 1) % drag.n; setVal(drag.k, nx); showOverlay(spec[drag.k].n.toUpperCase(), spec[drag.k].e[nx]); } drag = null; dirty = true; return; }
  if (drag.id === 'flt') { setVal('cut', drag.c + ((x - drag.x) / DISP.pw) * (Math.log(FMAX / FMIN) / Math.LN2 / 9.6 * 100) / (shiftKey ? 6 : 1)); setVal('res', drag.e + (drag.y - y) * (shiftKey ? 0.1 : 0.6)); showOverlay('FILTER', hz(knobCutoff()) + ' · ' + Math.round(vals.res) + '%'); return; }
  if (seqDrag(x, y, shiftKey)) return;
  if (drag.step) { var st = Math.round((drag.y - y) / 10); if (st) drag.moved = true; var nv = Math.max(0, Math.min(drag.n - 1, drag.v + st)); if (nv !== drag.cur) { drag.cur = nv; setVal(drag.k, nv); } showOverlay(spec[drag.k].n.toUpperCase(), spec[drag.k].e[nv]); return; }
  var p = spec[drag.k], v = drag.v + ((drag.y - y) / (shiftKey ? 900 : 150)) * (p.max - p.min);
  setVal(drag.k, v); showOverlay(p.n.toUpperCase(), fmt(drag.k, Math.max(p.min, Math.min(p.max, v))));
}
function ondblclick(x, y) { var r = hit(x, y); if (r && r.kind === 'knob') { setVal(r.k, spec[r.k].init); showOverlay(spec[r.k].n.toUpperCase(), fmt(r.k, spec[r.k].init)); drag = null; } }
function onidle(x, y) { var r = hit(x, y), id = r ? r.id : null; if (id !== hover) { hover = id; dirty = true; setInfo(id); } }
function onidleout() { if (hover !== null) { hover = null; dirty = true; } }
function notifydeleted() { task.cancel(); listeners = []; }
// the names the sequencer page (adapted from STS-MINI) draws with
function section(x, w, name) { stsSection(x, w, name); }

//
// The plugins of the line have no sequencer (except STS-ACID, STS-909 and STS-808). Their face is built on the M4L
// device's v8ui code, which keeps its sequencer: the plugin build takes the device's sequencer files out and puts this one
// in their place. It answers the calls the rest of the device's code makes into them — nothing runs, nothing is drawn,
// and every key plays the sound.
var M = typeof M !== 'undefined' && M ? M : Q;   // the family's name for the engine's layout (the device's sequencer file set it)
// SQX / SQW / PX: the sequencer's place on the device's panel (0: nowhere); the SQ80's SQW is its wave ROM, set before: kept
var held = [], seqCur = -1, seqFlash = [], SQX = 0, SQW = typeof SQW !== 'undefined' ? SQW : 0, PX = 0, page = typeof page === 'number' ? page : 0;
function seqMidi() { return false; }      // the keys always play the sound
function seqParam() { }
function seqVoices() { }
function writePattern() { }
function writeArp() { }
function attachSteps() { }
function readSeq() { }
function seqTick() { return false; }      // nothing of the sequencer moves
function seqInfo() { return null; }
function seqClick() { return false; }
function seqDrag() { return false; }
function patternClick() { return false; }
function pageTabs() { }
function generatorBox() { }
function seqPanel() { }
function seqPage() { }
function patternBrowser() { }
function loadSavedPhrase() { }

//
// STS-S101, the FX page: chorus, delay (in time with Live's tempo, which plugsync~ hands the engine) and reverb —
// three panels on the STS grid, each switched by a slide switch in its header. (Drive and doubling live on the
// SYNTH page, in VCA · OUT.) Concatenated after the part before it.

/** a slide switch (an FX on / off): the whole switch clickable */
function slideSwitch(key, x, y) {
  var on = vals[key] > 0.5, id = 'sw:' + key, t = clamp01(shown[key]), tw = 30, th = 14;
  R.push({ id: id, kind: 'toggle', extra: key, x: x - 4, y: y - 3, w: tw + 8, h: th + 6 });
  rr(x, y, tw, th, th / 2); rgba([0, 0, 0], 0.5); g.fill();
  if (t > 0.01) { rr(x, y, tw, th, th / 2); vgrad(y, y + th, [[0, ACCENT, t], [1, mix(ACCENT, [0, 0, 0], 0.22), t]]); g.fill(); if (on) { rr(x, y, tw, th, th / 2); glowStroke(ACCENT, 0.4, 1); } }
  g.new_path(); g.arc(x + th / 2 + t * (tw - th), y + th / 2, th / 2 - 1.8, 0, 2 * Math.PI); rgba(mix([0.5, 0.51, 0.55], [0.92, 0.96, 1], t), 1); g.fill();
}
/** an effect's panel: title, its switch, and — while it is off — its controls faded */
function fxPanel(x, w, name, key, draw) {
  stsSection(x, w, name); slideSwitch(key, x + w - 42, 11);
  draw(x, w); rowRule(x, w);
  if (vals[key] < 0.5) { rr(x + 3, 34, w - 6, 127, 5); rgba([0.07, 0.078, 0.095], 0.55); g.fill(); }
}
function fxPage() {
  fxPanel(PX, 190, 'CHORUS', 'choon', function (x, w) {
    knob('chorate', x + 55, cyA(20), 20, 'RATE', ICE); knob('chodepth', x + 135, cyA(20), 20, 'DEPTH', ICE); knob('chomix', x + 95, cyB(SMALL), SMALL, 'MIX', ICE);
  });
  fxPanel(PX + 196, 320, 'DELAY', 'dlyon', function (x, w) {
    rotary('dlydiv', x + 60, cyA(18), 18, 'TIME', COBALT);
    knob('dlyfb', x + 160, cyA(20), 20, 'FEEDBACK', COBALT); knob('dlymix', x + 260, cyA(20), 20, 'MIX', COBALT);
    knob('dlytone', x + 60, cyB(SMALL), SMALL, 'TONE', COBALT);
    stsLedSwitch('sw:dlypp', x + 210 - 40, cyB(SMALL) - 8, 80, 'PING-PONG', vals.dlypp > 0.5, COBALT, 'dlypp');
  });
  fxPanel(PX + 522, 240, 'REVERB', 'revon', function (x, w) {
    knob('revsize', x + 65, cyA(20), 20, 'SIZE', ICE); knob('revmix', x + 175, cyA(20), 20, 'MIX', ICE); knob('revdamp', x + 120, cyB(SMALL), SMALL, 'DAMP', ICE);
  });
}
// the Live API (KEY = LIVE in the generator, SEND TO SLOT) is usable once live.thisdevice says the device is ready
var liveReady = false;
function liveready() { liveReady = true; }


//
// Presets and banks of the STS family's instruments (STS-MINI, STS-SQ80): the factory banks (built in), User (saved
// by itself next to the device as a .json file) and any bank loaded from a file. A preset is a sound only: the
// sequencer, its pattern and the arpeggiator are never touched. The preset bar sits on top of the display; its name
// opens the browser over it. Concatenated after the device's face. Injected by the build: PRODUCT (the device's
// name: files and messages), ON_ACCENT (text on the accent colour), FACTORY, SOUND_KEYS.

// a factory preset may hold only what differs from Init (the first preset): cleanPreset fills in the rest
var banks = FACTORY.map(function (b) { return { name: b.name, presets: b.presets.map(cleanPreset), factory: true }; });
var userBank = { name: 'User', presets: [], user: true }; banks.push(userBank);
var userLoaded = false, imports = [], curBank = 0, curPreset = 0, presetName = 'Init', snapshot = '', browse = null;
function capture(name) {
  var snd = {}; SOUND_KEYS.forEach(function (k) { snd[k] = Math.round(vals[k] * 100) / 100; });
  var o = { n: name, s: snd };
  if (typeof presetExtra === 'function') { var x = presetExtra(); if (x !== undefined && x !== null) o.x = x; }   // what a device keeps beside the knobs (STS-W8: its USER table)
  return o;
}
function stateKey() { var c = capture(''); return SOUND_KEYS.map(function (k) { return Math.round(c.s[k] * 10); }).join(','); }
function applyPreset(b, i) {
  var pr = banks[b].presets[i]; if (!pr) return;
  if (typeof applyPresetExtra === 'function') applyPresetExtra(pr.x);
  SOUND_KEYS.forEach(function (k) { if (pr.s[k] !== undefined) setVal(k, pr.s[k]); });
  curBank = b; curPreset = i; presetName = pr.n; snapshot = stateKey(); dirty = true;
}
function stepPreset(d) {
  var b = curBank, i = curPreset + d;
  while (i < 0 || i >= banks[b].presets.length) {   // walk on into the neighbouring banks
    if (i < 0) { b = (b - 1 + banks.length) % banks.length; i = banks[b].presets.length - 1; }
    else { b = (b + 1) % banks.length; i = 0; }
    if (banks[b].presets.length) break;
  }
  if (banks[b].presets.length) applyPreset(b, Math.max(0, Math.min(banks[b].presets.length - 1, i)));
}
function say(t) { showOverlay('PRESETS', t); }
// files: Max dictionaries read and write JSON
function readJson(path) { var d = new Dict(); d.import_json(path); return JSON.parse(d.stringify()); }
function writeJson(path, o) { var d = new Dict(); d.parse(JSON.stringify(o)); d.export_json(path); }
function bankDir() { var f = PATCHER && PATCHER.filepath ? '' + PATCHER.filepath : ''; var k = Math.max(f.lastIndexOf('/'), f.lastIndexOf('\\')); return k > 0 ? f.slice(0, k + 1) : ''; }
function userPath() { var d = bankDir(); return d ? d + PRODUCT + ' User Bank.json' : ''; }
var BANK_FORMAT = PRODUCT.toLowerCase() + '-bank';   // sts-mini-bank, sts-sq80-bank
function validBank(o) { return o && o.presets && o.presets.length !== undefined; }
function cleanPreset(p) {
  var init = FACTORY[0].presets[0].s, snd = {}; SOUND_KEYS.forEach(function (k) { snd[k] = p.s && p.s[k] !== undefined && isFinite(+p.s[k]) ? +p.s[k] : init[k]; });
  var o = { n: '' + (p.n || 'Preset'), s: snd }; if (typeof p.x === 'string') o.x = p.x; if (typeof p.c === 'string' && p.c.length < 24) o.c = p.c;
  return o;
}
function loadUserBank() {
  var path = userPath(); if (!path) return;
  try { var f = new File(path, 'read'); var exists = f.isopen; f.close(); if (!exists) return; } catch (e) { }   // nothing saved yet: no 'file not found' in the Max console
  try { var o = readJson(path); if (validBank(o)) { userBank.presets = o.presets.map(cleanPreset); (o.imports || []).forEach(function (q) { importBank(q, true); }); } } catch (e) { }
}
function saveUserBank() {
  var path = userPath(); if (!path) { say('no folder for the User bank — EXPORT it'); return false; }
  try { writeJson(path, { format: BANK_FORMAT, version: 1, name: 'User', presets: userBank.presets, imports: imports }); return true; } catch (e) { say('could not write the User bank'); return false; }
}
function importBank(path, quiet) {
  try {
    var o = readJson(path); if (!validBank(o) || !o.presets.length) { if (!quiet) say('not a ' + PRODUCT + ' bank'); return; }
    var name = '' + (o.name || path.replace(/^.*[\/\\]/, '').replace(/\.json$/i, ''));
    var b = { name: name, presets: o.presets.map(cleanPreset), path: path }, at = -1;
    banks.forEach(function (x, i) { if (x.path === path) at = i; });
    if (at >= 0) banks[at] = b; else banks.push(b);
    if (imports.indexOf(path) < 0) { imports.push(path); if (!quiet) saveUserBank(); }
    if (!quiet) { say('loaded ' + name); if (browse) browse.bank = at >= 0 ? at : banks.length - 1; }
  } catch (e) { if (!quiet) say('could not read that file'); }
}
// the dialogs' answers (from the patch)
function savename() {
  // [dialog] answers "symbol <text>": the word symbol is Max's type tag, not part of the name
  var parts = Array.prototype.slice.call(arguments); if (parts.length && ('' + parts[0]) === 'symbol') parts.shift();
  var name = parts.join(' ').replace(/^\s+|\s+$/g, ''); if (!name) return;
  if (typeof namingPattern !== 'undefined' && namingPattern) { namingPattern = false; savePatternNamed(name); return; }
  var pr = capture(name), at = -1; userBank.presets.forEach(function (p, i) { if (p.n === name) at = i; });
  if (at >= 0) userBank.presets[at] = pr; else { userBank.presets.push(pr); at = userBank.presets.length - 1; }
  var ub = banks.indexOf(userBank); curBank = ub; curPreset = at; presetName = name; snapshot = stateKey();
  if (saveUserBank()) say('saved to User: ' + name);
  if (browse) browse.bank = ub; dirty = true;
}
function loadbank(path) { importBank('' + path, false); dirty = true; }
function exportbank(path) {
  path = '' + path; if (!/\.json$/i.test(path)) path += '.json';
  var b = banks[browse ? browse.bank : curBank];
  try { writeJson(path, { format: BANK_FORMAT, version: 1, name: b.name, presets: b.presets }); say('exported ' + b.name); } catch (e) { say('could not write that file'); }
}
function deletePreset() {
  if (banks[curBank] !== userBank || !userBank.presets[curPreset]) { say('only User presets can be deleted'); return; }
  var n = userBank.presets[curPreset].n; userBank.presets.splice(curPreset, 1); curPreset = Math.max(0, curPreset - 1);
  if (saveUserBank()) say('deleted ' + n);
}
/** after the parameters are attached: the User bank, and whether the set holds Init or its own sound */
function startPresets() {
  if (!userLoaded) { userLoaded = true; loadUserBank(); if (typeof loadUserPatterns === 'function') loadUserPatterns(); }
  snapshot = stateKey(); var init = FACTORY[0].presets[0], same = SOUND_KEYS.every(function (k) { return Math.abs(vals[k] - init.s[k]) < 0.05; });
  presetName = same ? 'Init' : 'Live Set'; if (!same) snapshot = '';
}

// ==== drawing: the bar on the display, the browser over it ======================================================
function presetBar(x, y, w) {
  var by = y + 8, bh = 17, bk = banks[curBank], mod = snapshot && stateKey() !== snapshot, hb = hover === 'p:bank', hn = hover === 'p:name';
  R.push({ id: 'p:bank', kind: 'button', x: x + 8, y: by, w: 56, h: bh }, { id: 'p:prev', kind: 'button', x: x + 66, y: by, w: 16, h: bh },
    { id: 'p:name', kind: 'button', x: x + 82, y: by, w: w - 128, h: bh }, { id: 'p:next', kind: 'button', x: x + w - 46, y: by, w: 16, h: bh }, { id: 'p:save', kind: 'button', x: x + w - 28, y: by, w: 20, h: bh });
  rr(x + 8, by, w - 16, bh, 5); rgba([1, 1, 1], 0.04); g.fill();
  rr(x + 9, by + 1, 54, bh - 2, 4); rgba(browse ? ACCENT : [1, 1, 1], browse ? 0.92 : hb ? 0.12 : 0.07); g.fill();
  text(fit(bk.name.toUpperCase(), 48, F_BOLD, 7.5, 0.6), x + 36, by + 11.5, F_BOLD, 7.5, browse ? ON_ACCENT : DIM, 1, 0.5, 0.6);
  chevron(x + 74, by + 8.5, -1, hover === 'p:prev'); chevron(x + w - 38, by + 8.5, 1, hover === 'p:next');
  text(fit(presetName + (mod ? ' *' : ''), w - 136, F_MED, 9.5, 0), x + 82 + (w - 128) / 2, by + 12, F_MED, 9.5, hn ? ACCENT : INK, 1, 0.5, 0);
  var sx = x + w - 18, sy = by + 8.5, hs = hover === 'p:save'; rgba(hs ? ACCENT : DIM, 1); g.set_line_width(1.2);   // save: a disk
  rr(sx - 4.5, sy - 4.5, 9, 9, 1.5); g.stroke(); g.new_path(); g.rectangle(sx - 2.5, sy - 4.5, 5, 3); g.fill(); g.new_path(); g.rectangle(sx - 2.5, sy + 1, 5, 2.5); g.fill();
}
var PER_PAGE = 10;   // five rows: the page arrows sit under them
function browser(x, y, w, h) {
  var b = banks[browse.bank], ty = y + 30;
  rr(x + 1, y + 28, w - 2, h - 29, 6); rgba([0.025, 0.028, 0.032], 1); g.fill();
  // bank tabs, three at a time
  var first = Math.max(0, Math.min(browse.bank - 1, banks.length - 3));
  R.push({ id: 'br:tabprev', kind: 'button', x: x + 4, y: ty, w: 16, h: 16 }, { id: 'br:tabnext', kind: 'button', x: x + w - 20, y: ty, w: 16, h: 16 });
  if (banks.length > 3) { chevron(x + 12, ty + 8, -1, hover === 'br:tabprev'); chevron(x + w - 12, ty + 8, 1, hover === 'br:tabnext'); }
  for (var t = 0; t < Math.min(3, banks.length); t++) {
    var bi = first + t, tw = (w - 44) / 3, tx = x + 22 + t * tw, sel = bi === browse.bank, id = 'br:tab:' + bi, hot = hover === id;
    R.push({ id: id, kind: 'btab', bank: bi, x: tx, y: ty, w: tw - 3, h: 16 });
    rr(tx, ty, tw - 3, 16, 8); rgba(sel ? ACCENT : [1, 1, 1], sel ? 0.92 : hot ? 0.12 : 0.06); g.fill();
    text(fit(banks[bi].name.toUpperCase(), tw - 10, F_BOLD, 7.5, 0.5), tx + (tw - 3) / 2, ty + 11, F_BOLD, 7.5, sel ? ON_ACCENT : DIM, 1, 0.5, 0.5);
  }
  // the presets, two columns
  var pages = Math.max(1, Math.ceil(b.presets.length / PER_PAGE)); browse.page = Math.min(browse.page, pages - 1);
  var ly = ty + 21;
  if (!b.presets.length) text(b.user ? 'Save a sound with the disk' : 'Empty bank', x + w / 2, ly + 42, F_MED, 9, FAINT, 1, 0.5, 0);
  var onPage = Math.min(PER_PAGE, b.presets.length - browse.page * PER_PAGE), rows = Math.max(1, Math.ceil(onPage / 2));
  for (var k = 0; k < PER_PAGE; k++) {
    var pi = browse.page * PER_PAGE + k, pr = b.presets[pi]; if (!pr) break;
    var col = Math.floor(k / rows), row = k % rows, ix = x + 6 + col * ((w - 12) / 2), iy = ly + row * 13.5, iw = (w - 12) / 2 - 3;
    var cur0 = browse.bank === curBank && pi === curPreset, idp = 'br:p:' + pi, hp = hover === idp;
    R.push({ id: idp, kind: 'preset', bank: browse.bank, i: pi, x: ix, y: iy, w: iw, h: 13 });
    if (cur0 || hp) { rr(ix, iy, iw, 13, 4); rgba(cur0 ? ACCENT : [1, 1, 1], cur0 ? 0.18 : 0.07); g.fill(); }
    text(fit(pr.n, iw - 16, F_MED, 8.5, 0), ix + 6, iy + 9.5, F_MED, 8.5, cur0 ? ACCENT : INK, cur0 ? 1 : 0.88, 0, 0);
  }
  if (pages > 1) {
    var gy0 = y + h - 40;
    R.push({ id: 'br:pgprev', kind: 'button', x: x + w - 66, y: gy0, w: 16, h: 14 }, { id: 'br:pgnext', kind: 'button', x: x + w - 38, y: gy0, w: 16, h: 14 });
    chevron(x + w - 58, gy0 + 7, -1, hover === 'br:pgprev'); chevron(x + w - 30, gy0 + 7, 1, hover === 'br:pgnext');
    text((browse.page + 1) + '/' + pages, x + w - 44, gy0 + 10, F_BOLD, 7.5, DIM, 1, 0.5, 0);
  }
  // actions
  var fy = y + h - 21, ax = x + 6;
  [['br:load', 'LOAD', 40], ['br:export', 'EXPORT', 50], ['br:del', 'DELETE', 48, false, CORAL]].forEach(function (a) {
    if (a[0] === 'br:del' && !b.user) return;
    pill(a[0], ax, fy, a[2], 15, a[1], !!a[3], a[4] || ACCENT, 'button', null, 7); ax += a[2] + 3;
  });
  iconButton('br:close', x + w - 22, fy, 16, 15, function (cx, cy) { g.new_path(); g.move_to(cx - 3, cy - 3); g.line_to(cx + 3, cy + 3); g.move_to(cx + 3, cy - 3); g.line_to(cx - 3, cy + 3); g.stroke(); });
}

// ==== clicks ======================================================================================================
/** a click while the browser is open, or on the bar; true when handled */
function bankClick(r) {
  if (browse && (!r || (r.id.indexOf('br:') !== 0 && r.id.indexOf('p:') !== 0))) { browse = null; dirty = true; return true; }   // a click outside closes it
  if (!r) return false;
  if (r.kind === 'preset') applyPreset(r.bank, r.i);
  else if (r.kind === 'btab') { browse.bank = r.bank; browse.page = 0; }
  else if (r.id === 'br:tabprev') { browse.bank = (browse.bank - 1 + banks.length) % banks.length; browse.page = 0; }
  else if (r.id === 'br:tabnext') { browse.bank = (browse.bank + 1) % banks.length; browse.page = 0; }
  else if (r.id === 'br:pgprev') browse.page = Math.max(0, browse.page - 1);
  else if (r.id === 'br:pgnext') browse.page++;
  else if (r.id === 'br:load') outlet(1, 'open');
  else if (r.id === 'br:export') outlet(1, 'export');
  else if (r.id === 'br:del') deletePreset();
  else if (r.id === 'br:close') browse = null;
  else if (r.id === 'p:bank' || r.id === 'p:name') { browse = browse ? null : { bank: curBank, page: Math.floor(curPreset / PER_PAGE) }; about = false; }
  else if (r.id === 'p:prev') stepPreset(-1);
  else if (r.id === 'p:next') stepPreset(1);
  else if (r.id === 'p:save') { if (typeof namingPattern !== 'undefined') namingPattern = false; outlet(1, 'name'); }
  else return false;
  dirty = true; return true;
}
/** for the tests: what the bar shows */
function presetState() { return { name: presetName, modified: !!(snapshot && stateKey() !== snapshot), bank: banks[curBank].name, preset: curPreset, browsing: !!browse }; }
var BANK_INFO = ['Presets', '‹ › step through the presets; the name opens the browser (banks, LOAD, EXPORT); the disk saves the sound to the User bank. * = changed since loaded. Presets are sounds only: the sequencer is left alone (save patterns with the disk in the SEQ header).'];

PER_PAGE = 6;   // the S101 display is shorter: three rows a page