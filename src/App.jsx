import { useState, useEffect, useRef, useCallback } from 'react';
import { T, TAG_COLS, RANKS, getRank, RATINGS, rndHandle, ago, calcReadTime } from './tokens.js';
import { FILES, LOCKED_FILES } from './files.js';
import { useStore, hashPw, genSalt, genToken } from './hooks.js';

// ── INITIAL DATA ─────────────────────────────────────────────────────────────
const INIT_UPDATES = [
  { id:1, ts: Date.now()-3600000,   text:"MARCH 12 2026: Pam Bondi failed to appear before House Oversight. Subpoena escalation confirmed.", file:"epstein-disclosure" },
  { id:2, ts: Date.now()-86400000,  text:"MARCH 11 2026: New Mexico authorities extended Zorro Ranch search area. Evidence transport confirmed.", file:"epstein-disclosure" },
  { id:3, ts: Date.now()-172800000, text:"MARCH 10 2026: Pentagon UAP office budget document leaked. Three contractor identities redacted.", file:"nuclear-watchers" },
  { id:4, ts: Date.now()-259200000, text:"MARCH 9 2026: Prince Andrew extradition hearing set for April 14.", file:"epstein-network" },
  { id:5, ts: Date.now()-345600000, text:"MARCH 8 2026: Grusch filed formal complaint against DoD inspector general. Names three officials.", file:"nuclear-watchers" },
];
const INIT_REQUESTS = [
  { id:1, title:"MK-ULTRA: THE 150 SUB-PROJECTS", tag:"INSTITUTIONAL FAILURE", votes:247, voters:[] },
  { id:2, title:"OPERATION NORTHWOODS — THE FULL DOCUMENT", tag:"COLD WAR", votes:189, voters:[] },
  { id:3, title:"THE WEXNER TRANSFER — HOW EPSTEIN GOT THE MANSION", tag:"EPSTEIN FILES", votes:312, voters:[] },
  { id:4, title:"SNOWDEN FILES — STILL UNRELEASED", tag:"SHADOW GOVERNANCE", votes:156, voters:[] },
  { id:5, title:"GÖBEKLI TEPE — THE SUPPRESSED EXCAVATION REPORTS", tag:"DEEP HISTORY", votes:203, voters:[] },
];

// ── UTILITY ───────────────────────────────────────────────────────────────────
const cx = (...args) => args.filter(Boolean).join(' ');
const fmtNum = n => n >= 1000 ? (n/1000).toFixed(1)+'K' : String(n);

// ── TOAST SYSTEM ─────────────────────────────────────────────────────────────
let _addToast = null;
export const toast = (msg, type='info') => _addToast && _addToast(msg, type);

function ToastContainer() {
  const [toasts, setToasts] = useState([]);
  useEffect(() => {
    _addToast = (msg, type) => {
      const id = Date.now();
      setToasts(p => [...p, { id, msg, type }]);
      setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 3500);
    };
  }, []);
  const col = { success: T.green, error: T.crimson, info: T.amber, rank: '#ffd700' };
  return (
    <div style={{ position:'fixed', bottom:24, right:24, zIndex:9999, display:'flex', flexDirection:'column', gap:8 }}>
      {toasts.map(t => (
        <div key={t.id} style={{
          background: T.inkC, border: `1px solid ${col[t.type]||T.amber}`,
          color: col[t.type]||T.amber, padding:'10px 16px',
          fontFamily:'Space Mono,monospace', fontSize:11, letterSpacing:1,
          boxShadow:`0 0 12px ${col[t.type]||T.amber}44`,
          animation:'fadeInUp 0.3s ease', maxWidth:300,
        }}>{t.msg}</div>
      ))}
    </div>
  );
}

// ── READING PROGRESS BAR ─────────────────────────────────────────────────────
function ReadingProgress({ active }) {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    if (!active) { setPct(0); return; }
    const onScroll = () => {
      const el = document.documentElement;
      const scrolled = el.scrollTop;
      const total = el.scrollHeight - el.clientHeight;
      setPct(total > 0 ? Math.min(100, (scrolled / total) * 100) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive:true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [active]);
  if (!active) return null;
  return (
    <div style={{ position:'fixed', top:0, left:0, right:0, height:3, zIndex:10000, background: T.wire }}>
      <div style={{ height:'100%', width:`${pct}%`, background:`linear-gradient(90deg,${T.amber},#ffd700)`, transition:'width 0.1s' }} />
    </div>
  );
}

// ── BREAKING BANNER ──────────────────────────────────────────────────────────
function BreakingBanner({ text }) {
  const [vis, setVis] = useState(true);
  if (!vis || !text) return null;
  return (
    <div style={{ background: T.crimson, color:'#fff', fontFamily:'Space Mono,monospace', fontSize:11,
      letterSpacing:2, padding:'8px 16px', display:'flex', alignItems:'center', gap:12, position:'relative' }}>
      <span style={{ background:'#fff', color: T.crimson, padding:'2px 6px', fontWeight:700, fontSize:10 }}>BREAKING</span>
      <span style={{ flex:1 }}>{text}</span>
      <button onClick={() => setVis(false)} style={{ background:'none', border:'none', color:'#fff', cursor:'pointer', fontSize:16, lineHeight:1 }}>×</button>
    </div>
  );
}

// ── EMAIL CAPTURE MODAL ──────────────────────────────────────────────────────
function EmailModal({ onClose, onCapture }) {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const submit = () => {
    if (!email.includes('@')) return;
    onCapture(email);
    setSent(true);
    setTimeout(onClose, 2000);
  };
  return (
    <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.85)', zIndex:8000,
      display:'flex', alignItems:'center', justifyContent:'center', padding:16 }}>
      <div style={{ background: T.inkC, border:`1px solid ${T.amber}`, maxWidth:480, width:'100%', padding:32, position:'relative' }}>
        <button onClick={onClose} style={{ position:'absolute', top:12, right:16, background:'none', border:'none', color: T.paperDim, cursor:'pointer', fontSize:20 }}>×</button>
        {sent ? (
          <div style={{ color: T.amber, fontFamily:'Space Mono,monospace', textAlign:'center', padding:'16px 0' }}>
            <div style={{ fontSize:24, marginBottom:8 }}>✓</div>
            <div style={{ letterSpacing:2 }}>ACCESS GRANTED</div>
          </div>
        ) : (<>
          <div style={{ color: T.crimson, fontFamily:'Space Mono,monospace', fontSize:10, letterSpacing:3, marginBottom:8 }}>CLASSIFIED BRIEFING</div>
          <div style={{ color: T.paper, fontFamily:'"Bebas Neue",sans-serif', fontSize:28, letterSpacing:2, marginBottom:12 }}>
            GET THE NEXT FILE FIRST
          </div>
          <div style={{ color: T.paperDim, fontFamily:'"IM Fell English",serif', fontSize:14, marginBottom:24, lineHeight:1.6 }}>
            New investigation files drop before public release. Tip notifications. Weekly classified briefing.
            Your email address is the only asset that can't be banned, shadowbanned, or demonetised.
          </div>
          <input value={email} onChange={e => setEmail(e.target.value)}
            onKeyDown={e => e.key==='Enter' && submit()}
            placeholder="your@email.com"
            style={{ width:'100%', background: T.wire, border:`1px solid ${T.amberFaint}`,
              color: T.paper, fontFamily:'Space Mono,monospace', fontSize:12, padding:'10px 12px',
              marginBottom:12, boxSizing:'border-box', outline:'none' }} />
          <button onClick={submit} style={{ width:'100%', background: T.amber, color: T.ink,
            border:'none', fontFamily:'Space Mono,monospace', fontSize:12, letterSpacing:2,
            padding:'12px 0', cursor:'pointer', fontWeight:700 }}>
            GRANT ACCESS →
          </button>
        </>)}
      </div>
    </div>
  );
}

// ── CLEARANCE CERTIFICATE ────────────────────────────────────────────────────
function ClearanceCert({ file, user, onClose }) {
  const date = new Date().toLocaleDateString('en-GB', { day:'2-digit', month:'long', year:'numeric' }).toUpperCase();
  return (
    <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.9)', zIndex:8000,
      display:'flex', alignItems:'center', justifyContent:'center', padding:16 }}>
      <div style={{ background: T.LT_bg, border:`2px solid ${T.amber}`, maxWidth:480, width:'100%', padding:40, textAlign:'center', position:'relative', color: T.LT_text }}>
        <button onClick={onClose} style={{ position:'absolute', top:12, right:16, background:'none', border:'none', color: T.LT_muted, cursor:'pointer', fontSize:20 }}>×</button>
        <div style={{ fontFamily:'Space Mono,monospace', fontSize:9, letterSpacing:3, color: T.LT_muted, marginBottom:8 }}>ARCHIVE ZERO // SECURE ACCESS</div>
        <div style={{ fontFamily:'"Bebas Neue",sans-serif', fontSize:36, letterSpacing:4, color: T.crimson, marginBottom:4 }}>CLEARANCE GRANTED</div>
        <div style={{ width:80, height:2, background: T.amber, margin:'0 auto 24px' }} />
        <div style={{ fontFamily:'"IM Fell English",serif', fontSize:14, color: T.LT_muted, marginBottom:8 }}>This certifies that</div>
        <div style={{ fontFamily:'"Bebas Neue",sans-serif', fontSize:22, letterSpacing:3, marginBottom:4 }}>{user?.username || 'ANONYMOUS ANALYST'}</div>
        <div style={{ fontFamily:'"IM Fell English",serif', fontSize:13, color: T.LT_muted, marginBottom:16 }}>has reviewed the classified file</div>
        <div style={{ fontFamily:'Space Mono,monospace', fontSize:13, letterSpacing:2, color: T.crimson, marginBottom:8 }}>{file.code} // {file.title}</div>
        <div style={{ width:40, height:1, background: T.LT_border, margin:'0 auto 16px' }} />
        <div style={{ fontFamily:'Space Mono,monospace', fontSize:10, color: T.LT_muted }}>{date}</div>
        <div style={{ marginTop:24, fontFamily:'Space Mono,monospace', fontSize:9, color: T.LT_muted, letterSpacing:1 }}>SCREENSHOT &amp; SHARE — #ARCHIVEZERO</div>
      </div>
    </div>
  );
}

// ── TIP SUBMISSION MODAL ─────────────────────────────────────────────────────
function TipModal({ onClose, onSubmit }) {
  const [text, setText] = useState('');
  const [sent, setSent] = useState(false);
  const submit = () => {
    if (!text.trim()) return;
    onSubmit(text);
    setSent(true);
    setTimeout(onClose, 2000);
  };
  return (
    <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.85)', zIndex:8000,
      display:'flex', alignItems:'center', justifyContent:'center', padding:16 }}>
      <div style={{ background: T.inkC, border:`1px solid ${T.amberDim}`, maxWidth:500, width:'100%', padding:32, position:'relative' }}>
        <button onClick={onClose} style={{ position:'absolute', top:12, right:16, background:'none', border:'none', color: T.paperDim, cursor:'pointer', fontSize:20 }}>×</button>
        {sent ? (
          <div style={{ color: T.amber, fontFamily:'Space Mono,monospace', textAlign:'center', padding:'16px 0', letterSpacing:2 }}>TIP RECEIVED — ENCRYPTED</div>
        ) : (<>
          <div style={{ color: T.amber, fontFamily:'Space Mono,monospace', fontSize:10, letterSpacing:3, marginBottom:8 }}>SUBMIT A TIP</div>
          <div style={{ color: T.paper, fontFamily:'"Bebas Neue",sans-serif', fontSize:22, letterSpacing:2, marginBottom:12 }}>ANONYMOUS SUBMISSION</div>
          <div style={{ color: T.muted, fontFamily:'"IM Fell English",serif', fontSize:13, marginBottom:20, lineHeight:1.5 }}>
            Your IP address is not logged. Your identity is not recorded. Submit documents, leads, or information.
          </div>
          <textarea value={text} onChange={e => setText(e.target.value)} rows={5}
            placeholder="Describe your tip, paste document text, or provide a lead..."
            style={{ width:'100%', background: T.wire, border:`1px solid ${T.amberFaint}`,
              color: T.paper, fontFamily:'"IM Fell English",serif', fontSize:13, padding:'10px 12px',
              resize:'vertical', boxSizing:'border-box', outline:'none', marginBottom:12 }} />
          <button onClick={submit} style={{ width:'100%', background: T.amberFaint, color: T.amber,
            border:`1px solid ${T.amberDim}`, fontFamily:'Space Mono,monospace', fontSize:11,
            letterSpacing:2, padding:'12px 0', cursor:'pointer' }}>
            TRANSMIT SECURELY →
          </button>
        </>)}
      </div>
    </div>
  );
}

// ── SHARE BUTTONS ────────────────────────────────────────────────────────────
function ShareButtons({ file }) {
  const url = encodeURIComponent(window.location.href);
  const text = encodeURIComponent(`${file.title} — ${file.subtitle} | Archive Zero`);
  const copy = () => { navigator.clipboard.writeText(window.location.href); toast('Link copied', 'success'); };
  const btnStyle = { display:'inline-flex', alignItems:'center', gap:6,
    fontFamily:'Space Mono,monospace', fontSize:10, letterSpacing:1.5,
    padding:'7px 14px', cursor:'pointer', border:'none' };
  return (
    <div style={{ display:'flex', gap:8, flexWrap:'wrap', margin:'16px 0' }}>
      <a href={`https://twitter.com/intent/tweet?url=${url}&text=${text}`} target="_blank" rel="noreferrer"
        style={{ ...btnStyle, background: T.wire, color: T.paper, textDecoration:'none' }}>𝕏 POST</a>
      <a href={`https://www.reddit.com/submit?url=${url}&title=${text}`} target="_blank" rel="noreferrer"
        style={{ ...btnStyle, background: T.wire, color:'#ff6314', textDecoration:'none' }}>REDDIT</a>
      <button onClick={copy} style={{ ...btnStyle, background: T.wire, color: T.amber }}>⎘ COPY LINK</button>
    </div>
  );
}

// ── SECTION NAV SIDEBAR ──────────────────────────────────────────────────────
function SectionNav({ sections, activeSection }) {
  return (
    <div style={{ position:'sticky', top:80, width:180, flexShrink:0 }}>
      <div style={{ fontFamily:'Space Mono,monospace', fontSize:9, letterSpacing:2, color: T.muted, marginBottom:12 }}>CONTENTS</div>
      {sections.map(s => (
        <a key={s.id} href={`#${s.id}`}
          style={{ display:'block', fontFamily:'Space Mono,monospace', fontSize:9, letterSpacing:1,
            color: activeSection===s.id ? T.amber : T.muted, textDecoration:'none',
            padding:'5px 0 5px 8px',
            borderLeft: `2px solid ${activeSection===s.id ? T.amber : T.wire}`,
            marginBottom:4, lineHeight:1.4, transition:'all 0.2s' }}>
          {s.heading}
        </a>
      ))}
    </div>
  );
}

// ── COMMENT THREAD ───────────────────────────────────────────────────────────
function CommentThread({ fileId, user }) {
  const [comments, setComments] = useStore(`az_comments_${fileId}`, []);
  const [text, setText] = useState('');
  const [replyTo, setReplyTo] = useState(null);

  const post = () => {
    if (!text.trim() || !user) return;
    const c = { id: Date.now(), ts: Date.now(), text: text.trim(),
      user: user.username, rank: user.filesRead || 0,
      replyTo: replyTo?.id || null, replyUser: replyTo?.user || null,
      votes:0, voters:[], pinned:false };
    setComments([...comments, c]);
    setText('');
    setReplyTo(null);
    toast('Comment posted', 'success');
  };

  const vote = (id, dir) => {
    if (!user) return;
    setComments(comments.map(c => {
      if (c.id !== id) return c;
      const voted = c.voters.includes(user.username);
      if (voted) return c;
      return { ...c, votes: c.votes + dir, voters: [...c.voters, user.username] };
    }));
  };

  const pin = (id) => {
    if (user?.username !== 'archivist') return;
    setComments(comments.map(c => ({ ...c, pinned: c.id === id ? !c.pinned : c.pinned })));
  };

  const sorted = [...comments].sort((a,b) => (b.pinned?1:0) - (a.pinned?1:0) || b.votes - a.votes);
  const top = sorted.filter(c => !c.replyTo);
  const getReplies = id => sorted.filter(c => c.replyTo === id);
  const rank = n => getRank(n);

  const renderComment = (c, isReply=false) => (
    <div key={c.id} style={{ marginLeft: isReply?24:0, marginBottom:10 }}>
      <div style={{ background: c.pinned ? `${T.amberFaint}88` : T.wire,
        border:`1px solid ${c.pinned ? T.amber : T.amberFaint}`,
        padding:'10px 14px' }}>
        {c.pinned && <div style={{ fontFamily:'Space Mono,monospace', fontSize:9, color: T.amber, letterSpacing:2, marginBottom:6 }}>📌 PINNED BY ARCHIVIST</div>}
        {c.replyUser && <div style={{ fontFamily:'Space Mono,monospace', fontSize:9, color: T.muted, marginBottom:4 }}>↩ RE: {c.replyUser}</div>}
        <div style={{ display:'flex', gap:8, alignItems:'center', marginBottom:6 }}>
          <span style={{ fontFamily:'Space Mono,monospace', fontSize:10, color: rank(c.rank).col }}>{c.user}</span>
          <span style={{ fontFamily:'Space Mono,monospace', fontSize:9, color: T.amberDim, background: T.amberFaint, padding:'1px 5px' }}>{rank(c.rank).label}</span>
          <span style={{ fontFamily:'Space Mono,monospace', fontSize:9, color: T.muted, marginLeft:'auto' }}>{ago(c.ts)}</span>
        </div>
        <div style={{ fontFamily:'"IM Fell English",serif', fontSize:14, color: T.paper, lineHeight:1.6, marginBottom:8 }}>{c.text}</div>
        <div style={{ display:'flex', gap:12, alignItems:'center' }}>
          <button onClick={() => vote(c.id, 1)} style={{ background:'none', border:'none', color: T.amber, cursor:'pointer', fontFamily:'Space Mono,monospace', fontSize:10 }}>▲ {c.votes}</button>
          <button onClick={() => vote(c.id, -1)} style={{ background:'none', border:'none', color: T.muted, cursor:'pointer', fontFamily:'Space Mono,monospace', fontSize:10 }}>▼</button>
          {!isReply && user && <button onClick={() => setReplyTo(c)} style={{ background:'none', border:'none', color: T.muted, cursor:'pointer', fontFamily:'Space Mono,monospace', fontSize:9, letterSpacing:1 }}>REPLY</button>}
          {user?.username === 'archivist' && <button onClick={() => pin(c.id)} style={{ background:'none', border:'none', color: T.muted, cursor:'pointer', fontFamily:'Space Mono,monospace', fontSize:9 }}>PIN</button>}
        </div>
      </div>
      {getReplies(c.id).map(r => renderComment(r, true))}
    </div>
  );

  const inputRow = { background: T.wire, border:`1px solid ${T.amberFaint}`, color: T.paper,
    fontFamily:'"IM Fell English",serif', fontSize:13, padding:'8px 12px', outline:'none', width:'100%', boxSizing:'border-box' };

  return (
    <div style={{ marginTop:32 }}>
      <div style={{ fontFamily:'Space Mono,monospace', fontSize:10, letterSpacing:3, color: T.amber, marginBottom:16 }}>
        INTELLIGENCE THREAD // {comments.length} REPORTS
      </div>
      {top.map(c => renderComment(c))}
      {user ? (
        <div style={{ marginTop:16 }}>
          {replyTo && <div style={{ fontFamily:'Space Mono,monospace', fontSize:9, color: T.amber, marginBottom:6 }}>↩ REPLYING TO {replyTo.user} <button onClick={() => setReplyTo(null)} style={{ background:'none', border:'none', color: T.muted, cursor:'pointer', marginLeft:8 }}>✕</button></div>}
          <textarea value={text} onChange={e => setText(e.target.value)} rows={3}
            placeholder={replyTo ? `Reply to ${replyTo.user}...` : "Your assessment..."}
            style={{ ...inputRow, marginBottom:8, resize:'vertical' }} />
          <button onClick={post} style={{ background: T.amberFaint, color: T.amber, border:`1px solid ${T.amberDim}`,
            fontFamily:'Space Mono,monospace', fontSize:10, letterSpacing:2, padding:'8px 20px', cursor:'pointer' }}>
            SUBMIT REPORT
          </button>
        </div>
      ) : (
        <div style={{ fontFamily:'Space Mono,monospace', fontSize:10, color: T.muted, padding:'12px', border:`1px solid ${T.wire}`, textAlign:'center' }}>
          REGISTER TO JOIN INTELLIGENCE THREAD
        </div>
      )}
    </div>
  );
}

// ── FILE REQUEST BOARD ───────────────────────────────────────────────────────
function FileRequests({ user }) {
  const [requests, setRequests] = useStore('az_requests', INIT_REQUESTS);
  const [newTitle, setNewTitle] = useState('');
  const [newTag, setNewTag] = useState('EPSTEIN FILES');

  const upvote = id => {
    if (!user) return;
    setRequests(requests.map(r => {
      if (r.id !== id || r.voters.includes(user.username)) return r;
      return { ...r, votes: r.votes+1, voters:[...r.voters, user.username] };
    }));
  };
  const submit = () => {
    if (!newTitle.trim() || !user) return;
    const r = { id: Date.now(), title: newTitle.trim().toUpperCase(), tag: newTag, votes:1, voters:[user.username] };
    setRequests([...requests, r]);
    setNewTitle('');
    toast('File request submitted', 'success');
  };
  const sorted = [...requests].sort((a,b) => b.votes - a.votes);

  return (
    <div style={{ padding:'24px 0' }}>
      <div style={{ fontFamily:'Space Mono,monospace', fontSize:10, letterSpacing:3, color: T.amber, marginBottom:20 }}>
        INVESTIGATION REQUESTS — VOTE FOR WHAT GETS PUBLISHED NEXT
      </div>
      {sorted.map(r => (
        <div key={r.id} style={{ display:'flex', alignItems:'center', gap:12, padding:'10px 14px', marginBottom:8, background: T.wire, border:`1px solid ${T.amberFaint}` }}>
          <button onClick={() => upvote(r.id)} style={{ background: T.amberFaint, border:`1px solid ${T.amberDim}`, color: T.amber,
            fontFamily:'Space Mono,monospace', fontSize:11, padding:'4px 10px', cursor:'pointer', minWidth:52, textAlign:'center' }}>
            ▲ {r.votes}
          </button>
          <div>
            <div style={{ fontFamily:'Space Mono,monospace', fontSize:11, color: T.paper, letterSpacing:1 }}>{r.title}</div>
            <div style={{ fontFamily:'Space Mono,monospace', fontSize:9, color: TAG_COLS[r.tag]||T.amber, marginTop:2 }}>{r.tag}</div>
          </div>
        </div>
      ))}
      {user && (
        <div style={{ marginTop:16, display:'flex', gap:8, flexWrap:'wrap' }}>
          <input value={newTitle} onChange={e => setNewTitle(e.target.value)}
            onKeyDown={e => e.key==='Enter' && submit()}
            placeholder="REQUEST A NEW INVESTIGATION..."
            style={{ flex:1, minWidth:200, background: T.wire, border:`1px solid ${T.amberFaint}`,
              color: T.paper, fontFamily:'Space Mono,monospace', fontSize:11, padding:'8px 12px', outline:'none', boxSizing:'border-box' }} />
          <select value={newTag} onChange={e => setNewTag(e.target.value)}
            style={{ background: T.wire, border:`1px solid ${T.amberFaint}`, color: T.amber,
              fontFamily:'Space Mono,monospace', fontSize:10, padding:'8px 10px', outline:'none' }}>
            {Object.keys(TAG_COLS).map(t => <option key={t}>{t}</option>)}
          </select>
          <button onClick={submit} style={{ background: T.amberFaint, color: T.amber, border:`1px solid ${T.amberDim}`,
            fontFamily:'Space Mono,monospace', fontSize:10, letterSpacing:2, padding:'8px 16px', cursor:'pointer' }}>
            SUBMIT
          </button>
        </div>
      )}
    </div>
  );
}

// ── LIVE UPDATE FEED ─────────────────────────────────────────────────────────
function UpdateFeed({ onFileClick }) {
  const [updates] = useStore('az_updates', INIT_UPDATES);
  const [expanded, setExpanded] = useState(true);
  return (
    <div style={{ marginBottom:32 }}>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:12 }}>
        <div style={{ fontFamily:'Space Mono,monospace', fontSize:9, letterSpacing:3, color: T.crimson }}>⬤ LIVE DEVELOPMENTS</div>
        <button onClick={() => setExpanded(p=>!p)} style={{ background:'none', border:'none', color: T.muted, cursor:'pointer', fontFamily:'Space Mono,monospace', fontSize:9 }}>{expanded?'▲ COLLAPSE':'▼ EXPAND'}</button>
      </div>
      {expanded && updates.slice(0,5).map(u => (
        <div key={u.id} style={{ padding:'8px 12px', borderLeft:`2px solid ${T.crimson}`, marginBottom:6, background: T.inkC }}>
          <div style={{ fontFamily:'Space Mono,monospace', fontSize:9, color: T.crimson, marginBottom:3 }}>{ago(u.ts)}</div>
          <div style={{ fontFamily:'"IM Fell English",serif', fontSize:13, color: T.paper, lineHeight:1.5, marginBottom:4 }}>{u.text}</div>
          {u.file && <button onClick={() => onFileClick(u.file)} style={{ background:'none', border:'none', color: T.amber, cursor:'pointer', fontFamily:'Space Mono,monospace', fontSize:9, letterSpacing:1, padding:0 }}>VIEW FILE →</button>}
        </div>
      ))}
    </div>
  );
}

// ── FILE CARD ─────────────────────────────────────────────────────────────────
function FileCard({ file, onClick, lightMode }) {
  const bg = lightMode ? T.LT_card : T.inkC;
  const border = lightMode ? T.LT_border : T.amberFaint;
  const textCol = lightMode ? T.LT_text : T.paper;
  const mutedCol = lightMode ? T.LT_muted : T.muted;
  return (
    <div onClick={() => onClick(file)} style={{
      background: bg, border:`1px solid ${border}`, padding:20, cursor:'pointer',
      transition:'all 0.2s', position:'relative', overflow:'hidden',
    }}
    onMouseEnter={e => { e.currentTarget.style.borderColor = file.tagColor || T.amber; e.currentTarget.style.boxShadow=`0 0 16px ${(file.tagColor||T.amber)}22`; }}
    onMouseLeave={e => { e.currentTarget.style.borderColor = border; e.currentTarget.style.boxShadow='none'; }}>
      {file.isNew && <div style={{ position:'absolute', top:0, right:0, background: T.crimson, color:'#fff', fontFamily:'Space Mono,monospace', fontSize:8, letterSpacing:2, padding:'3px 8px' }}>JUST ADDED</div>}
      <div style={{ display:'flex', gap:8, alignItems:'center', marginBottom:8 }}>
        <span style={{ fontFamily:'Space Mono,monospace', fontSize:9, color: file.tagColor||T.amber, background:`${file.tagColor||T.amber}18`, padding:'2px 7px', letterSpacing:1 }}>{file.tag}</span>
        {file.status === 'BREAKING' && <span style={{ fontFamily:'Space Mono,monospace', fontSize:8, color: T.crimson, letterSpacing:2 }}>● BREAKING</span>}
      </div>
      <div style={{ fontFamily:'Space Mono,monospace', fontSize:9, color: mutedCol, letterSpacing:2, marginBottom:4 }}>{file.code}</div>
      <div style={{ fontFamily:'"Bebas Neue",sans-serif', fontSize:22, color: lightMode ? T.LT_amber : T.amber, letterSpacing:2, lineHeight:1.1, marginBottom:6 }}>{file.title}</div>
      <div style={{ fontFamily:'"IM Fell English",serif', fontSize:13, color: textCol, lineHeight:1.5, marginBottom:12 }}>{file.teaser}</div>
      <div style={{ display:'flex', gap:16, alignItems:'center' }}>
        <span style={{ fontFamily:'Space Mono,monospace', fontSize:9, color: mutedCol }}>{calcReadTime(file.intro + (file.sections||[]).map(s=>s.body).join(' '))}</span>
        <span style={{ fontFamily:'Space Mono,monospace', fontSize:9, color: mutedCol }}>👁 {fmtNum(file.credBase)} READS</span>
        <span style={{ fontFamily:'Space Mono,monospace', fontSize:9, color: mutedCol, marginLeft:'auto' }}>{file.updated}</span>
      </div>
    </div>
  );
}

// ── LOCKED FILE CARD ──────────────────────────────────────────────────────────
function LockedCard({ file, lightMode }) {
  const tierLabels = { 1:'TIER 1 — $5/MO', 2:'TIER 2 — $12/MO', 3:'TIER 3 — $25/MO' };
  return (
    <div style={{ background: lightMode ? T.LT_card : T.inkC, border:`1px solid ${T.amberFaint}`, padding:20, position:'relative', overflow:'hidden' }}>
      <div style={{ filter:'blur(3px)', opacity:0.4, pointerEvents:'none' }}>
        <div style={{ fontFamily:'Space Mono,monospace', fontSize:9, color: T.crimson, marginBottom:4 }}>{file.tag}</div>
        <div style={{ fontFamily:'Space Mono,monospace', fontSize:9, color: T.muted, letterSpacing:2, marginBottom:4 }}>{file.code}</div>
        <div style={{ fontFamily:'"Bebas Neue",sans-serif', fontSize:22, color: T.amber, letterSpacing:2, marginBottom:6 }}>{file.title}</div>
        <div style={{ fontFamily:'"IM Fell English",serif', fontSize:13, color: T.paper, lineHeight:1.5 }}>{file.teaser}</div>
      </div>
      <div style={{ position:'absolute', inset:0, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', background:'rgba(8,6,4,0.7)' }}>
        <div style={{ fontFamily:'Space Mono,monospace', fontSize:24, color: T.amber, marginBottom:8 }}>⬛</div>
        <div style={{ fontFamily:'Space Mono,monospace', fontSize:9, color: T.amber, letterSpacing:2, marginBottom:4 }}>CLASSIFIED</div>
        <div style={{ fontFamily:'Space Mono,monospace', fontSize:9, color: T.muted, marginBottom:12 }}>{tierLabels[file.tier]}</div>
        <a href="https://patreon.com" target="_blank" rel="noreferrer" style={{
          fontFamily:'Space Mono,monospace', fontSize:10, letterSpacing:2, color: T.ink,
          background: T.amber, padding:'7px 16px', textDecoration:'none', display:'block' }}>
          UNLOCK ON PATREON
        </a>
      </div>
    </div>
  );
}

// ── FILE DETAIL PAGE ──────────────────────────────────────────────────────────
function FilePage({ file, user, lightMode, onBack, onFileClick }) {
  const [revealed, setRevealed] = useState({});
  const [rating, setRating] = useState(null);
  const [activeSection, setActiveSection] = useState(file.sections?.[0]?.id);
  const [showCert, setShowCert] = useState(false);
  const [showTip, setShowTip] = useState(false);
  const [tipCount] = useStore('az_tipcount', 23);
  const [embedOpen, setEmbedOpen] = useState(false);
  const hasScrolledBottom = useRef(false);

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setActiveSection(e.target.id); });
    }, { threshold: 0.3 });
    (file.sections || []).forEach(s => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [file]);

  useEffect(() => {
    const check = () => {
      const el = document.documentElement;
      if (!hasScrolledBottom.current && el.scrollTop + el.clientHeight >= el.scrollHeight - 80) {
        hasScrolledBottom.current = true;
        if (user) setTimeout(() => setShowCert(true), 600);
      }
    };
    window.addEventListener('scroll', check, { passive: true });
    return () => window.removeEventListener('scroll', check);
  }, [user]);

  const bg        = lightMode ? T.LT_bg     : T.ink;
  const textCol   = lightMode ? T.LT_text   : T.paper;
  const mutedCol  = lightMode ? T.LT_muted  : T.muted;
  const cardBg    = lightMode ? T.LT_card   : T.inkC;
  const borderCol = lightMode ? T.LT_border : T.amberFaint;
  const amberCol  = lightMode ? T.LT_amber  : T.amber;
  const deepBg    = lightMode ? T.LT_card   : T.inkB;

  return (
    <div style={{ minHeight: '100vh', background: bg, color: textCol, width: '100%' }}>
      {showCert && <ClearanceCert file={file} user={user} onClose={() => setShowCert(false)} />}
      {showTip  && <TipModal onClose={() => setShowTip(false)} onSubmit={() => {}} />}

      {/* BREADCRUMB */}
      <div style={{ padding: '12px 32px', borderBottom: `1px solid ${borderCol}`, background: deepBg,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
        <button onClick={onBack} style={{ background: 'none', border: 'none', color: amberCol,
          cursor: 'pointer', fontFamily: 'Space Mono,monospace', fontSize: 9, letterSpacing: 2 }}>
          ← ARCHIVE INDEX
        </button>
        <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
          <span style={{ fontFamily: 'Space Mono,monospace', fontSize: 9, color: mutedCol, letterSpacing: 1 }}>{file.code}</span>
          <span style={{ fontFamily: 'Space Mono,monospace', fontSize: 9, color: file.tagColor || amberCol,
            background: `${file.tagColor || amberCol}18`, padding: '2px 8px', letterSpacing: 1 }}>{file.tag}</span>
          <span style={{ fontFamily: 'Space Mono,monospace', fontSize: 9, color: T.crimson, letterSpacing: 1 }}>{file.classification}</span>
        </div>
      </div>

      {/* HERO HEADER */}
      <div style={{ position: 'relative', background: lightMode ? T.LT_card : '#030201',
        borderBottom: `1px solid ${borderCol}`, overflow: 'hidden' }}>
        {!lightMode && (
          <div style={{ position: 'absolute', inset: 0,
            backgroundImage: 'repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,0.15) 2px,rgba(0,0,0,0.15) 4px)',
            pointerEvents: 'none' }} />
        )}
        <div style={{ maxWidth: 960, margin: '0 auto', padding: '48px 32px 40px', position: 'relative', zIndex: 1 }}>
          {/* Status */}
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 20, flexWrap: 'wrap' }}>
            {file.status === 'BREAKING' && (
              <span style={{ fontFamily: 'Space Mono,monospace', fontSize: 9, letterSpacing: 3,
                color: '#fff', background: T.crimson, padding: '3px 10px' }}>● BREAKING</span>
            )}
            <span style={{ fontFamily: 'Space Mono,monospace', fontSize: 9, color: mutedCol, letterSpacing: 2 }}>
              UPDATED {file.updated}
            </span>
            <span style={{ fontFamily: 'Space Mono,monospace', fontSize: 9, color: mutedCol }}>·</span>
            <span style={{ fontFamily: 'Space Mono,monospace', fontSize: 9, color: mutedCol }}>
              {calcReadTime(file.intro + (file.sections || []).map(s => s.body).join(' '))}
            </span>
            <span style={{ fontFamily: 'Space Mono,monospace', fontSize: 9, color: mutedCol }}>·</span>
            <span style={{ fontFamily: 'Space Mono,monospace', fontSize: 9, color: mutedCol }}>
              👁 {fmtNum(file.credBase + 100)} READS
            </span>
          </div>

          {/* Title */}
          <h1 style={{ fontFamily: '"Bebas Neue",sans-serif', fontSize: 'clamp(48px,8vw,96px)',
            color: amberCol, letterSpacing: 5, lineHeight: 0.92, margin: '0 0 12px',
            textShadow: lightMode ? 'none' : '0 0 80px rgba(212,147,10,0.2)' }}>
            {file.title}
          </h1>
          <div style={{ fontFamily: '"IM Fell English",serif', fontSize: 18,
            color: lightMode ? T.LT_muted : T.paperDim,
            fontStyle: 'italic', marginBottom: 24, maxWidth: 680, lineHeight: 1.5 }}>
            {file.subtitle}
          </div>

          {/* Classification divider */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
            <div style={{ height: 1, width: 40, background: amberCol }} />
            <span style={{ fontFamily: 'Space Mono,monospace', fontSize: 8, color: T.crimson, letterSpacing: 4 }}>
              {file.classification}
            </span>
            <div style={{ height: 1, flex: 1, background: borderCol }} />
          </div>

          {/* Share + tip */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 8 }}>
            <ShareButtons file={file} />
            <button onClick={() => setShowTip(true)} style={{ fontFamily: 'Space Mono,monospace', fontSize: 9,
              letterSpacing: 2, color: amberCol, background: 'none',
              border: `1px solid ${borderCol}`, padding: '7px 14px', cursor: 'pointer' }}>
              + SUBMIT TIP
            </button>
          </div>
          <div style={{ fontFamily: 'Space Mono,monospace', fontSize: 8, color: mutedCol, letterSpacing: 1 }}>
            ARCHIVE ZERO HAS RECEIVED {(tipCount || 23) + 1} TIPS — 12 INCORPORATED INTO FILES
          </div>
        </div>{/* end hero inner maxWidth */}
      </div>{/* end hero full-bleed */}

      {/* TWO-COLUMN BODY */}
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '40px 24px', display: 'flex', gap: 40, alignItems: 'flex-start' }}>

        {/* Sidebar */}
        <div id="fp-sidebar" style={{ width: 176, flexShrink: 0, display: 'none', position: 'sticky', top: 72 }}>
          <SectionNav sections={file.sections || []} activeSection={activeSection} />
          <div style={{ marginTop: 28, padding: '12px 0', borderTop: `1px solid ${borderCol}` }}>
            {[
              { l: 'FILE CODE', v: file.code },
              { l: 'EVIDENCE',  v: `${file.evidence?.length || 0} ITEMS` },
              { l: 'SOURCES',   v: `${file.sources?.length || 0} CITED` },
            ].map(s => (
              <div key={s.l} style={{ marginBottom: 10 }}>
                <div style={{ fontFamily: 'Space Mono,monospace', fontSize: 8, color: mutedCol, letterSpacing: 2 }}>{s.l}</div>
                <div style={{ fontFamily: 'Space Mono,monospace', fontSize: 10, color: amberCol, marginTop: 2 }}>{s.v}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Main column */}
        <div style={{ flex: 1, minWidth: 0 }}>

          {/* INTRO */}
          <div style={{ marginBottom: 40, paddingBottom: 32, borderBottom: `1px solid ${borderCol}` }}>
            <p style={{ fontFamily: '"IM Fell English",serif', fontSize: 17, lineHeight: 1.9,
              color: textCol, margin: 0, borderLeft: `3px solid ${amberCol}`, paddingLeft: 20 }}>
              {file.intro}
            </p>
          </div>

          {/* SECTIONS */}
          {(file.sections || []).map((s, si) => (
            <div key={s.id}>
              <div id={s.id} style={{ marginBottom: 48, scrollMarginTop: 80 }}>

                {/* Section heading */}
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, marginBottom: 20 }}>
                  <div style={{ fontFamily: 'Space Mono,monospace', fontSize: 28,
                    color: lightMode ? T.LT_border : T.wire, lineHeight: 1, fontWeight: 700, flexShrink: 0, marginTop: 4 }}>
                    {String(si + 1).padStart(2, '0')}
                  </div>
                  <h2 style={{ fontFamily: '"Bebas Neue",sans-serif', fontSize: 'clamp(20px,3vw,30px)',
                    color: amberCol, letterSpacing: 3, lineHeight: 1.1, margin: 0, flex: 1 }}>
                    {s.heading}
                  </h2>
                </div>
                <div style={{ height: 1, background: `linear-gradient(90deg,${amberCol}66,transparent)`, marginBottom: 24 }} />

                {/* Image */}
                {s.img && (
                  <figure style={{ margin: '0 0 28px' }}>
                    <img src={s.img} alt={s.imgCaption || ''} style={{ width: '100%', display: 'block',
                      filter: 'grayscale(40%) contrast(1.05)', border: `1px solid ${borderCol}` }} />
                    {s.imgCaption && (
                      <figcaption style={{ fontFamily: 'Space Mono,monospace', fontSize: 9, color: mutedCol,
                        padding: '8px 12px', background: cardBg, border: `1px solid ${borderCol}`,
                        borderTop: 'none', letterSpacing: 1, lineHeight: 1.5 }}>
                        {s.imgCaption}
                      </figcaption>
                    )}
                  </figure>
                )}

                {/* Body */}
                {s.body.split('\n\n').map((p, pi) => (
                  <p key={pi} style={{ fontFamily: '"IM Fell English",serif', fontSize: 16,
                    lineHeight: 1.85, color: textCol, marginBottom: 18 }}>{p}</p>
                ))}

                {/* Redacted */}
                {(s.redacted || []).map((r, ri) => {
                  const key = `${s.id}-${ri}`;
                  const open = revealed[key];
                  return (
                    <div key={ri} onClick={() => !open && setRevealed(p => ({ ...p, [key]: true }))}
                      style={{ margin: '24px 0', cursor: open ? 'default' : 'pointer' }}>
                      {open ? (
                        <div style={{ padding: '16px 20px', background: T.amberFaint,
                          border: `1px solid ${T.amber}`, borderLeft: `4px solid ${T.amber}` }}>
                          <div style={{ fontFamily: 'Space Mono,monospace', fontSize: 8,
                            color: T.amberDim, letterSpacing: 3, marginBottom: 8 }}>▓ DECLASSIFIED</div>
                          <div style={{ fontFamily: 'Space Mono,monospace', fontSize: 11,
                            color: T.amber, letterSpacing: 0.5, lineHeight: 1.8 }}>{r}</div>
                        </div>
                      ) : (
                        <div style={{ padding: '14px 20px', background: lightMode ? '#c8b880' : '#0a0806',
                          border: `1px solid ${lightMode ? '#a09060' : T.wire}`,
                          display: 'flex', alignItems: 'center', gap: 16 }}>
                          <div style={{ flex: 1, fontFamily: 'Space Mono,monospace', fontSize: 11,
                            color: lightMode ? '#6a5a30' : '#1a1408', letterSpacing: 3,
                            userSelect: 'none', lineHeight: 1.6 }}>
                            ████ ████████ ████ ██████████ ████ ██████ ██████████ ████ ██████ ████████████
                          </div>
                          <div style={{ fontFamily: 'Space Mono,monospace', fontSize: 8,
                            color: lightMode ? '#8a6a20' : T.amberDim, letterSpacing: 2, flexShrink: 0,
                            border: `1px solid ${lightMode ? '#a09060' : T.amberFaint}`, padding: '4px 8px', whiteSpace: 'nowrap' }}>
                            CLICK TO DECLASSIFY
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Mid-article hook after section 2 */}
              {si === 1 && (file.related || []).length > 0 && (() => {
                const rel = FILES.find(f => f.id === file.related[0]);
                return rel ? (
                  <div onClick={() => onFileClick(rel)} style={{ padding: '16px 20px', background: cardBg,
                    border: `1px solid ${amberCol}55`, cursor: 'pointer', marginBottom: 40,
                    display: 'flex', gap: 16, alignItems: 'center', borderLeft: `3px solid ${amberCol}` }}>
                    <div style={{ flexShrink: 0 }}>
                      <div style={{ fontFamily: 'Space Mono,monospace', fontSize: 8, color: amberCol, letterSpacing: 3, marginBottom: 4 }}>RELATED FILE</div>
                      <div style={{ fontFamily: 'Space Mono,monospace', fontSize: 9, color: mutedCol }}>{rel.code}</div>
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontFamily: '"Bebas Neue",sans-serif', fontSize: 18, color: amberCol, letterSpacing: 2 }}>{rel.title}</div>
                      <div style={{ fontFamily: 'Space Mono,monospace', fontSize: 9, color: mutedCol, marginTop: 2 }}>{rel.tag}</div>
                    </div>
                    <div style={{ color: amberCol, fontSize: 20 }}>→</div>
                  </div>
                ) : null;
              })()}
            </div>
          ))}

          {/* CONCLUSION */}
          {file.conclusion && (
            <div style={{ margin: '16px 0 48px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 32 }}>
                <div style={{ height: 1, flex: 1, background: `linear-gradient(90deg,${T.crimson},transparent)` }} />
                <span style={{ fontFamily: 'Space Mono,monospace', fontSize: 9, letterSpacing: 4, color: T.crimson }}>ANALYST CONCLUSION</span>
                <div style={{ height: 1, flex: 1, background: `linear-gradient(270deg,${T.crimson},transparent)` }} />
              </div>
              <div style={{ background: lightMode ? '#ede0c0' : '#0c0805',
                border: `1px solid ${lightMode ? '#b89850' : T.amberDim}`,
                borderLeft: `4px solid ${T.crimson}`, padding: '32px 28px', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: '50%', left: '50%',
                  transform: 'translate(-50%,-50%) rotate(-12deg)',
                  fontFamily: '"Bebas Neue",sans-serif', fontSize: 120,
                  color: lightMode ? 'rgba(180,140,60,0.04)' : 'rgba(212,147,10,0.03)',
                  pointerEvents: 'none', whiteSpace: 'nowrap', letterSpacing: 8 }}>
                  EYES ONLY
                </div>
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <div style={{ fontFamily: 'Space Mono,monospace', fontSize: 9, color: T.crimson,
                    letterSpacing: 3, marginBottom: 20 }}>▓ FILE {file.code} // ARCHIVIST ASSESSMENT</div>
                  {file.conclusion.split('\n\n').map((p, pi, arr) => (
                    <p key={pi} style={{ fontFamily: '"IM Fell English",serif',
                      fontSize: pi === 0 ? 18 : 16, lineHeight: 1.9, color: textCol,
                      marginBottom: pi < arr.length - 1 ? 20 : 0,
                      fontStyle: pi === arr.length - 1 ? 'italic' : 'normal' }}>{p}</p>
                  ))}
                  {file.openQuestion && (
                    <div style={{ marginTop: 28, paddingTop: 20, borderTop: `1px solid ${lightMode ? T.LT_border : T.wire}` }}>
                      <div style={{ fontFamily: 'Space Mono,monospace', fontSize: 8,
                        color: mutedCol, letterSpacing: 3, marginBottom: 10 }}>THE QUESTION THIS FILE CANNOT ANSWER</div>
                      <div style={{ fontFamily: '"Bebas Neue",sans-serif', fontSize: 'clamp(16px,2.5vw,22px)',
                        color: T.crimson, letterSpacing: 2, lineHeight: 1.3 }}>
                        {file.openQuestion}
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 16 }}>
                <div style={{ height: 1, flex: 1, background: borderCol }} />
                <span style={{ fontFamily: 'Space Mono,monospace', fontSize: 8, color: mutedCol, letterSpacing: 2 }}>END OF FILE {file.code}</span>
                <div style={{ height: 1, flex: 1, background: borderCol }} />
              </div>
            </div>
          )}

          {/* ARCHIVE EMBED */}
          {file.embedUrl && (
            <div style={{ marginBottom: 36 }}>
              <button onClick={() => setEmbedOpen(p => !p)} style={{ background: lightMode ? T.LT_card : T.inkB,
                border: `1px solid ${borderCol}`, color: amberCol, fontFamily: 'Space Mono,monospace', fontSize: 9,
                letterSpacing: 2, padding: '10px 16px', cursor: 'pointer', width: '100%', textAlign: 'left',
                display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ color: T.crimson }}>▓</span>
                <span>{file.embedLabel || 'PRIMARY SOURCE DOCUMENTS'}</span>
                <span style={{ marginLeft: 'auto', opacity: 0.6 }}>{embedOpen ? '▲ COLLAPSE' : '▼ EXPAND'}</span>
              </button>
              {embedOpen && (
                <iframe src={file.embedUrl} width="100%" height="520" frameBorder="0"
                  allowFullScreen title="Primary Source"
                  style={{ display: 'block', border: `1px solid ${borderCol}`, borderTop: 'none' }} />
              )}
            </div>
          )}

          {/* SOURCES */}
          {(file.sources || []).length > 0 && (
            <div style={{ marginBottom: 36, padding: '20px 24px', background: cardBg, border: `1px solid ${borderCol}` }}>
              <div style={{ fontFamily: 'Space Mono,monospace', fontSize: 9, letterSpacing: 4,
                color: amberCol, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 10 }}>
                <span>CITED SOURCES</span>
                <div style={{ height: 1, flex: 1, background: borderCol }} />
                <span style={{ color: mutedCol }}>{file.sources.length} TOTAL</span>
              </div>
              {file.sources.map((src, i) => (
                <div key={i} style={{ display: 'flex', gap: 12, marginBottom: 8, paddingBottom: 8,
                  borderBottom: i < file.sources.length - 1 ? `1px solid ${borderCol}` : 'none' }}>
                  <span style={{ fontFamily: 'Space Mono,monospace', fontSize: 9, color: amberCol, flexShrink: 0, minWidth: 24 }}>
                    {String(i + 1).padStart(2, '0')}.
                  </span>
                  <span style={{ fontFamily: 'Space Mono,monospace', fontSize: 9, color: mutedCol, lineHeight: 1.6 }}>{src}</span>
                </div>
              ))}
            </div>
          )}

          {/* EVIDENCE VAULT */}
          {(file.evidence || []).length > 0 && (
            <div style={{ marginBottom: 36 }}>
              <div style={{ fontFamily: 'Space Mono,monospace', fontSize: 9, letterSpacing: 4, color: amberCol, marginBottom: 16 }}>
                EVIDENCE VAULT
              </div>
              {file.evidence.map((ev, i) => (
                <div key={i} style={{ marginBottom: 10, padding: '16px 20px', background: cardBg,
                  border: `1px solid ${borderCol}`, borderLeft: `3px solid ${amberCol}44` }}>
                  <div style={{ fontFamily: 'Space Mono,monospace', fontSize: 9, color: amberCol, letterSpacing: 1, marginBottom: 6 }}>{ev.label}</div>
                  <div style={{ fontFamily: '"IM Fell English",serif', fontSize: 13, color: mutedCol, lineHeight: 1.6 }}>{ev.detail}</div>
                </div>
              ))}
            </div>
          )}

          {/* CREDIBILITY RATING */}
          <div style={{ marginBottom: 36, padding: '20px 24px', background: cardBg, border: `1px solid ${borderCol}` }}>
            <div style={{ fontFamily: 'Space Mono,monospace', fontSize: 9, letterSpacing: 4, color: amberCol, marginBottom: 16 }}>
              YOUR CREDIBILITY ASSESSMENT
            </div>
            <div style={{ fontFamily: '"IM Fell English",serif', fontSize: 13, color: mutedCol, marginBottom: 14, fontStyle: 'italic' }}>
              Rate the credibility of this investigation based on available evidence.
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {RATINGS.map(r => (
                <button key={r.v} onClick={() => { setRating(r.v); toast(`Assessment logged: ${r.label}`, 'info'); }}
                  style={{ fontFamily: 'Space Mono,monospace', fontSize: 10, letterSpacing: 1,
                    padding: '9px 18px', cursor: 'pointer', transition: 'all 0.2s',
                    background: rating === r.v ? r.col : 'transparent',
                    color: rating === r.v ? '#fff' : r.col,
                    border: `1px solid ${r.col}` }}>{r.label}</button>
              ))}
            </div>
            {rating && (
              <div style={{ fontFamily: 'Space Mono,monospace', fontSize: 9, color: mutedCol, marginTop: 10, letterSpacing: 1 }}>
                ASSESSMENT LOGGED — FILE {file.code} — {RATINGS.find(r => r.v === rating)?.label}
              </div>
            )}
          </div>

          {/* COMMENTS */}
          <CommentThread fileId={file.id} user={user} />

          {/* RELATED FILES */}
          {(file.related || []).length > 0 && (
            <div style={{ marginTop: 40, paddingTop: 32, borderTop: `1px solid ${borderCol}` }}>
              <div style={{ fontFamily: 'Space Mono,monospace', fontSize: 9, letterSpacing: 4, color: amberCol, marginBottom: 20 }}>
                CONTINUE THE INVESTIGATION
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))', gap: 12 }}>
                {file.related.map(id => {
                  const rel = FILES.find(f => f.id === id);
                  return rel ? <FileCard key={id} file={rel} onClick={onFileClick} lightMode={lightMode} /> : null;
                })}
              </div>
            </div>
          )}

        </div>{/* end main column */}
      </div>{/* end two-col */}
      <style>{`@media(min-width:900px){#fp-sidebar{display:block!important}}`}</style>
    </div>
  );
}

// ── SUBMIT PAGE ───────────────────────────────────────────────────────────────
const SUBMIT_TAGS = Object.keys(TAG_COLS);
const STATUS_COLS = { pending:'#7a5206', reviewing:'#c47a1a', approved: '#2ecc5a', rejected:'#5a0008' };

function SubmitPage({ user, lightMode, onFileClick }) {
  const [submissions, setSubmissions] = useStore('az_submissions', []);
  const [tab, setTab]         = useState('submit'); // submit | gallery | admin
  const [filter, setFilter]   = useState('ALL');

  // Form state
  const [title,    setTitle]    = useState('');
  const [tag,      setTag]      = useState(SUBMIT_TAGS[0]);
  const [summary,  setSummary]  = useState('');
  const [evidence, setEvidence] = useState('');
  const [sources,  setSources]  = useState('');
  const [handle,   setHandle]   = useState('');
  const [sent,     setSent]     = useState(false);

  const bg        = lightMode ? T.LT_bg     : T.ink;
  const textCol   = lightMode ? T.LT_text   : T.paper;
  const mutedCol  = lightMode ? T.LT_muted  : T.muted;
  const cardBg    = lightMode ? T.LT_card   : T.inkC;
  const borderCol = lightMode ? T.LT_border : T.amberFaint;
  const amberCol  = lightMode ? T.LT_amber  : T.amber;
  const deepBg    = lightMode ? T.LT_card   : T.inkB;

  const inp = {
    width: '100%', background: lightMode ? T.LT_card : T.inkB,
    border: `1px solid ${borderCol}`, color: textCol,
    fontFamily: '"IM Fell English",serif', fontSize: 14,
    padding: '10px 14px', outline: 'none', boxSizing: 'border-box',
    marginBottom: 16, resize: 'vertical',
  };
  const monoInp = { ...inp, fontFamily: 'Space Mono,monospace', fontSize: 11 };

  const submit = () => {
    if (!title.trim() || !summary.trim() || summary.trim().split(/\s+/).length < 50) return;
    const s = {
      id:        Date.now(),
      ts:        Date.now(),
      title:     title.trim().toUpperCase(),
      tag,
      summary:   summary.trim(),
      evidence:  evidence.trim(),
      sources:   sources.trim(),
      handle:    handle.trim() || 'ANONYMOUS',
      status:    'pending',
      votes:     0,
      voters:    [],
      adminNote: '',
    };
    setSubmissions([s, ...(submissions || [])]);
    setSent(true);
    toast('Submission received — under review', 'success');
  };

  const vote = id => {
    if (!user) return;
    setSubmissions((submissions || []).map(s => {
      if (s.id !== id || s.voters.includes(user.username)) return s;
      return { ...s, votes: s.votes + 1, voters: [...s.voters, user.username] };
    }));
  };

  const setStatus = (id, status) => {
    setSubmissions((submissions || []).map(s => s.id === id ? { ...s, status } : s));
    toast(`Status updated: ${status.toUpperCase()}`, 'info');
  };

  const wordCount = str => str.trim().split(/\s+/).filter(Boolean).length;
  const wc        = wordCount(summary);
  const canSubmit = title.trim() && wc >= 50;

  const visibleSubs = (submissions || []).filter(s =>
    filter === 'ALL' ? s.status !== 'rejected' : s.tag === filter
  ).sort((a, b) => b.votes - a.votes || b.ts - a.ts);

  const isAdmin = user?.username === 'archivist';

  const tabStyle = active => ({
    fontFamily:    'Space Mono,monospace', fontSize: 9, letterSpacing: 2,
    padding:       '12px 20px', cursor: 'pointer', background: 'none', border: 'none',
    color:          active ? amberCol : mutedCol,
    borderBottom:  `2px solid ${active ? amberCol : 'transparent'}`,
    transition:    'all 0.2s',
  });

  return (
    <div style={{ minHeight: '100vh', background: bg, color: textCol, width: '100%' }}>

      {/* HERO */}
      <div style={{ background: lightMode ? T.LT_card : '#030201',
        borderBottom: `1px solid ${borderCol}`, position: 'relative', overflow: 'hidden' }}>
        {!lightMode && (
          <div style={{ position: 'absolute', inset: 0,
            backgroundImage: 'repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,0.15) 2px,rgba(0,0,0,0.15) 4px)',
            pointerEvents: 'none' }} />
        )}
        <div style={{ maxWidth: 960, margin: '0 auto', padding: '48px 32px 32px', position: 'relative', zIndex: 1 }}>
          <div style={{ fontFamily: 'Space Mono,monospace', fontSize: 9, color: T.crimson, letterSpacing: 3, marginBottom: 12 }}>
            OPEN INTELLIGENCE CHANNEL
          </div>
          <h1 style={{ fontFamily: '"Bebas Neue",sans-serif', fontSize: 'clamp(48px,8vw,96px)',
            color: amberCol, letterSpacing: 5, lineHeight: 0.9, margin: '0 0 16px',
            textShadow: lightMode ? 'none' : '0 0 60px rgba(212,147,10,0.2)' }}>
            SUBMIT AN
            <br />
            <span style={{ color: T.crimson }}>INVESTIGATION</span>
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
            <div style={{ height: 1, width: 40, background: amberCol }} />
            <span style={{ fontFamily: 'Space Mono,monospace', fontSize: 8, color: mutedCol, letterSpacing: 3 }}>
              COMMUNITY INTELLIGENCE NETWORK
            </span>
            <div style={{ height: 1, flex: 1, background: borderCol }} />
          </div>
          <p style={{ fontFamily: '"IM Fell English",serif', fontSize: 16, color: lightMode ? T.LT_muted : T.paperDim,
            fontStyle: 'italic', lineHeight: 1.7, maxWidth: 600, margin: 0 }}>
            You have information we don't. Submit your investigation, your story, your evidence.
            The best submissions get built into full Archive Zero files — fully sourced and published to the archive.
          </p>

          {/* Stats bar */}
          <div style={{ display: 'flex', gap: 32, marginTop: 28, flexWrap: 'wrap' }}>
            {[
              { n: (submissions || []).length,                                          l: 'SUBMITTED' },
              { n: (submissions || []).filter(s => s.status === 'reviewing').length,   l: 'UNDER REVIEW' },
              { n: (submissions || []).filter(s => s.status === 'approved').length,    l: 'APPROVED' },
              { n: (submissions || []).filter(s => s.status === 'approved').length > 0 ? 'YES' : 'OPEN', l: 'PUBLISHING' },
            ].map(s => (
              <div key={s.l}>
                <div style={{ fontFamily: '"Bebas Neue",sans-serif', fontSize: 28, color: amberCol, letterSpacing: 2, lineHeight: 1 }}>{s.n}</div>
                <div style={{ fontFamily: 'Space Mono,monospace', fontSize: 8, color: mutedCol, letterSpacing: 2, marginTop: 2 }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Tab bar */}
        <div style={{ borderTop: `1px solid ${borderCol}`, display: 'flex', maxWidth: 960, margin: '0 auto', padding: '0 32px' }}>
          <button style={tabStyle(tab === 'submit')}    onClick={() => setTab('submit')}>SUBMIT INVESTIGATION</button>
          <button style={tabStyle(tab === 'gallery')}   onClick={() => setTab('gallery')}>COMMUNITY SUBMISSIONS ({(submissions||[]).filter(s=>s.status!=='rejected').length})</button>
          {isAdmin && <button style={tabStyle(tab === 'admin')} onClick={() => setTab('admin')}>ADMIN REVIEW</button>}
        </div>
      </div>

      {/* CONTENT */}
      <div style={{ maxWidth: 960, margin: '0 auto', padding: '40px 32px 80px' }}>

        {/* ── SUBMIT TAB ── */}
        {tab === 'submit' && (
          <div>
            {sent ? (
              <div style={{ padding: '48px 32px', background: cardBg, border: `1px solid ${amberCol}`,
                borderLeft: `4px solid ${amberCol}`, textAlign: 'center' }}>
                <div style={{ fontFamily: '"Bebas Neue",sans-serif', fontSize: 48, color: amberCol, letterSpacing: 4, marginBottom: 8 }}>
                  TRANSMISSION RECEIVED
                </div>
                <div style={{ fontFamily: '"IM Fell English",serif', fontSize: 16, color: mutedCol, fontStyle: 'italic', marginBottom: 24, lineHeight: 1.7 }}>
                  Your investigation has been logged. If it meets our standard for publication,
                  we'll build it into a full Archive Zero file — sourced, formatted, and published.
                  You'll be credited as the source.
                </div>
                <button onClick={() => { setSent(false); setTitle(''); setSummary(''); setEvidence(''); setSources(''); setHandle(''); setTab('gallery'); }}
                  style={{ fontFamily: 'Space Mono,monospace', fontSize: 10, letterSpacing: 2,
                    background: amberCol, color: T.ink, border: 'none', padding: '12px 24px', cursor: 'pointer' }}>
                  VIEW SUBMISSIONS →
                </button>
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 32 }}>

                {/* Form */}
                <div>
                  <div style={{ fontFamily: 'Space Mono,monospace', fontSize: 9, color: amberCol, letterSpacing: 3, marginBottom: 24 }}>
                    INVESTIGATION BRIEF
                  </div>

                  {/* Title */}
                  <div style={{ marginBottom: 4 }}>
                    <label style={{ fontFamily: 'Space Mono,monospace', fontSize: 9, color: mutedCol, letterSpacing: 2, display: 'block', marginBottom: 6 }}>
                      FILE TITLE <span style={{ color: T.crimson }}>*</span>
                    </label>
                    <input value={title} onChange={e => setTitle(e.target.value)}
                      placeholder="E.G. THE FRANKLIN SCANDAL — THE COVER-UP THAT WASN'T"
                      style={{ ...monoInp, textTransform: 'uppercase' }} />
                  </div>

                  {/* Category */}
                  <div style={{ marginBottom: 16 }}>
                    <label style={{ fontFamily: 'Space Mono,monospace', fontSize: 9, color: mutedCol, letterSpacing: 2, display: 'block', marginBottom: 6 }}>
                      CATEGORY <span style={{ color: T.crimson }}>*</span>
                    </label>
                    <select value={tag} onChange={e => setTag(e.target.value)}
                      style={{ ...monoInp, resize: 'none', marginBottom: 0 }}>
                      {SUBMIT_TAGS.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>

                  {/* Summary */}
                  <div style={{ marginBottom: 4 }}>
                    <label style={{ fontFamily: 'Space Mono,monospace', fontSize: 9, color: mutedCol, letterSpacing: 2, display: 'block', marginBottom: 6 }}>
                      YOUR INVESTIGATION <span style={{ color: T.crimson }}>*</span>
                    </label>
                    <div style={{ fontFamily: '"IM Fell English",serif', fontSize: 12, color: mutedCol, fontStyle: 'italic', marginBottom: 8 }}>
                      Tell us everything. What happened, who was involved, what the evidence shows, why it matters.
                      Write it like you're briefing a journalist. Minimum 50 words.
                    </div>
                    <textarea value={summary} onChange={e => setSummary(e.target.value)} rows={10}
                      placeholder="Start with the core claim. Then walk us through the evidence. Who are the key actors? What documents or testimony exists? What has been suppressed or ignored? What questions remain unanswered?&#10;&#10;The more detail you provide, the more seriously we can investigate it."
                      style={{ ...inp, marginBottom: 4 }} />
                    <div style={{ fontFamily: 'Space Mono,monospace', fontSize: 9, marginBottom: 16,
                      color: wc >= 50 ? T.green : wc > 20 ? amberCol : T.crimson }}>
                      {wc} WORDS {wc >= 50 ? '✓ MINIMUM MET' : `— ${50 - wc} MORE REQUIRED`}
                    </div>
                  </div>

                  {/* Evidence */}
                  <div style={{ marginBottom: 4 }}>
                    <label style={{ fontFamily: 'Space Mono,monospace', fontSize: 9, color: mutedCol, letterSpacing: 2, display: 'block', marginBottom: 6 }}>
                      KEY EVIDENCE
                    </label>
                    <div style={{ fontFamily: '"IM Fell English",serif', fontSize: 12, color: mutedCol, fontStyle: 'italic', marginBottom: 8 }}>
                      List specific documents, testimonies, articles, or data points that support your investigation.
                    </div>
                    <textarea value={evidence} onChange={e => setEvidence(e.target.value)} rows={4}
                      placeholder="e.g. — FBI memo dated March 1989&#10;— Senate testimony from [name], 1990&#10;— FOIA documents released 2023&#10;— Whistleblower affidavit filed [date]"
                      style={inp} />
                  </div>

                  {/* Sources */}
                  <div style={{ marginBottom: 4 }}>
                    <label style={{ fontFamily: 'Space Mono,monospace', fontSize: 9, color: mutedCol, letterSpacing: 2, display: 'block', marginBottom: 6 }}>
                      SOURCE LINKS OR REFERENCES
                    </label>
                    <textarea value={sources} onChange={e => setSources(e.target.value)} rows={3}
                      placeholder="URLs, book titles, archive links, court case numbers, document IDs..."
                      style={inp} />
                  </div>

                  {/* Handle */}
                  <div style={{ marginBottom: 4 }}>
                    <label style={{ fontFamily: 'Space Mono,monospace', fontSize: 9, color: mutedCol, letterSpacing: 2, display: 'block', marginBottom: 6 }}>
                      YOUR HANDLE (OPTIONAL — DISPLAYED IF PUBLISHED)
                    </label>
                    <input value={handle} onChange={e => setHandle(e.target.value)}
                      placeholder="ANONYMOUS"
                      style={{ ...monoInp, marginBottom: 0 }} />
                  </div>

                  {/* Submit */}
                  <div style={{ marginTop: 24, display: 'flex', gap: 12, alignItems: 'center' }}>
                    <button onClick={submit} disabled={!canSubmit}
                      style={{ fontFamily: 'Space Mono,monospace', fontSize: 11, letterSpacing: 2,
                        background: canSubmit ? amberCol : T.wire,
                        color: canSubmit ? T.ink : mutedCol,
                        border: 'none', padding: '14px 32px', cursor: canSubmit ? 'pointer' : 'not-allowed',
                        transition: 'all 0.2s', fontWeight: 700 }}>
                      TRANSMIT INVESTIGATION →
                    </button>
                    {!canSubmit && (
                      <span style={{ fontFamily: 'Space Mono,monospace', fontSize: 9, color: mutedCol }}>
                        {!title.trim() ? 'ADD A TITLE' : `${50 - wc} MORE WORDS NEEDED`}
                      </span>
                    )}
                  </div>
                </div>

                {/* Sidebar guidelines */}
                <div>
                  <div style={{ padding: '20px', background: cardBg, border: `1px solid ${borderCol}`,
                    borderLeft: `3px solid ${amberCol}`, marginBottom: 16 }}>
                    <div style={{ fontFamily: 'Space Mono,monospace', fontSize: 9, color: amberCol, letterSpacing: 3, marginBottom: 12 }}>
                      WHAT WE PUBLISH
                    </div>
                    {[
                      'Investigations backed by verifiable documents or testimony',
                      'Stories where institutions failed to investigate something they should have',
                      'Patterns that connect multiple events or actors',
                      'First-hand accounts with corroborating evidence',
                      'Suppressed or overlooked information from public record',
                    ].map((item, i) => (
                      <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 10 }}>
                        <span style={{ color: T.green, fontFamily: 'Space Mono,monospace', fontSize: 9, flexShrink: 0, marginTop: 2 }}>✓</span>
                        <span style={{ fontFamily: '"IM Fell English",serif', fontSize: 13, color: textCol, lineHeight: 1.5 }}>{item}</span>
                      </div>
                    ))}
                  </div>

                  <div style={{ padding: '20px', background: cardBg, border: `1px solid ${borderCol}`,
                    borderLeft: `3px solid ${T.crimson}`, marginBottom: 16 }}>
                    <div style={{ fontFamily: 'Space Mono,monospace', fontSize: 9, color: T.crimson, letterSpacing: 3, marginBottom: 12 }}>
                      WHAT WE DON'T PUBLISH
                    </div>
                    {[
                      'Claims without any supporting evidence',
                      'Personal disputes or targeted accusations',
                      'Content designed to harass specific private individuals',
                      'Pure speculation with no documentary basis',
                    ].map((item, i) => (
                      <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 10 }}>
                        <span style={{ color: T.crimson, fontFamily: 'Space Mono,monospace', fontSize: 9, flexShrink: 0, marginTop: 2 }}>✗</span>
                        <span style={{ fontFamily: '"IM Fell English",serif', fontSize: 13, color: textCol, lineHeight: 1.5 }}>{item}</span>
                      </div>
                    ))}
                  </div>

                  <div style={{ padding: '16px 20px', background: cardBg, border: `1px solid ${borderCol}` }}>
                    <div style={{ fontFamily: 'Space Mono,monospace', fontSize: 9, color: mutedCol, letterSpacing: 2, marginBottom: 8 }}>
                      IF PUBLISHED
                    </div>
                    <div style={{ fontFamily: '"IM Fell English",serif', fontSize: 13, color: textCol, lineHeight: 1.6 }}>
                      Your submission becomes a full Archive Zero investigation file. Fully sourced, structured,
                      and published with your handle credited as the originating intelligence.
                      You'll be listed as the source contributor permanently.
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── GALLERY TAB ── */}
        {tab === 'gallery' && (
          <div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 24, alignItems: 'center' }}>
              <span style={{ fontFamily: 'Space Mono,monospace', fontSize: 9, color: mutedCol, letterSpacing: 2, marginRight: 4 }}>FILTER:</span>
              {['ALL', ...SUBMIT_TAGS.filter(t => (submissions||[]).some(s => s.tag === t))].map(t => (
                <button key={t} onClick={() => setFilter(t)}
                  style={{ fontFamily: 'Space Mono,monospace', fontSize: 9, letterSpacing: 1, padding: '4px 12px',
                    cursor: 'pointer', background: filter === t ? (TAG_COLS[t] || amberCol) : 'transparent',
                    color: filter === t ? '#fff' : (TAG_COLS[t] || mutedCol),
                    border: `1px solid ${filter === t ? (TAG_COLS[t] || amberCol) : borderCol}`,
                    transition: 'all 0.15s' }}>{t}</button>
              ))}
            </div>

            {visibleSubs.length === 0 ? (
              <div style={{ padding: '48px', textAlign: 'center', border: `1px solid ${borderCol}` }}>
                <div style={{ fontFamily: '"Bebas Neue",sans-serif', fontSize: 28, color: mutedCol, letterSpacing: 3, marginBottom: 8 }}>
                  NO SUBMISSIONS YET
                </div>
                <div style={{ fontFamily: '"IM Fell English",serif', fontSize: 14, color: mutedCol, fontStyle: 'italic', marginBottom: 20 }}>
                  Be the first to submit an investigation.
                </div>
                <button onClick={() => setTab('submit')}
                  style={{ fontFamily: 'Space Mono,monospace', fontSize: 10, letterSpacing: 2,
                    background: amberCol, color: T.ink, border: 'none', padding: '10px 24px', cursor: 'pointer' }}>
                  SUBMIT INVESTIGATION →
                </button>
              </div>
            ) : (
              <div style={{ display: 'grid', gap: 16 }}>
                {visibleSubs.map(s => (
                  <div key={s.id} style={{ background: cardBg, border: `1px solid ${borderCol}`,
                    borderLeft: `3px solid ${TAG_COLS[s.tag] || amberCol}`, padding: '20px 24px' }}>
                    <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', flexWrap: 'wrap' }}>

                      {/* Vote */}
                      <button onClick={() => vote(s.id)}
                        style={{ background: T.amberFaint, border: `1px solid ${T.amberDim}`,
                          color: amberCol, fontFamily: 'Space Mono,monospace', fontSize: 10,
                          padding: '8px 12px', cursor: 'pointer', flexShrink: 0, textAlign: 'center', minWidth: 52 }}>
                        ▲<br />{s.votes}
                      </button>

                      <div style={{ flex: 1, minWidth: 200 }}>
                        {/* Tags row */}
                        <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8, flexWrap: 'wrap' }}>
                          <span style={{ fontFamily: 'Space Mono,monospace', fontSize: 8, letterSpacing: 1,
                            color: TAG_COLS[s.tag] || amberCol, background: `${TAG_COLS[s.tag] || amberCol}18`,
                            padding: '2px 7px' }}>{s.tag}</span>
                          <span style={{ fontFamily: 'Space Mono,monospace', fontSize: 8, letterSpacing: 1,
                            color: STATUS_COLS[s.status] || mutedCol,
                            background: `${STATUS_COLS[s.status] || mutedCol}18`, padding: '2px 7px' }}>
                            {s.status.toUpperCase()}
                          </span>
                          <span style={{ fontFamily: 'Space Mono,monospace', fontSize: 8, color: mutedCol, marginLeft: 'auto' }}>
                            {ago(s.ts)} · {s.handle}
                          </span>
                        </div>

                        {/* Title */}
                        <div style={{ fontFamily: '"Bebas Neue",sans-serif', fontSize: 22,
                          color: amberCol, letterSpacing: 2, marginBottom: 8 }}>{s.title}</div>

                        {/* Summary preview */}
                        <div style={{ fontFamily: '"IM Fell English",serif', fontSize: 14,
                          color: textCol, lineHeight: 1.7, marginBottom: s.evidence ? 12 : 0 }}>
                          {s.summary.length > 400 ? s.summary.slice(0, 400) + '…' : s.summary}
                        </div>

                        {/* Evidence preview */}
                        {s.evidence && (
                          <div style={{ marginTop: 12, padding: '10px 14px', background: lightMode ? T.LT_bg : T.inkB,
                            border: `1px solid ${borderCol}` }}>
                            <div style={{ fontFamily: 'Space Mono,monospace', fontSize: 8, color: amberCol, letterSpacing: 2, marginBottom: 6 }}>
                              KEY EVIDENCE
                            </div>
                            <div style={{ fontFamily: 'Space Mono,monospace', fontSize: 10, color: mutedCol, lineHeight: 1.6 }}>
                              {s.evidence.length > 200 ? s.evidence.slice(0, 200) + '…' : s.evidence}
                            </div>
                          </div>
                        )}

                        {/* Admin note if approved */}
                        {s.status === 'approved' && (
                          <div style={{ marginTop: 12, padding: '10px 14px', background: `${T.green}11`,
                            border: `1px solid ${T.green}44` }}>
                            <div style={{ fontFamily: 'Space Mono,monospace', fontSize: 8, color: T.green, letterSpacing: 2, marginBottom: 4 }}>
                              ✓ APPROVED FOR PUBLICATION
                            </div>
                            <div style={{ fontFamily: '"IM Fell English",serif', fontSize: 13, color: textCol }}>
                              This investigation has been selected for development into a full Archive Zero file.
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── ADMIN TAB ── */}
        {tab === 'admin' && isAdmin && (
          <div>
            <div style={{ fontFamily: 'Space Mono,monospace', fontSize: 9, color: amberCol, letterSpacing: 3, marginBottom: 20 }}>
              SUBMISSION REVIEW — {(submissions||[]).length} TOTAL
            </div>
            {(submissions || []).length === 0 ? (
              <div style={{ fontFamily: 'Space Mono,monospace', fontSize: 11, color: mutedCol, padding: 32, textAlign: 'center', border: `1px solid ${borderCol}` }}>
                NO SUBMISSIONS YET
              </div>
            ) : [...(submissions||[])].sort((a,b) => b.ts - a.ts).map(s => (
              <div key={s.id} style={{ marginBottom: 16, padding: '20px 24px', background: cardBg,
                border: `1px solid ${borderCol}`, borderLeft: `4px solid ${STATUS_COLS[s.status] || mutedCol}` }}>
                <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', flexWrap: 'wrap' }}>
                  <div style={{ flex: 1, minWidth: 280 }}>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8, flexWrap: 'wrap' }}>
                      <span style={{ fontFamily: 'Space Mono,monospace', fontSize: 8, color: TAG_COLS[s.tag]||amberCol, background: `${TAG_COLS[s.tag]||amberCol}18`, padding: '2px 7px' }}>{s.tag}</span>
                      <span style={{ fontFamily: 'Space Mono,monospace', fontSize: 8, color: STATUS_COLS[s.status]||mutedCol, padding: '2px 7px', border: `1px solid ${STATUS_COLS[s.status]||mutedCol}` }}>{s.status.toUpperCase()}</span>
                      <span style={{ fontFamily: 'Space Mono,monospace', fontSize: 8, color: mutedCol }}>{ago(s.ts)} · {s.handle} · ▲{s.votes}</span>
                    </div>
                    <div style={{ fontFamily: '"Bebas Neue",sans-serif', fontSize: 20, color: amberCol, letterSpacing: 2, marginBottom: 8 }}>{s.title}</div>
                    <div style={{ fontFamily: '"IM Fell English",serif', fontSize: 13, color: textCol, lineHeight: 1.7, marginBottom: 8 }}>{s.summary}</div>
                    {s.evidence && <div style={{ fontFamily: 'Space Mono,monospace', fontSize: 10, color: mutedCol, padding: '8px 12px', background: lightMode ? T.LT_bg : T.inkB, border: `1px solid ${borderCol}`, marginBottom: 8, lineHeight: 1.6 }}><span style={{ color: amberCol }}>EVIDENCE: </span>{s.evidence}</div>}
                    {s.sources  && <div style={{ fontFamily: 'Space Mono,monospace', fontSize: 10, color: mutedCol, padding: '8px 12px', background: lightMode ? T.LT_bg : T.inkB, border: `1px solid ${borderCol}`, lineHeight: 1.6 }}><span style={{ color: amberCol }}>SOURCES: </span>{s.sources}</div>}
                  </div>
                  {/* Admin controls */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flexShrink: 0, minWidth: 140 }}>
                    {[
                      { s: 'reviewing', label: '🔍 REVIEWING',  col: '#c47a1a' },
                      { s: 'approved',  label: '✓ APPROVE',     col: T.green   },
                      { s: 'rejected',  label: '✗ REJECT',      col: T.crimson },
                      { s: 'pending',   label: '↺ RESET',       col: mutedCol  },
                    ].map(btn => (
                      <button key={btn.s} onClick={() => setStatus(s.id, btn.s)}
                        style={{ fontFamily: 'Space Mono,monospace', fontSize: 9, letterSpacing: 1,
                          padding: '7px 12px', cursor: 'pointer', textAlign: 'left',
                          background: s.status === btn.s ? `${btn.col}22` : 'transparent',
                          color: btn.col, border: `1px solid ${s.status === btn.s ? btn.col : borderCol}`,
                          transition: 'all 0.15s' }}>{btn.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ── AUTH MODAL ────────────────────────────────────────────────────────────────
function AuthModal({ onClose, onAuth }) {
  const [mode, setMode] = useState('login');
  const [un, setUn] = useState('');
  const [pw, setPw] = useState('');
  const [users] = useStore('az_users', {});
  const [, saveUsers] = useStore('az_users', {});

  const submit = async () => {
    if (!un.trim() || !pw.trim()) return;
    if (mode === 'register') {
      const salt = genSalt();
      const hash = await hashPw(pw, salt);
      const token = genToken();
      const u = { username: un.trim(), salt, hash, token, filesRead:0, createdAt: Date.now() };
      const updated = { ...users, [un.trim()]: u };
      saveUsers(updated);
      onAuth(u);
      toast(`Welcome, ${u.username}`, 'success');
    } else {
      const u = users[un.trim()];
      if (!u) { toast('User not found', 'error'); return; }
      const hash = await hashPw(pw, u.salt);
      if (hash !== u.hash) { toast('Invalid password', 'error'); return; }
      onAuth(u);
      toast(`Welcome back, ${u.username}`, 'success');
    }
    onClose();
  };

  const inp = { width:'100%', background: T.wire, border:`1px solid ${T.amberFaint}`, color: T.paper,
    fontFamily:'Space Mono,monospace', fontSize:12, padding:'10px 12px', outline:'none', boxSizing:'border-box', marginBottom:10 };

  return (
    <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.85)', zIndex:8000, display:'flex', alignItems:'center', justifyContent:'center', padding:16 }}>
      <div style={{ background: T.inkC, border:`1px solid ${T.amber}`, maxWidth:400, width:'100%', padding:32, position:'relative' }}>
        <button onClick={onClose} style={{ position:'absolute', top:12, right:16, background:'none', border:'none', color: T.paperDim, cursor:'pointer', fontSize:20 }}>×</button>
        <div style={{ fontFamily:'"Bebas Neue",sans-serif', fontSize:28, color: T.amber, letterSpacing:3, marginBottom:20 }}>
          {mode==='login' ? 'ANALYST ACCESS' : 'REQUEST CLEARANCE'}
        </div>
        <input value={un} onChange={e => setUn(e.target.value)} placeholder="HANDLE" style={inp} />
        <input type="password" value={pw} onChange={e => setPw(e.target.value)} onKeyDown={e => e.key==='Enter' && submit()} placeholder="PASSPHRASE" style={inp} />
        <button onClick={submit} style={{ width:'100%', background: T.amber, color: T.ink, border:'none',
          fontFamily:'Space Mono,monospace', fontSize:12, letterSpacing:2, padding:'12px 0', cursor:'pointer', fontWeight:700, marginBottom:12 }}>
          {mode==='login' ? 'AUTHENTICATE' : 'REGISTER'}
        </button>
        <div style={{ textAlign:'center' }}>
          <button onClick={() => setMode(mode==='login'?'register':'login')} style={{ background:'none', border:'none', color: T.muted, cursor:'pointer', fontFamily:'Space Mono,monospace', fontSize:10, letterSpacing:1 }}>
            {mode==='login' ? 'NO CLEARANCE? REQUEST ACCESS' : 'ALREADY REGISTERED? LOGIN'}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── MAIN APP ──────────────────────────────────────────────────────────────────
export default function App() {
  // Core state
  const [page, setPage] = useState('home');
  const [activeFile, setActiveFile] = useState(null);
  const [user, setUser] = useState(null);
  const [lightMode, setLightMode] = useState(false);

  // Modals
  const [showAuth, setShowAuth] = useState(false);
  const [showEmail, setShowEmail] = useState(false);

  // Search & filter
  const [search, setSearch] = useState('');
  const [activeTag, setActiveTag] = useState('ALL');

  // Persistent
  const [breaking] = useStore('az_breaking', '');
  const [emailList, setEmailList] = useStore('az_emails', []);
  const [userRecord, setUserRecord] = useStore('az_userRecord', null);

  // Show email modal after 30s if no email
  useEffect(() => {
    if (!emailList?.length) {
      const t = setTimeout(() => setShowEmail(true), 30000);
      return () => clearTimeout(t);
    }
  }, []);

  // Restore user session
  useEffect(() => {
    if (userRecord) setUser(userRecord);
  }, [userRecord]);

  const handleAuth = u => {
    setUser(u);
    setUserRecord(u);
  };

  const handleFileOpen = f => {
    setActiveFile(f);
    setPage('file');
    window.scrollTo(0,0);
    // Increment read + rank
    if (user) {
      const updated = { ...user, filesRead: (user.filesRead||0)+1 };
      const oldRank = getRank(user.filesRead||0);
      const newRank = getRank(updated.filesRead);
      if (newRank.label !== oldRank.label) toast(`RANK UP: ${newRank.label}`, 'rank');
      setUser(updated);
      setUserRecord(updated);
    }
  };

  const handleEmailCapture = email => {
    setEmailList([...(emailList||[]), { email, ts: Date.now() }]);
    toast('Access granted — check your inbox', 'success');
  };

  // Filter logic
  const tags = ['ALL', ...Object.keys(TAG_COLS).filter(t => FILES.some(f => f.tag === t))];
  const filtered = FILES.filter(f => {
    const q = search.toLowerCase();
    const matchSearch = !q || f.title.toLowerCase().includes(q) || f.subtitle?.toLowerCase().includes(q) || f.teaser?.toLowerCase().includes(q) || f.tag.toLowerCase().includes(q);
    const matchTag = activeTag === 'ALL' || f.tag === activeTag;
    return matchSearch && matchTag;
  });

  const bg = lightMode ? T.LT_bg : T.ink;
  const navBg = lightMode ? T.LT_card : T.inkB;
  const borderCol = lightMode ? T.LT_border : T.wire;
  const textCol = lightMode ? T.LT_text : T.paper;
  const amberCol = lightMode ? T.LT_amber : T.amber;
  const mutedCol = lightMode ? T.LT_muted : T.muted;
  const rank = user ? getRank(user.filesRead||0) : null;

  return (
    <div style={{ minHeight:'100vh', background: bg, color: textCol, width:'100%', maxWidth:'100vw', overflowX:'hidden' }}>
      <ToastContainer />
      <ReadingProgress active={page==='file'} />

      {breaking && page==='home' && <BreakingBanner text={breaking} />}
      {showEmail && <EmailModal onClose={() => setShowEmail(false)} onCapture={handleEmailCapture} />}
      {showAuth && <AuthModal onClose={() => setShowAuth(false)} onAuth={handleAuth} />}

      {/* ── NAV ── */}
      <nav style={{ background: navBg, borderBottom:`1px solid ${borderCol}`, padding:'0 24px', position:'sticky', top:0, zIndex:1000, display:'flex', alignItems:'stretch', gap:0 }}>
        <button onClick={() => { setPage('home'); setActiveFile(null); window.scrollTo(0,0); }}
          style={{ fontFamily:'"Bebas Neue",sans-serif', fontSize:22, color: amberCol, letterSpacing:4, background:'none', border:'none', cursor:'pointer', padding:'12px 0', marginRight:24 }}>
          ARCHIVE ZERO
        </button>
        <div style={{ flex:1, display:'flex', alignItems:'center', gap:0 }}>
          {['HOME','REQUESTS','SUBMIT'].map(p => (
            <button key={p} onClick={() => { setPage(p.toLowerCase()); window.scrollTo(0,0); }}
              style={{ fontFamily:'Space Mono,monospace', fontSize:9, letterSpacing:2, color: page===p.toLowerCase() ? amberCol : mutedCol,
                background:'none', border:'none', borderBottom: page===p.toLowerCase() ? `2px solid ${amberCol}` : '2px solid transparent',
                cursor:'pointer', padding:'16px 14px', transition:'color 0.2s' }}>{p}</button>
          ))}
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          {/* Doc mode toggle */}
          <button onClick={() => setLightMode(p=>!p)} title="Toggle Document Mode"
            style={{ background: T.amberFaint, border:`1px solid ${T.amberDim}`, color: amberCol, fontFamily:'Space Mono,monospace', fontSize:9, letterSpacing:1, padding:'5px 10px', cursor:'pointer' }}>
            {lightMode ? '◑ DARK' : '◐ DOC'}
          </button>
          {/* Rank badge */}
          {rank && <div style={{ fontFamily:'Space Mono,monospace', fontSize:9, color: rank.col, background:`${rank.col}18`, padding:'4px 8px', letterSpacing:1 }}>{rank.label}</div>}
          {user
            ? <div style={{ fontFamily:'Space Mono,monospace', fontSize:9, color: mutedCol }}>@{user.username}</div>
            : <button onClick={() => setShowAuth(true)} style={{ fontFamily:'Space Mono,monospace', fontSize:9, letterSpacing:2, color: amberCol, background:'none', border:`1px solid ${amberCol}44`, padding:'6px 12px', cursor:'pointer' }}>LOGIN</button>
          }
          <button onClick={() => setShowEmail(true)} style={{ fontFamily:'Space Mono,monospace', fontSize:9, letterSpacing:1, color: T.ink, background: amberCol, border:'none', padding:'6px 12px', cursor:'pointer' }}>BRIEFING</button>
        </div>
      </nav>

      {/* ── FILE PAGE ── */}
      {page==='file' && activeFile && (
        <FilePage file={activeFile} user={user} lightMode={lightMode}
          onBack={() => { setPage('home'); window.scrollTo(0,0); }}
          onFileClick={handleFileOpen} />
      )}

      {/* ── SUBMIT PAGE ── */}
      {page==='submit' && (
        <SubmitPage user={user} lightMode={lightMode} onFileClick={handleFileOpen} />
      )}

      {/* ── REQUESTS PAGE ── */}
      {page==='requests' && (
        <div style={{ maxWidth:800, margin:'0 auto', padding:'32px 24px' }}>
          <div style={{ fontFamily:'"Bebas Neue",sans-serif', fontSize:36, color: amberCol, letterSpacing:4, marginBottom:8 }}>INVESTIGATION REQUESTS</div>
          <div style={{ fontFamily:'"IM Fell English",serif', fontSize:15, color: mutedCol, marginBottom:24 }}>
            Vote for what Archive Zero investigates next. Top requests get published first.
          </div>
          <FileRequests user={user} />
        </div>
      )}

      {/* ── HOME PAGE ── */}
      {page==='home' && (
        <div style={{ width:'100%' }}>

          {/* ── FULL BLEED HERO ── */}
          <div style={{ position:'relative', width:'100%', overflow:'hidden',
            background: lightMode ? T.LT_bg : '#030201',
            borderBottom:`1px solid ${lightMode ? T.LT_border : T.amberFaint}` }}>

            {/* Scanline overlay */}
            {!lightMode && <div style={{ position:'absolute', inset:0, backgroundImage:'repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,0.18) 2px,rgba(0,0,0,0.18) 4px)', pointerEvents:'none', zIndex:1 }} />}

            {/* Radial amber glow behind title */}
            {!lightMode && <div style={{ position:'absolute', top:'50%', left:'50%', transform:'translate(-50%,-50%)',
              width:700, height:300, background:'radial-gradient(ellipse,rgba(212,147,10,0.07) 0%,transparent 70%)', pointerEvents:'none', zIndex:0 }} />}

            <div style={{ maxWidth:1200, margin:'0 auto', padding:'64px 32px 48px', position:'relative', zIndex:2 }}>

              {/* Top label row */}
              <div style={{ display:'flex', alignItems:'center', gap:16, marginBottom:20, flexWrap:'wrap' }}>
                <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                  <span style={{ display:'inline-block', width:6, height:6, borderRadius:'50%', background: T.crimson, boxShadow:`0 0 8px ${T.crimson}`, animation:'breathe 2s infinite' }} />
                  <span style={{ fontFamily:'Space Mono,monospace', fontSize:9, color: T.crimson, letterSpacing:3 }}>ACTIVE INVESTIGATIONS: {FILES.length}</span>
                </div>
                <div style={{ width:1, height:12, background: lightMode ? T.LT_border : T.wire }} />
                <span style={{ fontFamily:'Space Mono,monospace', fontSize:9, color: mutedCol, letterSpacing:2 }}>CLASSIFICATION: TOP SECRET // SCI</span>
                <div style={{ width:1, height:12, background: lightMode ? T.LT_border : T.wire }} />
                <span style={{ fontFamily:'Space Mono,monospace', fontSize:9, color: mutedCol, letterSpacing:2 }}>UPDATED: MARCH 2026</span>
              </div>

              {/* Main title */}
              <div style={{ marginBottom:16 }}>
                <h1 style={{ fontFamily:'"Bebas Neue",sans-serif',
                  fontSize:'clamp(64px,12vw,140px)',
                  color: lightMode ? T.LT_amber : T.amber,
                  letterSpacing:8, margin:0, lineHeight:0.9,
                  textShadow: lightMode ? 'none' : `0 0 60px rgba(212,147,10,0.25), 0 0 120px rgba(212,147,10,0.08)` }}>
                  ARCHIVE
                </h1>
                <h1 style={{ fontFamily:'"Bebas Neue",sans-serif',
                  fontSize:'clamp(64px,12vw,140px)',
                  color: lightMode ? '#8a0011' : T.crimson,
                  letterSpacing:8, margin:0, lineHeight:0.9,
                  textShadow: lightMode ? 'none' : `0 0 60px rgba(170,17,34,0.3)` }}>
                  ZERO
                </h1>
              </div>

              {/* Divider */}
              <div style={{ display:'flex', alignItems:'center', gap:16, marginBottom:20 }}>
                <div style={{ height:1, width:60, background: lightMode ? T.LT_amber : T.amber }} />
                <span style={{ fontFamily:'Space Mono,monospace', fontSize:9, color: mutedCol, letterSpacing:4 }}>SC-0019 // EYES ONLY</span>
                <div style={{ height:1, flex:1, background: lightMode ? T.LT_border : T.wire }} />
              </div>

              {/* Subtitle + stats */}
              <div style={{ display:'flex', gap:48, alignItems:'flex-start', flexWrap:'wrap' }}>
                <div style={{ flex:1, minWidth:280 }}>
                  <p style={{ fontFamily:'"IM Fell English",serif', fontSize:18, color: lightMode ? T.LT_muted : T.paperDim,
                    fontStyle:'italic', lineHeight:1.7, maxWidth:540, margin:0 }}>
                    Primary source investigations into the events and actors your government classified, redacted, or buried.
                    Every file sourced. Every claim documented. Nothing speculative presented as confirmed.
                  </p>
                  <div style={{ marginTop:20, display:'flex', gap:12, flexWrap:'wrap' }}>
                    <button onClick={() => setShowEmail(true)} style={{
                      fontFamily:'Space Mono,monospace', fontSize:10, letterSpacing:2,
                      background: lightMode ? T.LT_amber : T.amber,
                      color: lightMode ? '#fff' : T.ink,
                      border:'none', padding:'12px 24px', cursor:'pointer', fontWeight:700 }}>
                      GET CLASSIFIED BRIEFING
                    </button>
                    <button onClick={() => document.getElementById('az-files')?.scrollIntoView({behavior:'smooth'})}
                      style={{ fontFamily:'Space Mono,monospace', fontSize:10, letterSpacing:2,
                        background:'none', color: lightMode ? T.LT_amber : T.amber,
                        border:`1px solid ${lightMode ? T.LT_amber : T.amberDim}`, padding:'12px 24px', cursor:'pointer' }}>
                      ENTER ARCHIVE ↓
                    </button>
                  </div>
                </div>
                {/* Stats */}
                <div style={{ display:'flex', gap:24, flexWrap:'wrap' }}>
                  {[
                    { n: FILES.length, label:'ACTIVE FILES' },
                    { n: `${Math.round(FILES.reduce((a,f)=>a+f.credBase,0)/1000)}K`, label:'TOTAL READS' },
                    { n: LOCKED_FILES.length, label:'CLASSIFIED FILES' },
                    { n:'2.5M', label:'MISSING PAGES' },
                  ].map(s => (
                    <div key={s.label} style={{ textAlign:'center', minWidth:72 }}>
                      <div style={{ fontFamily:'"Bebas Neue",sans-serif', fontSize:36, color: lightMode ? T.LT_amber : T.amber, lineHeight:1, letterSpacing:2 }}>{s.n}</div>
                      <div style={{ fontFamily:'Space Mono,monospace', fontSize:8, color: mutedCol, letterSpacing:2, marginTop:2 }}>{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom ticker strip */}
            <div style={{ borderTop:`1px solid ${lightMode ? T.LT_border : T.wire}`, background: lightMode ? T.LT_card : T.inkB,
              padding:'8px 0', overflow:'hidden', position:'relative', zIndex:2 }}>
              <div style={{ display:'flex', gap:0, animation:'ticker 40s linear infinite', whiteSpace:'nowrap', width:'max-content' }}>
                {[...FILES,...FILES].map((f,i) => (
                  <span key={i} style={{ fontFamily:'Space Mono,monospace', fontSize:9, color: f.tagColor||amberCol,
                    letterSpacing:2, padding:'0 32px', borderRight:`1px solid ${lightMode ? T.LT_border : T.wire}` }}>
                    {f.code} // {f.title}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* ── PAGE BODY ── */}
          <div style={{ maxWidth:1200, margin:'0 auto', padding:'32px 24px 64px' }}>

          {/* LIVE UPDATES */}
          <UpdateFeed onFileClick={id => { const f=FILES.find(x=>x.id===id); if(f) handleFileOpen(f); }} />

          {/* SEARCH + FILTER */}
          <div style={{ marginBottom:20, display:'flex', gap:10, flexWrap:'wrap', alignItems:'center' }}>
            <div style={{ position:'relative', flex:1, minWidth:200 }}>
              <input value={search} onChange={e => setSearch(e.target.value)}
                placeholder="SEARCH ARCHIVE..."
                style={{ width:'100%', background: lightMode ? T.LT_card : T.inkC, border:`1px solid ${borderCol}`,
                  color: textCol, fontFamily:'Space Mono,monospace', fontSize:11, letterSpacing:1,
                  padding:'9px 36px 9px 12px', outline:'none', boxSizing:'border-box' }} />
              {search && <button onClick={() => setSearch('')} style={{ position:'absolute', right:10, top:'50%', transform:'translateY(-50%)', background:'none', border:'none', color: mutedCol, cursor:'pointer', fontSize:14 }}>✕</button>}
            </div>
            {search && <div style={{ fontFamily:'Space Mono,monospace', fontSize:9, color: mutedCol }}>{filtered.length} FILE{filtered.length!==1?'S':''}</div>}
          </div>

          {/* TAG FILTERS */}
          <div style={{ display:'flex', gap:8, flexWrap:'wrap', marginBottom:24 }}>
            {tags.map(t => (
              <button key={t} onClick={() => setActiveTag(t)}
                style={{ fontFamily:'Space Mono,monospace', fontSize:9, letterSpacing:1, padding:'5px 12px', cursor:'pointer',
                  background: activeTag===t ? (TAG_COLS[t]||amberCol) : 'transparent',
                  color: activeTag===t ? '#fff' : (TAG_COLS[t]||mutedCol),
                  border:`1px solid ${activeTag===t ? (TAG_COLS[t]||amberCol) : borderCol}`,
                  transition:'all 0.15s' }}>{t}</button>
            ))}
          </div>

          {/* JUST ADDED */}
          {activeTag==='ALL' && !search && (() => {
            const newFiles = FILES.filter(f => f.isNew);
            return newFiles.length ? (
              <div style={{ marginBottom:32 }}>
                <div style={{ fontFamily:'Space Mono,monospace', fontSize:9, letterSpacing:3, color: T.crimson, marginBottom:12 }}>JUST ADDED</div>
                <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))', gap:12 }}>
                  {newFiles.map(f => <FileCard key={f.id} file={f} onClick={handleFileOpen} lightMode={lightMode} />)}
                </div>
              </div>
            ) : null;
          })()}

          {/* ALL FILES */}
          <div id="az-files" style={{ marginBottom:12 }}>
            <div style={{ fontFamily:'Space Mono,monospace', fontSize:9, letterSpacing:3, color: amberCol, marginBottom:16 }}>
              {search ? `RESULTS FOR "${search.toUpperCase()}"` : activeTag !== 'ALL' ? activeTag : 'ALL INVESTIGATIONS'}
            </div>
            {filtered.length === 0 ? (
              <div style={{ fontFamily:'Space Mono,monospace', fontSize:11, color: mutedCol, padding:32, textAlign:'center', border:`1px solid ${borderCol}` }}>
                NO FILES MATCH YOUR SEARCH
              </div>
            ) : (
              <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(300px,1fr))', gap:16 }}>
                {filtered.map(f => <FileCard key={f.id} file={f} onClick={handleFileOpen} lightMode={lightMode} />)}
              </div>
            )}
          </div>

          {/* PATREON LOCKED */}
          {(activeTag==='ALL'||activeTag==='EPSTEIN FILES') && !search && (
            <div style={{ marginTop:32 }}>
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:12 }}>
                <div style={{ fontFamily:'Space Mono,monospace', fontSize:9, letterSpacing:3, color: T.amberDim }}>CLASSIFIED — PATREON ACCESS REQUIRED</div>
                <a href="https://patreon.com" target="_blank" rel="noreferrer" style={{ fontFamily:'Space Mono,monospace', fontSize:9, color: amberCol, textDecoration:'none', letterSpacing:1 }}>UNLOCK ALL →</a>
              </div>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))', gap:12 }}>
                {LOCKED_FILES.map(f => <LockedCard key={f.code} file={f} lightMode={lightMode} />)}
              </div>
            </div>
          )}

          {/* FOOTER */}
          <div style={{ marginTop:64, paddingTop:24, borderTop:`1px solid ${borderCol}`, display:'flex', justifyContent:'space-between', flexWrap:'wrap', gap:16 }}>
            <div style={{ fontFamily:'Space Mono,monospace', fontSize:9, color: mutedCol, letterSpacing:2 }}>ARCHIVE ZERO // ALL SOURCES PRIMARY AND CITED</div>
            <div style={{ display:'flex', gap:16 }}>
              <button onClick={() => setShowEmail(true)} style={{ fontFamily:'Space Mono,monospace', fontSize:9, color: amberCol, background:'none', border:'none', cursor:'pointer', letterSpacing:1 }}>WEEKLY BRIEFING</button>
              <a href="https://patreon.com" target="_blank" rel="noreferrer" style={{ fontFamily:'Space Mono,monospace', fontSize:9, color: mutedCol, textDecoration:'none' }}>PATREON</a>
              <a href="https://printful.com" target="_blank" rel="noreferrer" style={{ fontFamily:'Space Mono,monospace', fontSize:9, color: mutedCol, textDecoration:'none' }}>MERCH</a>
            </div>
          </div>
          </div>{/* end page body */}
        </div>
      )}
    </div>
  );
}
