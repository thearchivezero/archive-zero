export const T = {
  ink:"#080604", inkB:"#0d0a05", inkC:"#131008", inkD:"#181208",
  amber:"#d4930a", amberDim:"#7a5206", amberFaint:"#3a2804",
  amberGlow:"rgba(212,147,10,0.18)",
  crimson:"#aa1122", crimsonDim:"#5a0008",
  paper:"#e8dfc8", paperDim:"#a09070", muted:"#6a5a40",
  wire:"#2a1e0a", wireDim:"#1a1205",
  green:"#2ecc5a",
  // Light mode (document mode)
  LT_bg:"#f4efe0", LT_card:"#ede8d5", LT_border:"#c8b890",
  LT_text:"#1a1205", LT_muted:"#6a5a35", LT_amber:"#8a5a00",
};

export const TAG_COLS = {
  "EPSTEIN FILES": T.crimson,
  "UAP EVIDENCE": "#c47a1a",
  "DIRECT CONTACT": T.amber,
  "DEEP HISTORY": T.muted,
  "INSTITUTIONAL FAILURE": "#c45000",
  "SUPPRESSED SCIENCE": "#3a8a6a",
  "SHADOW GOVERNANCE": "#8a6090",
  "COLD WAR": "#6a90aa",
};

export const RANKS = [
  { min:0,  label:"CIVILIAN",     col:"#4a4a4a", next:1   },
  { min:1,  label:"ANALYST",      col:T.amberDim, next:3  },
  { min:3,  label:"INVESTIGATOR", col:T.amber,    next:6  },
  { min:6,  label:"CLEARANCE",    col:T.crimson,  next:10 },
  { min:10, label:"EYES ONLY",    col:"#ffd700",  next:999},
];
export const getRank = n => [...RANKS].reverse().find(r => n >= r.min) || RANKS[0];

export const RATINGS = [
  {v:1, label:"DISINFO",    col:"#444"},
  {v:2, label:"UNVERIFIED", col:"#7a5520"},
  {v:3, label:"PLAUSIBLE",  col:T.amberDim},
  {v:4, label:"CREDIBLE",   col:T.amber},
  {v:5, label:"CONFIRMED",  col:T.crimson},
];

export const HANDLES = [
  "former_contractor_7","EYES_ONLY_SOURCE","anon_clearance_lv4",
  "deep_throat_2049","node_7_witness","redacted_source","mirror_keeper",
  "signal_interceptor","black_site_survivor","NDA_expired_2023",
  "document_zero","the_archivist","patriot_act_refugee","echo_flight_1967",
  "epstein_adjacent","dec19_witness","copy_paste_reveal","undisclosed_9","classified_leak",
];

export const rndHandle = () => HANDLES[Math.floor(Math.random() * HANDLES.length)];
export const ago = ts => {
  const d=Date.now()-ts, m=Math.floor(d/6e4), h=Math.floor(d/36e5), dy=Math.floor(d/864e5);
  return m<1?"just now":m<60?`${m}m ago`:h<24?`${h}h ago`:`${dy}d ago`;
};
export const wordCount = str => str?.split(/\s+/).filter(Boolean).length || 0;
export const calcReadTime = str => `${Math.max(1, Math.ceil(wordCount(str)/200))} MIN READ`;
