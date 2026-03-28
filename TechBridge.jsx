import { useState, useEffect, useCallback } from "react";

// ─── THEME ────────────────────────────────────────────────────────────────────
const css = `
@import url('https://fonts.googleapis.com/css2?family=Clash+Display:wght@400;500;600;700&family=Syne:wght@400;500;600;700;800&family=Space+Mono:wght@400;700&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{font-family:'Syne',sans-serif;background:#0a0a0f;color:#f0f0f8;overflow-x:hidden}
:root{
  --bg:#0a0a0f;--surface:#111118;--surface2:#1a1a25;--border:#2a2a3a;
  --accent:#00e5c3;--accent2:#7c5cfc;--accent3:#ff6b6b;
  --text:#f0f0f8;--muted:#8888a8;--card:#13131e;
}
@keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.5;transform:scale(1.3)}}
@keyframes marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@keyframes slideDown{from{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:translateY(0)}}
@keyframes toastIn{from{opacity:0;transform:translateX(120%)}to{opacity:1;transform:translateX(0)}}
`;

// ─── DATA ─────────────────────────────────────────────────────────────────────
const ALL_JOBS = [
  { id:1, logo:'🏢', title:'Frontend Developer Intern', company:'Razorpay', location:'Bengaluru (Remote)', duration:'6 Months', edu:'B.Tech / Diploma', deadline:'Apr 10', skills:['React','TypeScript','CSS','REST API'], salary:'₹25,000/mo', posted:'2 days ago', badges:['intern','remote','new'], type:'internship' },
  { id:2, logo:'🔷', title:'Junior Backend Engineer', company:'Infosys', location:'Hyderabad', duration:'Permanent', edu:'B.Tech / MCA', deadline:'Apr 20', skills:['Java','Spring Boot','MySQL','Docker'], salary:'₹6.5 LPA', posted:'5 days ago', badges:['full','hybrid'], type:'job' },
  { id:3, logo:'🟩', title:'ML Engineer Intern', company:'Ola Electric', location:'Bengaluru', duration:'3 Months', edu:'B.Tech / M.Tech', deadline:'Apr 5', skills:['Python','TensorFlow','NumPy','OpenCV'], salary:'₹30,000/mo', posted:'1 day ago', badges:['intern','new'], type:'internship' },
  { id:4, logo:'🔴', title:'DevOps Engineer (Fresher)', company:'Zepto', location:'Mumbai (Remote)', duration:'Permanent', edu:'Any Tech Degree', deadline:'May 1', skills:['Linux','AWS','Kubernetes','CI/CD'], salary:'₹7.2 LPA', posted:'3 days ago', badges:['full','remote'], type:'job' },
  { id:5, logo:'💜', title:'UI/UX Design Intern', company:'Meesho', location:'Bengaluru', duration:'4 Months', edu:'Design / CS', deadline:'Apr 15', skills:['Figma','Prototyping','User Research'], salary:'₹20,000/mo', posted:'4 days ago', badges:['intern','hybrid'], type:'internship' },
  { id:6, logo:'🟠', title:'Data Analyst — Entry Level', company:'Swiggy', location:'Pune', duration:'Permanent', edu:'B.Tech / BCA', deadline:'Apr 30', skills:['SQL','Python','Power BI','Excel'], salary:'₹5.8 LPA', posted:'1 day ago', badges:['full','new'], type:'job' },
  { id:7, logo:'💳', title:'Android Developer (Fresher)', company:'CRED', location:'Bengaluru', duration:'Permanent', edu:'B.Tech / MCA', deadline:'May 5', skills:['Kotlin','Android SDK','Jetpack Compose'], salary:'₹9 LPA', posted:'1 day ago', badges:['full','new'], type:'job' },
  { id:8, logo:'📲', title:'QA Automation Intern', company:'PhonePe', location:'Pune (Remote)', duration:'6 Months', edu:'Any Tech Degree', deadline:'Apr 18', skills:['Selenium','Java','TestNG','Postman'], salary:'₹18,000/mo', posted:'3 days ago', badges:['intern','remote'], type:'internship' },
  { id:9, logo:'🍕', title:'Cloud Engineer — Junior', company:'Zomato', location:'Gurugram', duration:'Permanent', edu:'B.Tech / Diploma', deadline:'May 10', skills:['AWS','Terraform','Python','Bash'], salary:'₹8 LPA', posted:'6 days ago', badges:['full','hybrid'], type:'job' },
  { id:10, logo:'🌟', title:'Full Stack Developer Intern', company:'Freshworks', location:'Chennai', duration:'3 Months', edu:'B.Tech / Bootcamp', deadline:'Apr 25', skills:['Node.js','React','MongoDB','GraphQL'], salary:'₹35,000/mo', posted:'2 days ago', badges:['intern','stipend','new'], type:'internship' },
  { id:11, logo:'🏏', title:'Data Science Intern', company:'Dream11', location:'Mumbai', duration:'6 Months', edu:'B.Tech / Statistics', deadline:'Apr 12', skills:['Python','Pandas','scikit-learn','SQL'], salary:'₹28,000/mo', posted:'4 days ago', badges:['intern','hybrid'], type:'internship' },
  { id:12, logo:'🟢', title:'Embedded Systems Engineer', company:'Ola Electric', location:'Pune', duration:'Permanent', edu:'B.Tech ECE / EEE', deadline:'May 15', skills:['C/C++','RTOS','CAN Bus','Python'], salary:'₹7.8 LPA', posted:'7 days ago', badges:['full'], type:'job' },
];

const BADGE_STYLE = {
  intern:  { bg:'rgba(124,92,252,0.15)', color:'#7c5cfc', border:'rgba(124,92,252,0.3)',  label:'Internship' },
  full:    { bg:'rgba(0,229,195,0.10)',  color:'#00e5c3', border:'rgba(0,229,195,0.25)', label:'Full-time'  },
  remote:  { bg:'rgba(255,107,107,0.1)', color:'#ff6b6b', border:'rgba(255,107,107,0.25)',label:'Remote'    },
  hybrid:  { bg:'rgba(255,200,100,0.1)', color:'#ffc864', border:'rgba(255,200,100,0.3)', label:'Hybrid'    },
  new:     { bg:'rgba(0,229,195,0.15)',  color:'#00e5c3', border:'rgba(0,229,195,0.3)',  label:'New'       },
  stipend: { bg:'rgba(255,200,100,0.1)', color:'#ffc864', border:'rgba(255,200,100,0.3)', label:'Stipend'   },
};

const COMPANIES = ['Razorpay','Infosys','Swiggy','Zepto','Meesho','TCS','Ola Electric','CRED','PhonePe','Zomato','Freshworks','Dream11'];

// ─── LOCAL STORAGE HELPERS ────────────────────────────────────────────────────
const LS = {
  get: (k, def) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : def; } catch { return def; } },
  set: (k, v)   => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};

// ─── SHARED UI ────────────────────────────────────────────────────────────────
const Btn = ({ children, variant='primary', size='', onClick, style={} }) => {
  const base = { display:'inline-flex', alignItems:'center', gap:6, padding: size==='lg' ? '0.85rem 2rem' : '0.55rem 1.3rem', borderRadius: size==='lg' ? 12 : 8, fontFamily:"'Syne',sans-serif", fontSize: size==='lg' ? '1rem' : '0.85rem', fontWeight:700, cursor:'pointer', transition:'all .2s', border:'none', textDecoration:'none' };
  const variants = {
    primary:   { background:'#00e5c3', color:'#0a0a0f' },
    secondary: { background:'#7c5cfc', color:'#fff'    },
    outline:   { background:'transparent', color:'#f0f0f8', border:'1px solid #2a2a3a' },
    ghost:     { background:'transparent', color:'#8888a8', border:'1px solid #2a2a3a' },
  };
  return <button style={{ ...base, ...variants[variant], ...style }} onClick={onClick}>{children}</button>;
};

const BadgeTag = ({ type }) => {
  const s = BADGE_STYLE[type] || {};
  return <span style={{ padding:'0.25rem 0.65rem', borderRadius:50, fontSize:'0.7rem', fontFamily:"'Space Mono',monospace", fontWeight:700, background:s.bg, color:s.color, border:`1px solid ${s.border}` }}>{s.label}</span>;
};

// ─── JOB CARD ─────────────────────────────────────────────────────────────────
function JobCard({ job, onApply, onSave, saved, applied }) {
  return (
    <div style={{ background:'var(--card)', border:`1px solid ${applied ? 'rgba(0,229,195,0.4)' : 'var(--border)'}`, borderRadius:16, padding:'1.5rem', position:'relative', overflow:'hidden', transition:'all .25s', display:'flex', flexDirection:'column', gap:0 }}
      onMouseEnter={e=>{ e.currentTarget.style.transform='translateY(-3px)'; e.currentTarget.style.boxShadow='0 20px 40px rgba(0,0,0,.3)'; e.currentTarget.style.borderColor='rgba(0,229,195,0.3)'; }}
      onMouseLeave={e=>{ e.currentTarget.style.transform=''; e.currentTarget.style.boxShadow=''; e.currentTarget.style.borderColor= applied ? 'rgba(0,229,195,0.4)' : 'var(--border)'; }}>
      {applied && <div style={{ position:'absolute', top:8, right:8, background:'rgba(0,229,195,0.15)', border:'1px solid rgba(0,229,195,0.4)', borderRadius:20, padding:'2px 10px', fontSize:'0.68rem', color:'#00e5c3', fontFamily:"'Space Mono',monospace" }}>✓ Applied</div>}
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'1rem' }}>
        <div style={{ width:48, height:48, borderRadius:12, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.4rem', background:'var(--surface2)', border:'1px solid var(--border)' }}>{job.logo}</div>
        <div style={{ display:'flex', gap:4, flexWrap:'wrap', maxWidth:'60%', justifyContent:'flex-end' }}>{job.badges.map(b=><BadgeTag key={b} type={b}/>)}</div>
      </div>
      <div style={{ fontFamily:"'Clash Display',sans-serif", fontSize:'1.1rem', fontWeight:600, marginBottom:4 }}>{job.title}</div>
      <div style={{ fontSize:'0.85rem', color:'var(--muted)', marginBottom:'1rem' }}>{job.company} · {job.location}</div>
      <div style={{ display:'flex', gap:12, marginBottom:'1rem', flexWrap:'wrap' }}>
        {[['🕐',job.duration],['🎓',job.edu],['📅',`Apply by ${job.deadline}`]].map(([ic,tx])=>(
          <span key={tx} style={{ display:'flex', alignItems:'center', gap:4, fontSize:'0.78rem', color:'var(--muted)', fontFamily:"'Space Mono',monospace" }}>{ic} {tx}</span>
        ))}
      </div>
      <div style={{ display:'flex', gap:4, flexWrap:'wrap', marginBottom:'1rem' }}>
        {job.skills.map(s=><span key={s} style={{ padding:'0.2rem 0.6rem', background:'var(--surface2)', border:'1px solid var(--border)', borderRadius:6, fontSize:'0.72rem', color:'var(--muted)', fontFamily:"'Space Mono',monospace" }}>{s}</span>)}
      </div>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', paddingTop:'1rem', borderTop:'1px solid var(--border)', marginTop:'auto' }}>
        <div>
          <div style={{ fontWeight:700, fontSize:'0.95rem', color:'var(--accent)', fontFamily:"'Clash Display',sans-serif" }}>{job.salary}</div>
          <div style={{ fontSize:'0.75rem', color:'var(--muted)', fontFamily:"'Space Mono',monospace" }}>Posted {job.posted}</div>
        </div>
        <div style={{ display:'flex', gap:8 }}>
          <button onClick={()=>onSave(job.id)} style={{ background:'transparent', border:`1px solid ${saved ? 'var(--accent3)' : 'var(--border)'}`, borderRadius:8, padding:'0.4rem 0.8rem', color: saved ? 'var(--accent3)' : 'var(--muted)', fontSize:'0.8rem', cursor:'pointer', fontFamily:"'Syne',sans-serif", transition:'all .2s' }}>{saved ? '♥ Saved' : '♡ Save'}</button>
          <button onClick={()=>onApply(job)} disabled={applied} style={{ background: applied ? 'rgba(0,229,195,0.2)' : 'var(--accent)', border:'none', borderRadius:8, padding:'0.4rem 1rem', color: applied ? 'var(--accent)' : '#0a0a0f', fontSize:'0.8rem', cursor: applied ? 'default' : 'pointer', fontFamily:"'Syne',sans-serif", fontWeight:700, transition:'all .2s' }}>{applied ? '✓ Applied' : 'Apply →'}</button>
        </div>
      </div>
    </div>
  );
}

// ─── TOAST ────────────────────────────────────────────────────────────────────
function Toast({ toast }) {
  if (!toast) return null;
  return (
    <div style={{ position:'fixed', bottom:24, right:24, zIndex:9999, background:'var(--surface)', border:'1px solid var(--border)', borderRadius:14, padding:'1rem 1.25rem', display:'flex', alignItems:'center', gap:12, boxShadow:'0 20px 60px rgba(0,0,0,.5)', animation:'toastIn .3s ease', minWidth:260 }}>
      <span style={{ fontSize:'1.5rem' }}>{toast.icon}</span>
      <div>
        <div style={{ fontWeight:700, fontSize:'0.9rem' }}>{toast.msg}</div>
        {toast.sub && <div style={{ fontSize:'0.78rem', color:'var(--muted)', marginTop:2 }}>{toast.sub}</div>}
      </div>
    </div>
  );
}

// ─── MODAL ────────────────────────────────────────────────────────────────────
function Modal({ open, onClose, children }) {
  if (!open) return null;
  return (
    <div onClick={e=>{ if(e.target===e.currentTarget) onClose(); }} style={{ position:'fixed', inset:0, background:'rgba(0,0,0,.75)', zIndex:1000, display:'flex', alignItems:'center', justifyContent:'center', backdropFilter:'blur(6px)', padding:'1rem' }}>
      <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:20, padding:'2.5rem', width:'100%', maxWidth:480, position:'relative', maxHeight:'90vh', overflowY:'auto', animation:'slideDown .25s ease' }}>
        <button onClick={onClose} style={{ position:'absolute', top:16, right:16, background:'var(--surface2)', border:'1px solid var(--border)', borderRadius:'50%', width:32, height:32, cursor:'pointer', color:'var(--muted)', fontSize:'1rem', display:'flex', alignItems:'center', justifyContent:'center' }}>✕</button>
        {children}
      </div>
    </div>
  );
}

const Input = ({ label, type='text', value, onChange, placeholder, error }) => (
  <div style={{ marginBottom:'1rem' }}>
    {label && <label style={{ display:'block', fontSize:'0.8rem', color:'var(--muted)', marginBottom:6, fontFamily:"'Space Mono',monospace" }}>{label}</label>}
    <input type={type} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder}
      style={{ width:'100%', background:'var(--surface2)', border:`1px solid ${error ? 'var(--accent3)' : 'var(--border)'}`, borderRadius:8, padding:'0.65rem 1rem', color:'var(--text)', fontFamily:"'Syne',sans-serif", fontSize:'0.9rem', outline:'none' }} />
    {error && <div style={{ fontSize:'0.78rem', color:'var(--accent3)', marginTop:4 }}>{error}</div>}
  </div>
);

// ─── AUTH MODALS ──────────────────────────────────────────────────────────────
function LoginModal({ open, onClose, onLogin, onSwitchSignup, showToast }) {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [err, setErr] = useState('');

  const handle = () => {
    if (!email || !pass) { setErr('Please fill in all fields.'); return; }
    const users = LS.get('tb_users', {});
    const u = users[email];
    if (u && u.password === pass) {
      setErr(''); onLogin(u); onClose();
      showToast('🎉', `Welcome back, ${u.name}!`, 'Logged in successfully');
    } else {
      setErr('Invalid email or password.');
    }
  };

  return (
    <Modal open={open} onClose={onClose}>
      <div style={{ textAlign:'center', marginBottom:'1.5rem' }}>
        <div style={{ fontFamily:"'Clash Display',sans-serif", fontSize:'1.4rem', fontWeight:700, marginBottom:8 }}>Tech<span style={{ color:'var(--accent)' }}>Bridge</span></div>
        <h2 style={{ fontFamily:"'Clash Display',sans-serif", fontSize:'1.6rem', fontWeight:700, marginBottom:6 }}>Welcome back</h2>
        <p style={{ color:'var(--muted)', fontSize:'0.88rem' }}>Log in to your TechBridge account</p>
      </div>
      <Input label="Email Address" type="email" value={email} onChange={setEmail} placeholder="you@example.com" />
      <Input label="Password" type="password" value={pass} onChange={setPass} placeholder="Your password" error={err} />
      <Btn style={{ width:'100%', justifyContent:'center', padding:'0.8rem' }} onClick={handle}>Log In →</Btn>
      <p style={{ textAlign:'center', marginTop:'1rem', fontSize:'0.85rem', color:'var(--muted)' }}>
        Don't have an account? <span style={{ color:'var(--accent)', cursor:'pointer' }} onClick={onSwitchSignup}>Sign up free</span>
      </p>
    </Modal>
  );
}

function SignupModal({ open, onClose, onSignup, onSwitchLogin, showToast }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [extra, setExtra] = useState('');
  const [type, setType] = useState('student');
  const [err, setErr] = useState('');

  const handle = () => {
    if (!name || !email || !pass) { setErr('Please fill in all required fields.'); return; }
    const users = LS.get('tb_users', {});
    if (users[email]) { setErr('Email already registered. Please log in.'); return; }
    const u = { email, name, password: pass, type, extra, avatar: name[0].toUpperCase(), applications: [], saved: [] };
    users[email] = u;
    LS.set('tb_users', users);
    setErr(''); onSignup(u); onClose();
    showToast('🎉', `Account created!`, `Welcome to TechBridge, ${name}!`);
  };

  const typeLabels = { student:'🎓 Student', employer:'🏢 Employer', college:'🏫 College' };
  const extraLabel = { student:'College / Institute', employer:'Company Name', college:'Institute Name' };
  const extraPh    = { student:'e.g. JNTU Hyderabad', employer:'e.g. Razorpay Pvt Ltd', college:'e.g. JNTU Hyderabad' };

  return (
    <Modal open={open} onClose={onClose}>
      <div style={{ textAlign:'center', marginBottom:'1.5rem' }}>
        <div style={{ fontFamily:"'Clash Display',sans-serif", fontSize:'1.4rem', fontWeight:700, marginBottom:8 }}>Tech<span style={{ color:'var(--accent)' }}>Bridge</span></div>
        <h2 style={{ fontFamily:"'Clash Display',sans-serif", fontSize:'1.6rem', fontWeight:700, marginBottom:6 }}>Create your account</h2>
        <p style={{ color:'var(--muted)', fontSize:'0.88rem' }}>Join 1.2 lakh+ students finding tech jobs</p>
      </div>
      <div style={{ display:'flex', gap:8, marginBottom:'1.25rem' }}>
        {['student','employer','college'].map(t=>(
          <button key={t} onClick={()=>setType(t)} style={{ flex:1, padding:'0.5rem', borderRadius:8, border:`1px solid ${type===t ? 'var(--accent)' : 'var(--border)'}`, background: type===t ? 'rgba(0,229,195,0.1)' : 'transparent', color: type===t ? 'var(--accent)' : 'var(--muted)', fontFamily:"'Syne',sans-serif", fontSize:'0.78rem', fontWeight:600, cursor:'pointer' }}>{typeLabels[t]}</button>
        ))}
      </div>
      <Input label="Full Name" value={name} onChange={setName} placeholder="Your full name" />
      <Input label="Email Address" type="email" value={email} onChange={setEmail} placeholder="you@example.com" />
      <Input label="Password" type="password" value={pass} onChange={setPass} placeholder="Create a strong password" />
      <Input label={extraLabel[type]} value={extra} onChange={setExtra} placeholder={extraPh[type]} error={err} />
      <Btn style={{ width:'100%', justifyContent:'center', padding:'0.8rem' }} onClick={handle}>Create Account →</Btn>
      <p style={{ textAlign:'center', marginTop:'1rem', fontSize:'0.85rem', color:'var(--muted)' }}>
        Already have an account? <span style={{ color:'var(--accent)', cursor:'pointer' }} onClick={onSwitchLogin}>Log in</span>
      </p>
    </Modal>
  );
}

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
function Navbar({ page, onNav, user, onLogin, onSignup, onLogout }) {
  const navLinks = [['home','Home'],['jobs','Jobs'],['internships','Internships'],['companies','Companies'],['resources','Resources']];
  return (
    <nav style={{ position:'fixed', top:0, left:0, right:0, zIndex:100, display:'flex', alignItems:'center', justifyContent:'space-between', padding:'1rem 3rem', background:'rgba(10,10,15,0.92)', backdropFilter:'blur(20px)', borderBottom:'1px solid var(--border)' }}>
      <div onClick={()=>onNav('home')} style={{ fontFamily:"'Clash Display',sans-serif", fontSize:'1.5rem', fontWeight:700, letterSpacing:-0.5, cursor:'pointer' }}>Tech<span style={{ color:'var(--accent)' }}>Bridge</span></div>
      <div style={{ display:'flex', gap:'2rem', alignItems:'center' }}>
        {navLinks.map(([p,l])=>(
          <span key={p} onClick={()=>onNav(p)} style={{ color: page===p ? 'var(--accent)' : 'var(--muted)', fontSize:'0.9rem', fontWeight:500, cursor:'pointer', transition:'color .2s' }}>{l}</span>
        ))}
      </div>
      <div style={{ display:'flex', gap:8, alignItems:'center' }}>
        {user ? (
          <>
            <span onClick={()=>onNav('dashboard')} style={{ display:'flex', alignItems:'center', gap:8, cursor:'pointer', padding:'0.4rem 0.8rem', borderRadius:8, border:'1px solid var(--border)', background:'var(--surface)' }}>
              <div style={{ width:28, height:28, borderRadius:'50%', background:'linear-gradient(135deg,var(--accent2),var(--accent))', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700, fontSize:'0.85rem', color:'#0a0a0f' }}>{user.avatar}</div>
              <span style={{ fontSize:'0.85rem', fontWeight:600 }}>{user.name.split(' ')[0]}</span>
            </span>
            <Btn variant="outline" onClick={onLogout}>Log out</Btn>
          </>
        ) : (
          <>
            <Btn variant="outline" onClick={onLogin}>Log In</Btn>
            <Btn variant="primary" onClick={onSignup}>Sign Up Free</Btn>
          </>
        )}
      </div>
    </nav>
  );
}

// ─── HOME PAGE ────────────────────────────────────────────────────────────────
function HomePage({ onNav, onApply, onSave, user, appliedIds, savedIds }) {
  return (
    <div>
      {/* Hero */}
      <div style={{ minHeight:'100vh', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', textAlign:'center', padding:'8rem 2rem 4rem', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', width:700, height:700, borderRadius:'50%', background:'radial-gradient(circle,rgba(0,229,195,0.08) 0%,transparent 70%)', top:'50%', left:'50%', transform:'translate(-50%,-50%)', pointerEvents:'none' }}/>
        <div style={{ display:'inline-flex', alignItems:'center', gap:8, background:'rgba(0,229,195,0.08)', border:'1px solid rgba(0,229,195,0.25)', borderRadius:50, padding:'0.4rem 1rem', fontSize:'0.78rem', fontFamily:"'Space Mono',monospace", color:'var(--accent)', marginBottom:'2rem', animation:'fadeUp .6s ease both' }}>
          <span style={{ width:7, height:7, background:'var(--accent)', borderRadius:'50%', animation:'pulse 1.5s infinite' }}/>
          Summer Internship Season 2026 is LIVE
        </div>
        <h1 style={{ fontFamily:"'Clash Display',sans-serif", fontSize:'clamp(3rem,7vw,6rem)', fontWeight:700, lineHeight:1.05, letterSpacing:-2, marginBottom:'1.5rem', animation:'fadeUp .7s .1s ease both' }}>
          Launch Your<br/><span style={{ color:'var(--accent)' }}>Tech Career</span><br/><span style={{ color:'var(--accent2)' }}>in India</span>
        </h1>
        <p style={{ maxWidth:580, fontSize:'1.1rem', lineHeight:1.7, color:'var(--muted)', marginBottom:'2.5rem', animation:'fadeUp .7s .2s ease both' }}>
          The platform built exclusively for technical education students. Find jobs, internships and opportunities at India's best tech companies.
        </p>
        <div style={{ display:'flex', gap:16, flexWrap:'wrap', justifyContent:'center', animation:'fadeUp .7s .3s ease both', marginBottom:'4rem' }}>
          <Btn size="lg" onClick={()=>onNav('jobs')}>Browse Jobs →</Btn>
          <Btn size="lg" variant="outline" onClick={()=>onNav('internships')}>Find Internships</Btn>
        </div>
        <div style={{ display:'flex', gap:'3rem', flexWrap:'wrap', justifyContent:'center', animation:'fadeUp .7s .4s ease both' }}>
          {[['12,400+','Active Jobs'],['5,800+','Internships'],['4,200+','Companies'],['1.2L+','Students']].map(([n,l])=>(
            <div key={l} style={{ textAlign:'center' }}>
              <div style={{ fontFamily:"'Clash Display',sans-serif", fontSize:'2rem', fontWeight:700, color:'var(--accent)' }}>{n}</div>
              <div style={{ fontSize:'0.8rem', color:'var(--muted)', fontFamily:"'Space Mono',monospace", marginTop:2 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Jobs */}
      <section style={{ padding:'0 3rem 5rem' }}>
        <div style={{ marginBottom:'2rem', display:'flex', justifyContent:'space-between', alignItems:'flex-end', flexWrap:'wrap', gap:16 }}>
          <div>
            <div style={{ fontFamily:"'Space Mono',monospace", fontSize:'0.75rem', color:'var(--accent)', textTransform:'uppercase', letterSpacing:2, marginBottom:8 }}>// Featured Opportunities</div>
            <h2 style={{ fontFamily:"'Clash Display',sans-serif", fontSize:'clamp(1.8rem,3vw,2.8rem)', fontWeight:700, letterSpacing:-1 }}>Latest Jobs & Internships</h2>
          </div>
          <Btn variant="outline" onClick={()=>onNav('jobs')}>View All →</Btn>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(340px,1fr))', gap:'1.25rem' }}>
          {ALL_JOBS.slice(0,6).map(j=>(
            <JobCard key={j.id} job={j} onApply={onApply} onSave={onSave} saved={savedIds.includes(j.id)} applied={appliedIds.includes(j.id)}/>
          ))}
        </div>
      </section>

      {/* Companies marquee */}
      <section style={{ padding:'3rem 0', borderTop:'1px solid var(--border)', borderBottom:'1px solid var(--border)', overflow:'hidden' }}>
        <div style={{ display:'flex', overflow:'hidden', mask:'linear-gradient(90deg,transparent,black 10%,black 90%,transparent)' }}>
          <div style={{ display:'flex', gap:'2rem', alignItems:'center', animation:'marquee 25s linear infinite', whiteSpace:'nowrap' }}>
            {[...COMPANIES,...COMPANIES].map((c,i)=>(
              <div key={i} style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:12, padding:'0.75rem 1.75rem', fontFamily:"'Clash Display',sans-serif", fontSize:'0.95rem', fontWeight:600, color:'var(--muted)', flexShrink:0 }}>{c}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding:'5rem 3rem' }}>
        <div style={{ marginBottom:'3rem' }}>
          <div style={{ fontFamily:"'Space Mono',monospace", fontSize:'0.75rem', color:'var(--accent)', textTransform:'uppercase', letterSpacing:2, marginBottom:8 }}>// Success Stories</div>
          <h2 style={{ fontFamily:"'Clash Display',sans-serif", fontSize:'clamp(1.8rem,3vw,2.8rem)', fontWeight:700, letterSpacing:-1 }}>Students Who Made It</h2>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))', gap:'1.5rem' }}>
          {[
            { q:'Got my first dev job within 3 weeks of creating my TechBridge profile. The smart matching is insane!', name:'Priya Sharma', role:'Frontend Dev @ Razorpay · Mumbai', av:'P' },
            { q:'The portfolio feature was a game-changer. A recruiter from Swiggy messaged me directly after viewing my projects.', name:'Rahul Menon', role:'Data Analyst @ Swiggy · Bengaluru', av:'R' },
            { q:'As a placement coordinator, I onboarded 400 students and managed their entire job pipeline in one dashboard.', name:'Anita Krishnamurthy', role:'TPO · JNTU Hyderabad', av:'A' },
          ].map(t=>(
            <div key={t.name} style={{ background:'var(--card)', border:'1px solid var(--border)', borderRadius:16, padding:'1.75rem' }}>
              <div style={{ fontSize:'1.8rem', color:'var(--accent)', lineHeight:1, marginBottom:'0.75rem' }}>"</div>
              <p style={{ fontSize:'0.9rem', color:'var(--muted)', lineHeight:1.7, marginBottom:'1.25rem' }}>{t.q}</p>
              <div style={{ display:'flex', alignItems:'center', gap:'0.75rem' }}>
                <div style={{ width:40, height:40, borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.1rem', fontWeight:700, background:'linear-gradient(135deg,var(--accent2),var(--accent))', color:'#0a0a0f' }}>{t.av}</div>
                <div>
                  <div style={{ fontWeight:700, fontSize:'0.9rem' }}>{t.name}</div>
                  <div style={{ fontSize:'0.75rem', color:'var(--muted)', fontFamily:"'Space Mono',monospace" }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <div style={{ background:'linear-gradient(135deg,rgba(0,229,195,0.06),rgba(124,92,252,0.06))', border:'1px solid var(--border)', borderRadius:24, margin:'0 3rem 5rem', padding:'4rem', textAlign:'center' }}>
        <h2 style={{ fontFamily:"'Clash Display',sans-serif", fontSize:'clamp(2rem,4vw,3rem)', fontWeight:700, letterSpacing:-1, marginBottom:'1rem' }}>Your Next Role<br/>Starts Here.</h2>
        <p style={{ color:'var(--muted)', marginBottom:'2rem', maxWidth:480, margin:'0 auto 2rem' }}>Join over 1.2 lakh technical education students who found their first opportunity through TechBridge.</p>
        <div style={{ display:'flex', gap:16, justifyContent:'center', flexWrap:'wrap' }}>
          <Btn size="lg" onClick={()=>onNav('jobs')}>Create Free Profile →</Btn>
          <Btn size="lg" variant="outline" onClick={()=>onNav('companies')}>For Colleges & Institutes</Btn>
        </div>
      </div>
    </div>
  );
}

// ─── JOBS PAGE ────────────────────────────────────────────────────────────────
function JobsPage({ onApply, onSave, appliedIds, savedIds, filterType }) {
  const [search, setSearch] = useState('');
  const [mode, setMode] = useState('All');
  const [tab, setTab] = useState('All Jobs');

  const jobs = ALL_JOBS.filter(j => {
    const matchType = filterType ? j.type === filterType : true;
    const matchSearch = !search || j.title.toLowerCase().includes(search.toLowerCase()) || j.company.toLowerCase().includes(search.toLowerCase()) || j.skills.some(s=>s.toLowerCase().includes(search.toLowerCase()));
    const matchMode = mode === 'All' || (mode === 'Remote' && j.badges.includes('remote')) || (mode === 'Hybrid' && j.badges.includes('hybrid')) || (mode === 'On-site' && !j.badges.includes('remote') && !j.badges.includes('hybrid'));
    const matchTab = tab === 'All Jobs' || (tab === 'Full-time' && j.type === 'job') || (tab === 'Remote' && j.badges.includes('remote')) || (tab === 'Fresher' && (j.badges.includes('new') || j.type === 'internship'));
    return matchType && matchSearch && matchMode && matchTab;
  });

  return (
    <div style={{ paddingTop:'5rem' }}>
      <div style={{ padding:'4rem 3rem 2rem', position:'relative' }}>
        <div style={{ position:'absolute', width:600, height:400, borderRadius:'50%', background:'radial-gradient(circle,rgba(0,229,195,0.06) 0%,transparent 70%)', top:0, right:0, pointerEvents:'none' }}/>
        <div style={{ fontFamily:"'Space Mono',monospace", fontSize:'0.75rem', color:'var(--accent)', textTransform:'uppercase', letterSpacing:2, marginBottom:8 }}>// Full-time & Fresher Roles</div>
        <h1 style={{ fontFamily:"'Clash Display',sans-serif", fontSize:'clamp(2rem,4vw,3.5rem)', fontWeight:700, letterSpacing:-1.5, marginBottom:8, animation:'fadeUp .5s ease both' }}>Find Your <span style={{ color:'var(--accent)' }}>Dream Job</span></h1>
        <p style={{ color:'var(--muted)', fontSize:'1rem', lineHeight:1.6, maxWidth:600 }}>Browse <strong style={{ color:'var(--text)' }}>12,400+</strong> full-time, part-time and remote job listings for tech graduates across India.</p>
      </div>
      <div style={{ padding:'0 3rem 2rem' }}>
        <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:16, padding:'1.5rem', display:'flex', flexWrap:'wrap', gap:12, marginBottom:'1.5rem' }}>
          <div style={{ flex:1, minWidth:180 }}>
            <label style={{ display:'block', fontSize:'0.72rem', color:'var(--muted)', fontFamily:"'Space Mono',monospace", textTransform:'uppercase', letterSpacing:1, marginBottom:6 }}>🔍 Role / Keywords</label>
            <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="e.g. Backend Developer, SQL..." style={{ width:'100%', background:'var(--surface2)', border:'1px solid var(--border)', borderRadius:8, padding:'0.65rem 1rem', color:'var(--text)', fontFamily:"'Syne',sans-serif", fontSize:'0.9rem', outline:'none' }}/>
          </div>
          <div style={{ flex:1, minWidth:180 }}>
            <label style={{ display:'block', fontSize:'0.72rem', color:'var(--muted)', fontFamily:"'Space Mono',monospace", textTransform:'uppercase', letterSpacing:1, marginBottom:6 }}>🏢 Work Mode</label>
            <select value={mode} onChange={e=>setMode(e.target.value)} style={{ width:'100%', background:'var(--surface2)', border:'1px solid var(--border)', borderRadius:8, padding:'0.65rem 1rem', color:'var(--text)', fontFamily:"'Syne',sans-serif", fontSize:'0.9rem', outline:'none' }}>
              {['All','Remote','Hybrid','On-site'].map(o=><option key={o}>{o}</option>)}
            </select>
          </div>
        </div>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'1.5rem', flexWrap:'wrap', gap:12 }}>
          <span style={{ color:'var(--muted)', fontSize:'0.88rem', fontFamily:"'Space Mono',monospace" }}>Showing <strong style={{ color:'var(--text)' }}>{jobs.length}</strong> listings</span>
          <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
            {['All Jobs','Full-time','Remote','Fresher'].map(t=>(
              <button key={t} onClick={()=>setTab(t)} style={{ padding:'0.45rem 1rem', borderRadius:50, fontSize:'0.82rem', fontWeight:600, cursor:'pointer', border:`1px solid ${tab===t ? 'var(--accent)' : 'var(--border)'}`, background: tab===t ? 'var(--accent)' : 'transparent', color: tab===t ? '#0a0a0f' : 'var(--muted)', fontFamily:"'Syne',sans-serif", transition:'all .2s' }}>{t}</button>
            ))}
          </div>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(340px,1fr))', gap:'1.25rem' }}>
          {jobs.map(j=><JobCard key={j.id} job={j} onApply={onApply} onSave={onSave} saved={savedIds.includes(j.id)} applied={appliedIds.includes(j.id)}/>)}
        </div>
      </div>
    </div>
  );
}

// ─── INTERNSHIPS PAGE ─────────────────────────────────────────────────────────
function InternshipsPage({ onApply, onSave, appliedIds, savedIds }) {
  const [search, setSearch] = useState('');
  const internships = ALL_JOBS.filter(j => j.type === 'internship' && (!search || j.title.toLowerCase().includes(search.toLowerCase()) || j.company.toLowerCase().includes(search.toLowerCase())));

  return (
    <div style={{ paddingTop:'5rem' }}>
      <div style={{ padding:'4rem 3rem 2rem', background:'linear-gradient(135deg,rgba(124,92,252,0.04),transparent)' }}>
        <div style={{ fontFamily:"'Space Mono',monospace", fontSize:'0.75rem', color:'var(--accent2)', textTransform:'uppercase', letterSpacing:2, marginBottom:8 }}>// Internship Programs</div>
        <h1 style={{ fontFamily:"'Clash Display',sans-serif", fontSize:'clamp(2rem,4vw,3.5rem)', fontWeight:700, letterSpacing:-1.5, marginBottom:8 }}>Kickstart with an <span style={{ color:'var(--accent2)' }}>Internship</span></h1>
        <p style={{ color:'var(--muted)', fontSize:'1rem', lineHeight:1.6, maxWidth:600 }}>Explore <strong style={{ color:'var(--text)' }}>5,800+</strong> paid & unpaid internships across tech roles.</p>
      </div>
      <div style={{ padding:'0 3rem 2rem' }}>
        <div style={{ background:'linear-gradient(135deg,rgba(124,92,252,0.12),rgba(0,229,195,0.06))', border:'1px solid rgba(124,92,252,0.25)', borderRadius:16, padding:'1.5rem 2rem', marginBottom:'2rem', display:'flex', alignItems:'center', gap:16, flexWrap:'wrap' }}>
          <span style={{ fontSize:'2rem' }}>🎓</span>
          <div style={{ flex:1 }}>
            <h3 style={{ fontFamily:"'Clash Display',sans-serif", fontSize:'1.1rem', marginBottom:4 }}>Summer Internship Season 2026 is LIVE</h3>
            <p style={{ color:'var(--muted)', fontSize:'0.85rem' }}>Over 1,200 new internship listings added this week from companies like Razorpay, Swiggy, Meesho, and more.</p>
          </div>
        </div>
        <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:16, padding:'1.5rem', display:'flex', gap:12, marginBottom:'1.5rem', flexWrap:'wrap' }}>
          <div style={{ flex:1, minWidth:180 }}>
            <label style={{ display:'block', fontSize:'0.72rem', color:'var(--muted)', fontFamily:"'Space Mono',monospace", textTransform:'uppercase', letterSpacing:1, marginBottom:6 }}>🔍 Role / Keywords</label>
            <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="e.g. Data Science Intern, React..." style={{ width:'100%', background:'var(--surface2)', border:'1px solid var(--border)', borderRadius:8, padding:'0.65rem 1rem', color:'var(--text)', fontFamily:"'Syne',sans-serif", fontSize:'0.9rem', outline:'none' }}/>
          </div>
        </div>
        <div style={{ marginBottom:'1.5rem' }}>
          <span style={{ color:'var(--muted)', fontSize:'0.88rem', fontFamily:"'Space Mono',monospace" }}>Showing <strong style={{ color:'var(--text)' }}>{internships.length}</strong> internships</span>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(340px,1fr))', gap:'1.25rem' }}>
          {internships.map(j=><JobCard key={j.id} job={j} onApply={onApply} onSave={onSave} saved={savedIds.includes(j.id)} applied={appliedIds.includes(j.id)}/>)}
        </div>
      </div>
    </div>
  );
}

// ─── COMPANIES PAGE ───────────────────────────────────────────────────────────
function CompaniesPage() {
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const data = [
    { logo:'🏢', name:'Razorpay', count:18, industry:'Fintech', size:'1,000–5,000', hq:'Bengaluru', founded:2014, rating:'4.4', desc:'India\'s leading payment gateway powering over 8 million businesses. Known for high-impact engineering and a startup culture that scales.', perks:['ESOPs','Flexible Hours','Hackathons','Learning Budget'], tags:['Fintech','Payments','SaaS'], roles:['Frontend Engineer','Backend Engineer','ML Intern','DevOps Engineer'] },
    { logo:'🔷', name:'Infosys', count:42, industry:'IT Services', size:'300,000+', hq:'Bengaluru', founded:1981, rating:'3.9', desc:'Global IT giant with operations in 50+ countries. A great launchpad for fresh graduates with structured training programs and global exposure.', perks:['Global Transfers','Health Insurance','Training Programs','Gym'], tags:['IT Services','Consulting','Enterprise'], roles:['Systems Engineer','Business Analyst','Cloud Engineer','Java Developer'] },
    { logo:'🟠', name:'Swiggy', count:27, industry:'FoodTech', size:'5,000–10,000', hq:'Bengaluru', founded:2014, rating:'4.2', desc:'India\'s top food delivery platform, now expanding into quick commerce. Fast-paced engineering environment with massive scale challenges.', perks:['Free Meals','ESOPs','Remote Friendly','Health Cover'], tags:['FoodTech','Logistics','Consumer'], roles:['Data Analyst','Full Stack Developer','ML Engineer','Product Analyst'] },
    { logo:'🔴', name:'Zepto', count:15, industry:'Quick Commerce', size:'1,000–5,000', hq:'Mumbai', founded:2021, rating:'4.1', desc:'Fastest-growing 10-minute delivery startup in India. A rocketship for engineers who want to build systems at warp speed with cutting-edge tech.', perks:['Competitive Pay','ESOPs','Fast Promotions','Team Lunches'], tags:['E-commerce','Logistics','Startup'], roles:['DevOps Engineer','Backend Developer','Data Engineer','iOS Developer'] },
    { logo:'💜', name:'Meesho', count:23, industry:'Social Commerce', size:'2,000–5,000', hq:'Bengaluru', founded:2015, rating:'4.3', desc:'Empowering 120M+ small businesses to sell online. Great culture with diverse engineering problems across supply chain, payments, and discovery.', perks:['ESOPs','Work from Home','Skill Workshops','Health Benefits'], tags:['E-commerce','Social','B2B2C'], roles:['UI/UX Designer','Android Developer','Backend Intern','QA Engineer'] },
    { logo:'🔵', name:'TCS', count:91, industry:'IT Services', size:'600,000+', hq:'Mumbai', founded:1968, rating:'3.7', desc:'India\'s largest IT company with a global footprint. Ideal for structured career growth, certifications, and working on enterprise-scale projects.', perks:['Pension Plan','Medical Coverage','Global Travel','Certifications'], tags:['IT Services','BPO','Consulting'], roles:['Associate Software Engineer','Systems Analyst','Cloud Architect','Network Engineer'] },
    { logo:'🟢', name:'Ola Electric', count:11, industry:'EV / CleanTech', size:'2,000–5,000', hq:'Bengaluru', founded:2017, rating:'4.0', desc:'Building the future of mobility with world-class electric vehicles. Exciting embedded systems, battery tech, and software-defined vehicle roles.', perks:['EV Discount','ESOPs','Innovation Labs','Insurance'], tags:['EV','Hardware','Manufacturing'], roles:['Embedded Engineer','ML Engineer Intern','Data Scientist','Firmware Developer'] },
    { logo:'💳', name:'CRED', count:8, industry:'Fintech', size:'500–1,000', hq:'Bengaluru', founded:2018, rating:'4.5', desc:'Premium fintech platform for credit card users. Famous for top-tier engineering culture, outstanding perks, and extremely selective hiring.', perks:['Premium Benefits','High Salary','Snack Bar','ESOPs'], tags:['Fintech','Lifestyle','Premium'], roles:['Android Developer','iOS Developer','Backend Engineer','Product Designer'] },
    { logo:'📲', name:'PhonePe', count:34, industry:'Fintech / UPI', size:'3,000–5,000', hq:'Bengaluru', founded:2015, rating:'4.3', desc:'India\'s #1 UPI payments app processing billions of transactions. Scale, security, and real-time systems are everyday engineering challenges here.', perks:['Insurance','ESOPs','Flexible Work','Skill Budget'], tags:['Fintech','Payments','UPI'], roles:['QA Automation Engineer','Backend Developer','Security Engineer','Data Analyst'] },
    { logo:'🍕', name:'Zomato', count:19, industry:'FoodTech', size:'5,000–10,000', hq:'Gurugram', founded:2008, rating:'4.1', desc:'Iconic food delivery and restaurant discovery platform. Strong data culture, interesting logistics ML problems, and a vibrant work environment.', perks:['Free Food Credits','ESOPs','Gym Access','Health Cover'], tags:['FoodTech','Marketplace','Data'], roles:['Cloud Engineer','Data Scientist','Full Stack Intern','Growth Analyst'] },
    { logo:'🌟', name:'Freshworks', count:29, industry:'SaaS / CRM', size:'4,000–7,000', hq:'Chennai', founded:2010, rating:'4.4', desc:'Global SaaS leader with products used by 60,000+ businesses. Great for engineers who love product thinking, clean APIs, and global customers.', perks:['Remote Options','High Package','Learning Stipend','Health+'], tags:['SaaS','CRM','B2B'], roles:['Full Stack Intern','Solutions Engineer','Support Engineer','Data Analyst'] },
    { logo:'🏏', name:'Dream11', count:12, industry:'Fantasy Sports', size:'500–1,000', hq:'Mumbai', founded:2008, rating:'4.2', desc:'India\'s largest fantasy sports platform with 200M+ users. If you love sports and data, this is the place — real-time ML, big data, and insane scale during IPL.', perks:['Sports Tickets','Competitive Pay','Snack Zone','Insurance'], tags:['Gaming','Data','Sports'], roles:['Data Science Intern','Backend Developer','ML Engineer','Android Developer'] },
  ];

  const industries = ['All', 'Fintech', 'FoodTech', 'IT Services', 'Quick Commerce', 'SaaS / CRM', 'EV / CleanTech', 'Fantasy Sports', 'Social Commerce'];

  const filtered = data.filter(c => {
    const matchSearch = !search || c.name.toLowerCase().includes(search.toLowerCase()) || c.industry.toLowerCase().includes(search.toLowerCase()) || c.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
    const matchFilter = filter === 'All' || c.industry === filter;
    return matchSearch && matchFilter;
  });

  const sel = selected !== null ? data.find(c => c.name === selected) : null;

  return (
    <div style={{ paddingTop:'5rem' }}>
      {/* Header */}
      <div style={{ padding:'4rem 3rem 2rem', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', width:500, height:500, borderRadius:'50%', background:'radial-gradient(circle,rgba(0,229,195,0.07) 0%,transparent 70%)', top:0, right:0, pointerEvents:'none' }}/>
        <div style={{ fontFamily:"'Space Mono',monospace", fontSize:'0.75rem', color:'var(--accent)', textTransform:'uppercase', letterSpacing:2, marginBottom:8 }}>// Hiring Partners</div>
        <h1 style={{ fontFamily:"'Clash Display',sans-serif", fontSize:'clamp(2rem,4vw,3.5rem)', fontWeight:700, letterSpacing:-1.5, marginBottom:8 }}>Top <span style={{ color:'var(--accent)' }}>Companies</span> Hiring Now</h1>
        <p style={{ color:'var(--muted)', fontSize:'1rem', lineHeight:1.6 }}>Discover 4,200+ companies actively hiring tech graduates across India.</p>
      </div>

      {/* Search & Filters */}
      <div style={{ padding:'0 3rem 1.5rem', display:'flex', gap:12, flexWrap:'wrap', alignItems:'center' }}>
        <div style={{ flex:1, minWidth:200 }}>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="🔍  Search companies, industries, tags..." style={{ width:'100%', background:'var(--surface)', border:'1px solid var(--border)', borderRadius:10, padding:'0.7rem 1rem', color:'var(--text)', fontFamily:"'Syne',sans-serif", fontSize:'0.9rem', outline:'none' }}/>
        </div>
        <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
          {industries.map(ind=>(
            <button key={ind} onClick={()=>setFilter(ind)} style={{ padding:'0.4rem 1rem', borderRadius:50, fontSize:'0.78rem', fontWeight:600, cursor:'pointer', border:`1px solid ${filter===ind ? 'var(--accent)' : 'var(--border)'}`, background: filter===ind ? 'rgba(0,229,195,0.15)' : 'transparent', color: filter===ind ? 'var(--accent)' : 'var(--muted)', fontFamily:"'Syne',sans-serif", transition:'all .2s', whiteSpace:'nowrap' }}>{ind}</button>
          ))}
        </div>
      </div>

      {/* Stats Bar */}
      <div style={{ margin:'0 3rem 2rem', display:'flex', gap:16, flexWrap:'wrap' }}>
        {[['4,200+','Partner Companies'],['12,400+','Open Roles'],['92%','Placement Rate'],['48 hrs','Avg. Response Time']].map(([n,l])=>(
          <div key={l} style={{ background:'var(--card)', border:'1px solid var(--border)', borderRadius:12, padding:'0.9rem 1.5rem', display:'flex', gap:12, alignItems:'center' }}>
            <span style={{ fontFamily:"'Clash Display',sans-serif", fontSize:'1.3rem', fontWeight:700, color:'var(--accent)' }}>{n}</span>
            <span style={{ fontSize:'0.78rem', color:'var(--muted)', fontFamily:"'Space Mono',monospace" }}>{l}</span>
          </div>
        ))}
      </div>

      {/* Company Grid */}
      <div style={{ padding:'0 3rem 5rem', display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))', gap:'1.25rem' }}>
        {filtered.map(c=>(
          <div key={c.name} onClick={()=>setSelected(selected===c.name ? null : c.name)}
            style={{ background:'var(--card)', border:`1px solid ${selected===c.name ? 'var(--accent)' : 'var(--border)'}`, borderRadius:16, padding:'1.5rem', cursor:'pointer', transition:'all .25s', position:'relative', overflow:'hidden' }}
            onMouseEnter={e=>{ if(selected!==c.name){ e.currentTarget.style.borderColor='rgba(0,229,195,0.4)'; e.currentTarget.style.transform='translateY(-3px)'; e.currentTarget.style.boxShadow='0 16px 40px rgba(0,0,0,.3)'; } }}
            onMouseLeave={e=>{ if(selected!==c.name){ e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.transform=''; e.currentTarget.style.boxShadow=''; } }}>
            {/* Top row */}
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'1rem' }}>
              <div style={{ width:52, height:52, borderRadius:14, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.6rem', background:'var(--surface2)', border:'1px solid var(--border)' }}>{c.logo}</div>
              <div style={{ textAlign:'right' }}>
                <div style={{ fontSize:'0.72rem', fontFamily:"'Space Mono',monospace", color:'var(--accent)', fontWeight:700 }}>★ {c.rating}</div>
                <div style={{ fontSize:'0.7rem', color:'var(--muted)', fontFamily:"'Space Mono',monospace", marginTop:2 }}>{c.count} open roles</div>
              </div>
            </div>
            <div style={{ fontFamily:"'Clash Display',sans-serif", fontSize:'1.05rem', fontWeight:700, marginBottom:4 }}>{c.name}</div>
            <div style={{ fontSize:'0.78rem', color:'var(--muted)', fontFamily:"'Space Mono',monospace", marginBottom:'0.75rem' }}>{c.industry} · {c.hq}</div>
            <div style={{ fontSize:'0.82rem', color:'var(--muted)', lineHeight:1.6, marginBottom:'1rem' }}>{c.desc.substring(0,100)}...</div>
            {/* Tags */}
            <div style={{ display:'flex', gap:6, flexWrap:'wrap', marginBottom:'1rem' }}>
              {c.tags.map(t=>(
                <span key={t} style={{ padding:'0.2rem 0.65rem', background:'var(--surface2)', border:'1px solid var(--border)', borderRadius:6, fontSize:'0.7rem', color:'var(--muted)', fontFamily:"'Space Mono',monospace" }}>{t}</span>
              ))}
            </div>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', paddingTop:'0.75rem', borderTop:'1px solid var(--border)' }}>
              <span style={{ fontSize:'0.75rem', color:'var(--muted)', fontFamily:"'Space Mono',monospace" }}>Est. {c.founded} · {c.size} emp.</span>
              <span style={{ fontSize:'0.78rem', color: selected===c.name ? 'var(--accent3)' : 'var(--accent)', fontWeight:600 }}>{selected===c.name ? '▲ Close' : 'View Details →'}</span>
            </div>

            {/* Expanded Detail Panel */}
            {selected === c.name && (
              <div style={{ marginTop:'1.25rem', paddingTop:'1.25rem', borderTop:'1px solid var(--border)', animation:'slideDown .25s ease' }}>
                <p style={{ fontSize:'0.85rem', color:'var(--muted)', lineHeight:1.7, marginBottom:'1.25rem' }}>{c.desc}</p>
                <div style={{ marginBottom:'1.25rem' }}>
                  <div style={{ fontSize:'0.72rem', fontFamily:"'Space Mono',monospace", color:'var(--accent)', textTransform:'uppercase', letterSpacing:1, marginBottom:8 }}>Open Roles</div>
                  <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
                    {c.roles.map(r=>(
                      <div key={r} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'0.5rem 0.75rem', background:'var(--surface2)', borderRadius:8, border:'1px solid var(--border)' }}>
                        <span style={{ fontSize:'0.82rem', fontWeight:600 }}>{r}</span>
                        <span style={{ fontSize:'0.7rem', color:'var(--accent)', fontFamily:"'Space Mono',monospace" }}>Apply →</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize:'0.72rem', fontFamily:"'Space Mono',monospace", color:'var(--accent2)', textTransform:'uppercase', letterSpacing:1, marginBottom:8 }}>Perks & Benefits</div>
                  <div style={{ display:'flex', gap:6, flexWrap:'wrap' }}>
                    {c.perks.map(p=>(
                      <span key={p} style={{ padding:'0.25rem 0.75rem', background:'rgba(124,92,252,0.1)', border:'1px solid rgba(124,92,252,0.25)', borderRadius:50, fontSize:'0.72rem', color:'#7c5cfc', fontFamily:"'Space Mono',monospace" }}>✓ {p}</span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign:'center', padding:'4rem', color:'var(--muted)' }}>
          <div style={{ fontSize:'2.5rem', marginBottom:12 }}>🔍</div>
          <div style={{ fontFamily:"'Clash Display',sans-serif", fontSize:'1.2rem', color:'var(--text)', marginBottom:8 }}>No companies found</div>
          <div>Try a different search or filter.</div>
        </div>
      )}
    </div>
  );
}

// ─── RESOURCES PAGE ───────────────────────────────────────────────────────────
function ResourcesPage() {
  const [activeTab, setActiveTab] = useState('roadmaps');

  const roadmaps = [
    { icon:'🌐', title:'Frontend Developer', steps:['HTML & CSS Basics','JavaScript ES6+','React / Vue / Angular','TypeScript','REST APIs & GraphQL','Testing & CI/CD','Portfolio Projects'], time:'6–8 months', level:'Beginner → Mid', color:'rgba(0,229,195,0.12)', accent:'#00e5c3' },
    { icon:'⚙️', title:'Backend Developer', steps:['Python or Java / Node.js','Databases: SQL + NoSQL','REST API Design','Authentication & JWT','Docker & Kubernetes','System Design Basics','Cloud (AWS/GCP)'], time:'8–10 months', level:'Beginner → Mid', color:'rgba(124,92,252,0.12)', accent:'#7c5cfc' },
    { icon:'☁️', title:'DevOps / Cloud Engineer', steps:['Linux & Shell Scripting','Git & Version Control','Docker & Containers','CI/CD Pipelines','Kubernetes Basics','AWS / Azure / GCP','Monitoring & Logging'], time:'9–12 months', level:'Intermediate', color:'rgba(255,107,107,0.1)', accent:'#ff6b6b' },
    { icon:'📊', title:'Data Science / ML', steps:['Python + NumPy / Pandas','Statistics & Probability','Data Viz (Matplotlib, Seaborn)','Machine Learning (scikit-learn)','SQL & Big Data','Deep Learning (TensorFlow/PyTorch)','Kaggle Projects'], time:'10–14 months', level:'Intermediate → Advanced', color:'rgba(255,200,100,0.1)', accent:'#ffc864' },
  ];

  const interviewPrep = [
    { cat:'DSA Essentials', icon:'🧠', count:'320+ problems', items:['Arrays & Strings','Linked Lists & Trees','Graphs & DP','Sorting & Searching','Recursion & Backtracking'] },
    { cat:'System Design', icon:'🏗️', count:'40+ case studies', items:['Design URL Shortener','Build Swiggy / Zomato','WhatsApp Architecture','YouTube at Scale','Parking Lot System'] },
    { cat:'HR & Soft Skills', icon:'🎤', count:'150+ questions', items:['Tell me about yourself','Why this company?','Conflict resolution','Leadership stories','Salary negotiation'] },
    { cat:'Company-Specific', icon:'🏢', count:'25 companies', items:['Razorpay DSA patterns','Infosys TQ exam prep','TCS NQT guide','Swiggy ML round','Freshworks coding style'] },
  ];

  const resumeTips = [
    { tip:'Use a single-column ATS-friendly layout', why:'Many Indian companies use ATS software — avoid tables, columns, and images that confuse parsers.' },
    { tip:'Quantify every achievement', why:'"Improved API response time by 40%" beats "improved performance" every single time.' },
    { tip:'Lead with a strong project section', why:'For freshers, projects speak louder than GPA. Put them above education.' },
    { tip:'Tailor your skills to the JD', why:'Mirror the keywords from the job description to pass ATS filters automatically.' },
    { tip:'Keep it to 1 page (fresher)', why:'Recruiters spend ~6 seconds on a resume. One page forces clarity and impact.' },
    { tip:'Link your GitHub & LinkedIn', why:'Active profiles with pinned repos and recommendations can be the deciding factor.' },
  ];

  const templates = [
    { name:'Fresher Tech Resume', desc:'Clean single-page template for B.Tech / BCA freshers with a skills-first layout.', tags:['ATS-Friendly','1 Page','Projects Focus'], color:'rgba(0,229,195,0.08)' },
    { name:'Internship Seeker', desc:'Compact, punchy template highlighting coursework, certifications, and side projects.', tags:['Internship','2-Column','Bold Header'], color:'rgba(124,92,252,0.08)' },
    { name:'Data Science Resume', desc:'Structured template with sections for research, tools, Kaggle rankings, and publications.', tags:['Data Science','Skills Matrix','ATS-Friendly'], color:'rgba(255,200,100,0.07)' },
    { name:'DevOps & Cloud', desc:'Infrastructure-focused template with a certifications bar and tech stack showcase.', tags:['Certifications','Cloud','Dark Header'], color:'rgba(255,107,107,0.07)' },
  ];

  const tabs = [
    { id:'roadmaps', label:'🗺️ Roadmaps' },
    { id:'interview', label:'🎯 Interview Prep' },
    { id:'resume', label:'📄 Resume Help' },
    { id:'portfolio', label:'💼 Portfolio Tips' },
  ];

  return (
    <div style={{ paddingTop:'5rem' }}>
      {/* Header */}
      <div style={{ padding:'4rem 3rem 2rem', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', width:500, height:500, borderRadius:'50%', background:'radial-gradient(circle,rgba(124,92,252,0.08) 0%,transparent 70%)', top:0, right:0, pointerEvents:'none' }}/>
        <div style={{ fontFamily:"'Space Mono',monospace", fontSize:'0.75rem', color:'var(--accent)', textTransform:'uppercase', letterSpacing:2, marginBottom:8 }}>// Learning & Growth</div>
        <h1 style={{ fontFamily:"'Clash Display',sans-serif", fontSize:'clamp(2rem,4vw,3.5rem)', fontWeight:700, letterSpacing:-1.5, marginBottom:8 }}>Career <span style={{ color:'var(--accent)' }}>Resources</span></h1>
        <p style={{ color:'var(--muted)', fontSize:'1rem', lineHeight:1.6, maxWidth:600 }}>Everything you need to go from learning to landing your first tech role — roadmaps, prep guides, portfolio tips and more.</p>
      </div>

      {/* Tabs */}
      <div style={{ padding:'0 3rem 2rem', display:'flex', gap:8, flexWrap:'wrap' }}>
        {tabs.map(t=>(
          <button key={t.id} onClick={()=>setActiveTab(t.id)} style={{ padding:'0.55rem 1.25rem', borderRadius:50, fontSize:'0.85rem', fontWeight:600, cursor:'pointer', border:`1px solid ${activeTab===t.id ? 'var(--accent)' : 'var(--border)'}`, background: activeTab===t.id ? 'rgba(0,229,195,0.15)' : 'transparent', color: activeTab===t.id ? 'var(--accent)' : 'var(--muted)', fontFamily:"'Syne',sans-serif", transition:'all .2s' }}>{t.label}</button>
        ))}
      </div>

      <div style={{ padding:'0 3rem 5rem' }}>

        {/* ── ROADMAPS ── */}
        {activeTab === 'roadmaps' && (
          <div>
            <p style={{ color:'var(--muted)', marginBottom:'2rem', fontSize:'0.9rem', lineHeight:1.7 }}>Step-by-step learning paths curated for Indian tech students. Pick a role, follow the path, and start building.</p>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(320px,1fr))', gap:'1.5rem' }}>
              {roadmaps.map(r=>(
                <div key={r.title} style={{ background:'var(--card)', border:'1px solid var(--border)', borderRadius:16, padding:'1.75rem', transition:'all .25s' }}
                  onMouseEnter={e=>{ e.currentTarget.style.borderColor=r.accent; e.currentTarget.style.transform='translateY(-3px)'; }}
                  onMouseLeave={e=>{ e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.transform=''; }}>
                  <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'1.25rem' }}>
                    <div style={{ width:52, height:52, borderRadius:14, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.5rem', background:r.color }}>{r.icon}</div>
                    <div style={{ textAlign:'right' }}>
                      <div style={{ fontSize:'0.72rem', color:r.accent, fontFamily:"'Space Mono',monospace", fontWeight:700 }}>{r.time}</div>
                      <div style={{ fontSize:'0.7rem', color:'var(--muted)', fontFamily:"'Space Mono',monospace", marginTop:2 }}>{r.level}</div>
                    </div>
                  </div>
                  <div style={{ fontFamily:"'Clash Display',sans-serif", fontSize:'1.15rem', fontWeight:700, marginBottom:'1.25rem' }}>{r.title}</div>
                  <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
                    {r.steps.map((s,i)=>(
                      <div key={s} style={{ display:'flex', alignItems:'center', gap:10 }}>
                        <div style={{ width:22, height:22, borderRadius:'50%', background:r.color, border:`1px solid ${r.accent}`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.65rem', color:r.accent, fontFamily:"'Space Mono',monospace", fontWeight:700, flexShrink:0 }}>{i+1}</div>
                        <span style={{ fontSize:'0.83rem', color:'var(--muted)' }}>{s}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ marginTop:'1.5rem', paddingTop:'1rem', borderTop:'1px solid var(--border)' }}>
                    <button style={{ background:r.color, border:`1px solid ${r.accent}`, borderRadius:8, padding:'0.5rem 1.25rem', color:r.accent, fontSize:'0.82rem', fontWeight:700, cursor:'pointer', fontFamily:"'Syne',sans-serif" }}>Start This Path →</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── INTERVIEW PREP ── */}
        {activeTab === 'interview' && (
          <div>
            <p style={{ color:'var(--muted)', marginBottom:'2rem', fontSize:'0.9rem', lineHeight:1.7 }}>800+ curated problems, company-specific guides and HR question banks — everything for your next interview.</p>
            {/* Stats */}
            <div style={{ display:'flex', gap:12, flexWrap:'wrap', marginBottom:'2rem' }}>
              {[['800+','Practice Problems'],['25','Company Guides'],['150+','HR Questions'],['40+','System Design Cases']].map(([n,l])=>(
                <div key={l} style={{ background:'var(--card)', border:'1px solid var(--border)', borderRadius:12, padding:'1rem 1.5rem', textAlign:'center' }}>
                  <div style={{ fontFamily:"'Clash Display',sans-serif", fontSize:'1.5rem', fontWeight:700, color:'var(--accent)' }}>{n}</div>
                  <div style={{ fontSize:'0.75rem', color:'var(--muted)', fontFamily:"'Space Mono',monospace", marginTop:2 }}>{l}</div>
                </div>
              ))}
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(300px,1fr))', gap:'1.25rem' }}>
              {interviewPrep.map(p=>(
                <div key={p.cat} style={{ background:'var(--card)', border:'1px solid var(--border)', borderRadius:16, padding:'1.5rem', transition:'all .25s' }}
                  onMouseEnter={e=>{ e.currentTarget.style.borderColor='var(--accent2)'; e.currentTarget.style.transform='translateY(-3px)'; }}
                  onMouseLeave={e=>{ e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.transform=''; }}>
                  <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'1rem' }}>
                    <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                      <span style={{ fontSize:'1.5rem' }}>{p.icon}</span>
                      <div style={{ fontFamily:"'Clash Display',sans-serif", fontSize:'1rem', fontWeight:700 }}>{p.cat}</div>
                    </div>
                    <span style={{ fontSize:'0.7rem', color:'var(--accent2)', fontFamily:"'Space Mono',monospace", background:'rgba(124,92,252,0.1)', border:'1px solid rgba(124,92,252,0.25)', borderRadius:6, padding:'0.2rem 0.6rem' }}>{p.count}</span>
                  </div>
                  <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
                    {p.items.map(item=>(
                      <div key={item} style={{ display:'flex', alignItems:'center', gap:8, padding:'0.4rem 0.7rem', background:'var(--surface2)', borderRadius:8, fontSize:'0.82rem', color:'var(--muted)', cursor:'pointer', transition:'all .2s' }}
                        onMouseEnter={e=>{ e.currentTarget.style.color='var(--text)'; e.currentTarget.style.borderLeft='2px solid var(--accent)'; }}
                        onMouseLeave={e=>{ e.currentTarget.style.color='var(--muted)'; e.currentTarget.style.borderLeft=''; }}>
                        <span style={{ color:'var(--accent)', fontWeight:700, flexShrink:0 }}>›</span> {item}
                      </div>
                    ))}
                  </div>
                  <button style={{ marginTop:'1rem', width:'100%', background:'transparent', border:'1px solid var(--border)', borderRadius:8, padding:'0.5rem', color:'var(--muted)', fontSize:'0.8rem', cursor:'pointer', fontFamily:"'Syne',sans-serif", fontWeight:600, transition:'all .2s' }}
                    onMouseEnter={e=>{ e.currentTarget.style.borderColor='var(--accent2)'; e.currentTarget.style.color='var(--accent2)'; }}
                    onMouseLeave={e=>{ e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.color='var(--muted)'; }}>
                    Explore All →
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── RESUME HELP ── */}
        {activeTab === 'resume' && (
          <div>
            <p style={{ color:'var(--muted)', marginBottom:'2rem', fontSize:'0.9rem', lineHeight:1.7 }}>ATS-optimized templates and expert tips to help your resume stand out in India's competitive tech job market.</p>
            {/* Templates */}
            <div style={{ marginBottom:'3rem' }}>
              <div style={{ fontFamily:"'Space Mono',monospace", fontSize:'0.72rem', color:'var(--accent)', textTransform:'uppercase', letterSpacing:2, marginBottom:'1rem' }}>// Resume Templates</div>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))', gap:'1.25rem' }}>
                {templates.map(t=>(
                  <div key={t.name} style={{ background:'var(--card)', border:'1px solid var(--border)', borderRadius:16, padding:'1.5rem', transition:'all .25s', cursor:'pointer' }}
                    onMouseEnter={e=>{ e.currentTarget.style.borderColor='var(--accent)'; e.currentTarget.style.transform='translateY(-3px)'; }}
                    onMouseLeave={e=>{ e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.transform=''; }}>
                    <div style={{ width:48, height:60, borderRadius:8, background:t.color, border:'1px solid var(--border)', display:'flex', alignItems:'center', justifyContent:'center', marginBottom:'1rem', fontSize:'1.4rem' }}>📄</div>
                    <div style={{ fontFamily:"'Clash Display',sans-serif", fontSize:'1rem', fontWeight:700, marginBottom:6 }}>{t.name}</div>
                    <div style={{ fontSize:'0.82rem', color:'var(--muted)', lineHeight:1.6, marginBottom:'1rem' }}>{t.desc}</div>
                    <div style={{ display:'flex', gap:6, flexWrap:'wrap', marginBottom:'1rem' }}>
                      {t.tags.map(tag=><span key={tag} style={{ padding:'0.2rem 0.6rem', background:'var(--surface2)', border:'1px solid var(--border)', borderRadius:6, fontSize:'0.68rem', color:'var(--muted)', fontFamily:"'Space Mono',monospace" }}>{tag}</span>)}
                    </div>
                    <button style={{ width:'100%', background:'var(--accent)', border:'none', borderRadius:8, padding:'0.5rem', color:'#0a0a0f', fontSize:'0.82rem', fontWeight:700, cursor:'pointer', fontFamily:"'Syne',sans-serif" }}>Download Free →</button>
                  </div>
                ))}
              </div>
            </div>
            {/* Tips */}
            <div>
              <div style={{ fontFamily:"'Space Mono',monospace", fontSize:'0.72rem', color:'var(--accent2)', textTransform:'uppercase', letterSpacing:2, marginBottom:'1rem' }}>// Expert Tips</div>
              <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
                {resumeTips.map((t,i)=>(
                  <div key={i} style={{ background:'var(--card)', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem 1.5rem', display:'flex', gap:16, alignItems:'flex-start' }}>
                    <div style={{ width:32, height:32, borderRadius:'50%', background:'rgba(124,92,252,0.15)', border:'1px solid rgba(124,92,252,0.3)', display:'flex', alignItems:'center', justifyContent:'center', color:'#7c5cfc', fontFamily:"'Clash Display',sans-serif", fontWeight:700, fontSize:'0.9rem', flexShrink:0 }}>{i+1}</div>
                    <div>
                      <div style={{ fontWeight:700, fontSize:'0.9rem', marginBottom:4 }}>{t.tip}</div>
                      <div style={{ fontSize:'0.82rem', color:'var(--muted)', lineHeight:1.6 }}>{t.why}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── PORTFOLIO TIPS ── */}
        {activeTab === 'portfolio' && (
          <div>
            <p style={{ color:'var(--muted)', marginBottom:'2rem', fontSize:'0.9rem', lineHeight:1.7 }}>A strong portfolio can get you shortlisted even without prior experience. Here's how to build one that recruiters love.</p>
            {/* Key principles */}
            <div style={{ marginBottom:'3rem' }}>
              <div style={{ fontFamily:"'Space Mono',monospace", fontSize:'0.72rem', color:'var(--accent)', textTransform:'uppercase', letterSpacing:2, marginBottom:'1rem' }}>// Portfolio Essentials</div>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(300px,1fr))', gap:'1.25rem' }}>
                {[
                  { icon:'🔗', title:'Live Deployments', desc:'Deploy every project — Vercel, Netlify, Railway. Recruiters want to click and see, not clone and run.', color:'rgba(0,229,195,0.1)', accent:'#00e5c3' },
                  { icon:'📖', title:'Clean READMEs', desc:'Write READMEs with screenshots, tech stack, setup steps and features. This shows communication skills.', color:'rgba(124,92,252,0.1)', accent:'#7c5cfc' },
                  { icon:'📈', title:'Show Impact', desc:'Add metrics wherever possible — "Reduced load time by 60%", "Handles 1000+ req/sec". Numbers win.', color:'rgba(255,200,100,0.1)', accent:'#ffc864' },
                  { icon:'🧩', title:'Varied Project Types', desc:'Mix a full-stack app, an API project, a data visualization, and a CLI tool to show breadth.', color:'rgba(255,107,107,0.1)', accent:'#ff6b6b' },
                  { icon:'⭐', title:'3–5 Pinned Repos', desc:'Pin your best 3–5 GitHub repos. Recruiters check GitHub — make the landing page count.', color:'rgba(0,229,195,0.1)', accent:'#00e5c3' },
                  { icon:'🎨', title:'Personal Website', desc:'Build a simple portfolio site (even a single page). It shows initiative and frontend skills simultaneously.', color:'rgba(124,92,252,0.1)', accent:'#7c5cfc' },
                ].map(p=>(
                  <div key={p.title} style={{ background:'var(--card)', border:'1px solid var(--border)', borderRadius:16, padding:'1.5rem', transition:'all .25s' }}
                    onMouseEnter={e=>{ e.currentTarget.style.borderColor=p.accent; e.currentTarget.style.transform='translateY(-3px)'; }}
                    onMouseLeave={e=>{ e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.transform=''; }}>
                    <div style={{ width:48, height:48, borderRadius:12, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.4rem', background:p.color, marginBottom:'1rem' }}>{p.icon}</div>
                    <div style={{ fontFamily:"'Clash Display',sans-serif", fontSize:'1rem', fontWeight:700, marginBottom:6 }}>{p.title}</div>
                    <div style={{ fontSize:'0.85rem', color:'var(--muted)', lineHeight:1.65 }}>{p.desc}</div>
                  </div>
                ))}
              </div>
            </div>
            {/* Project ideas */}
            <div>
              <div style={{ fontFamily:"'Space Mono',monospace", fontSize:'0.72rem', color:'var(--accent2)', textTransform:'uppercase', letterSpacing:2, marginBottom:'1rem' }}>// Project Ideas to Build</div>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))', gap:10 }}>
                {['Job Board Clone (like this one!)','Real-time Chat App with WebSockets','Budget Tracker with Charts','Weather App with OpenWeatherMap API','Movie Recommendation Engine (ML)','Personal Finance Dashboard','E-commerce Cart with Razorpay','URL Shortener with Analytics','Quiz App with Timer & Leaderboard','Blog Platform with CMS'].map(idea=>(
                  <div key={idea} style={{ background:'var(--card)', border:'1px solid var(--border)', borderRadius:10, padding:'0.85rem 1.1rem', display:'flex', gap:10, alignItems:'center', fontSize:'0.83rem', color:'var(--muted)', cursor:'pointer', transition:'all .2s' }}
                    onMouseEnter={e=>{ e.currentTarget.style.borderColor='var(--accent)'; e.currentTarget.style.color='var(--text)'; }}
                    onMouseLeave={e=>{ e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.color='var(--muted)'; }}>
                    <span style={{ color:'var(--accent)', fontWeight:700 }}>→</span> {idea}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── DASHBOARD ────────────────────────────────────────────────────────────────
function DashboardPage({ user, appliedIds, savedIds, onNav }) {
  const appliedJobs = ALL_JOBS.filter(j => appliedIds.includes(j.id));
  const savedJobs   = ALL_JOBS.filter(j => savedIds.includes(j.id));
  const [tab, setTab] = useState('overview');

  const typeLabels = { student:'🎓 Student Account', employer:'🏢 Employer Account', college:'🏫 College Account' };

  const statRows = {
    student: [
      { num: appliedIds.length, label:'Applications Sent' },
      { num: savedIds.length,   label:'Saved Jobs'        },
      { num: '85%',             label:'Profile Complete'  },
    ],
    employer: [{ num:0,label:'Jobs Posted'},{num:0,label:'Applications Received'},{num:0,label:'Shortlisted'},{num:0,label:'Hired'}],
    college:  [{ num:0,label:'Students Registered'},{num:0,label:'Placed'},{num:0,label:'Placement Rate'},{num:0,label:'Partner Companies'}],
  };
  const stats = statRows[user.type] || statRows.student;

  return (
    <div style={{ paddingTop:'5rem', padding:'6rem 3rem 3rem' }}>
      {/* Header */}
      <div style={{ display:'flex', alignItems:'center', gap:20, marginBottom:'2rem', flexWrap:'wrap' }}>
        <div style={{ width:64, height:64, borderRadius:'50%', background:'linear-gradient(135deg,var(--accent2),var(--accent))', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:"'Clash Display',sans-serif", fontSize:'1.8rem', fontWeight:700, color:'#0a0a0f' }}>{user.avatar}</div>
        <div>
          <h1 style={{ fontFamily:"'Clash Display',sans-serif", fontSize:'2rem', fontWeight:700, letterSpacing:-1 }}>Hey, {user.name.split(' ')[0]} 👋</h1>
          <div style={{ color:'var(--muted)', fontSize:'0.88rem' }}>{user.email} · {typeLabels[user.type] || '🎓 Student Account'}</div>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(160px,1fr))', gap:16, marginBottom:'2rem' }}>
        {stats.map(s=>(
          <div key={s.label} style={{ background:'var(--card)', border:'1px solid var(--border)', borderRadius:16, padding:'1.5rem', textAlign:'center' }}>
            <div style={{ fontFamily:"'Clash Display',sans-serif", fontSize:'2rem', fontWeight:700, color:'var(--accent)', marginBottom:4 }}>{s.num}</div>
            <div style={{ fontSize:'0.8rem', color:'var(--muted)', fontFamily:"'Space Mono',monospace" }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display:'flex', gap:8, marginBottom:'1.5rem', flexWrap:'wrap' }}>
        {['overview','applications','saved','credentials'].map(t=>(
          <button key={t} onClick={()=>setTab(t)} style={{ padding:'0.45rem 1.1rem', borderRadius:50, fontSize:'0.82rem', fontWeight:600, cursor:'pointer', border:`1px solid ${tab===t ? 'var(--accent)' : 'var(--border)'}`, background: tab===t ? 'var(--accent)' : 'transparent', color: tab===t ? '#0a0a0f' : 'var(--muted)', fontFamily:"'Syne',sans-serif", textTransform:'capitalize' }}>{t}</button>
        ))}
      </div>

      {tab === 'overview' && (
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))', gap:20 }}>
          <div style={{ background:'var(--card)', border:'1px solid var(--border)', borderRadius:16, padding:'1.5rem' }}>
            <h3 style={{ fontFamily:"'Clash Display',sans-serif", marginBottom:'1rem' }}>{typeLabels[user.type] || '🎓 Student Profile'}</h3>
            {[['Full Name',user.name],['Email',user.email],[user.type==='student' ? 'College' : user.type==='employer' ? 'Company' : 'Institute', user.extra || 'Not specified'],['Account Type', user.type]].map(([l,v])=>(
              <div key={l} style={{ display:'flex', justifyContent:'space-between', padding:'0.6rem 0', borderBottom:'1px solid var(--border)' }}>
                <span style={{ fontSize:'0.82rem', color:'var(--muted)', fontFamily:"'Space Mono',monospace" }}>{l}</span>
                <span style={{ fontSize:'0.85rem', fontWeight:600 }}>{v}</span>
              </div>
            ))}
          </div>
          <div style={{ background:'var(--card)', border:'1px solid var(--border)', borderRadius:16, padding:'1.5rem' }}>
            <h3 style={{ fontFamily:"'Clash Display',sans-serif", marginBottom:'1rem' }}>📊 Quick Stats</h3>
            <div style={{ fontSize:'0.9rem', color:'var(--muted)', lineHeight:2 }}>
              <div>✅ <strong style={{ color:'var(--text)' }}>{appliedIds.length}</strong> jobs/internships applied</div>
              <div>🔖 <strong style={{ color:'var(--text)' }}>{savedIds.length}</strong> jobs saved</div>
              <div>📅 Member since March 2026</div>
            </div>
            <div style={{ marginTop:'1rem', display:'flex', gap:8 }}>
              <Btn variant="primary" size="" onClick={()=>{}}>Browse Jobs →</Btn>
            </div>
          </div>
        </div>
      )}

      {tab === 'applications' && (
        <div>
          <h3 style={{ fontFamily:"'Clash Display',sans-serif", marginBottom:'1rem' }}>Applied Jobs & Internships ({appliedJobs.length})</h3>
          {appliedJobs.length === 0 ? (
            <div style={{ background:'var(--card)', border:'1px solid var(--border)', borderRadius:16, padding:'3rem', textAlign:'center', color:'var(--muted)' }}>
              <div style={{ fontSize:'2.5rem', marginBottom:12 }}>📋</div>
              <div style={{ fontFamily:"'Clash Display',sans-serif", fontSize:'1.2rem', marginBottom:8, color:'var(--text)' }}>No applications yet</div>
              <div style={{ marginBottom:'1.5rem' }}>Start applying to jobs and internships to track them here.</div>
              <Btn onClick={()=>onNav('jobs')}>Browse Jobs →</Btn>
            </div>
          ) : (
            <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
              {appliedJobs.map(j=>(
                <div key={j.id} style={{ background:'var(--card)', border:'1px solid rgba(0,229,195,0.3)', borderRadius:12, padding:'1rem 1.5rem', display:'flex', alignItems:'center', gap:16, flexWrap:'wrap' }}>
                  <span style={{ fontSize:'1.5rem' }}>{j.logo}</span>
                  <div style={{ flex:1 }}>
                    <div style={{ fontWeight:700 }}>{j.title}</div>
                    <div style={{ fontSize:'0.82rem', color:'var(--muted)' }}>{j.company} · {j.location}</div>
                  </div>
                  <div style={{ display:'flex', gap:8, alignItems:'center' }}>
                    <span style={{ fontWeight:700, color:'var(--accent)', fontFamily:"'Clash Display',sans-serif" }}>{j.salary}</span>
                    <span style={{ background:'rgba(0,229,195,0.15)', border:'1px solid rgba(0,229,195,0.3)', borderRadius:20, padding:'3px 12px', fontSize:'0.72rem', color:'var(--accent)', fontFamily:"'Space Mono',monospace" }}>✓ Applied</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === 'saved' && (
        <div>
          <h3 style={{ fontFamily:"'Clash Display',sans-serif", marginBottom:'1rem' }}>Saved Jobs ({savedJobs.length})</h3>
          {savedJobs.length === 0 ? (
            <div style={{ background:'var(--card)', border:'1px solid var(--border)', borderRadius:16, padding:'3rem', textAlign:'center', color:'var(--muted)' }}>
              <div style={{ fontSize:'2.5rem', marginBottom:12 }}>🔖</div>
              <div style={{ fontFamily:"'Clash Display',sans-serif", fontSize:'1.2rem', marginBottom:8, color:'var(--text)' }}>No saved jobs yet</div>
              <div style={{ marginBottom:'1.5rem' }}>Click the ♡ Save button on any job card to save it here.</div>
              <Btn onClick={()=>onNav('jobs')}>Browse Jobs →</Btn>
            </div>
          ) : (
            <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
              {savedJobs.map(j=>(
                <div key={j.id} style={{ background:'var(--card)', border:'1px solid var(--border)', borderRadius:12, padding:'1rem 1.5rem', display:'flex', alignItems:'center', gap:16, flexWrap:'wrap' }}>
                  <span style={{ fontSize:'1.5rem' }}>{j.logo}</span>
                  <div style={{ flex:1 }}>
                    <div style={{ fontWeight:700 }}>{j.title}</div>
                    <div style={{ fontSize:'0.82rem', color:'var(--muted)' }}>{j.company} · {j.location}</div>
                  </div>
                  <div style={{ display:'flex', gap:8, alignItems:'center' }}>
                    <span style={{ fontWeight:700, color:'var(--accent)', fontFamily:"'Clash Display',sans-serif" }}>{j.salary}</span>
                    {j.badges.map(b=><BadgeTag key={b} type={b}/>)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === 'credentials' && (
        <div style={{ background:'var(--card)', border:'1px solid var(--border)', borderRadius:16, padding:'1.5rem', maxWidth:540 }}>
          <h3 style={{ fontFamily:"'Clash Display',sans-serif", marginBottom:'1rem' }}>🔐 Account Credentials</h3>
          {[['Email',user.email],['Password','••••••••'],['Account Type', typeLabels[user.type]||'Student']].map(([l,v])=>(
            <div key={l} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'0.75rem 0', borderBottom:'1px solid var(--border)' }}>
              <span style={{ fontSize:'0.82rem', color:'var(--muted)', fontFamily:"'Space Mono',monospace" }}>{l}</span>
              <span style={{ fontSize:'0.88rem', fontWeight:600, background:'var(--surface2)', padding:'0.25rem 0.75rem', borderRadius:6 }}>{v}</span>
            </div>
          ))}
          <div style={{ marginTop:'1rem', padding:'0.75rem 1rem', background:'rgba(0,229,195,0.06)', border:'1px solid rgba(0,229,195,0.2)', borderRadius:10, fontSize:'0.82rem', color:'var(--muted)' }}>
            🔒 Your credentials are stored securely in your browser. Sign up creates a persistent account.
          </div>
        </div>
      )}
    </div>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer({ onNav }) {
  return (
    <footer style={{ background:'var(--surface)', borderTop:'1px solid var(--border)', padding:'3rem', marginTop:'2rem' }}>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(160px,1fr))', gap:'2rem', marginBottom:'2rem' }}>
        <div>
          <div style={{ fontFamily:"'Clash Display',sans-serif", fontSize:'1.3rem', fontWeight:700, marginBottom:12, cursor:'pointer' }} onClick={()=>onNav('home')}>Tech<span style={{ color:'var(--accent)' }}>Bridge</span></div>
          <p style={{ color:'var(--muted)', fontSize:'0.85rem', lineHeight:1.6 }}>The platform built exclusively for technical education students and graduates across India.</p>
        </div>
        {[['For Students',[['Browse Jobs','jobs'],['Find Internships','internships'],['Resources','resources']]],['For Employers',[['Post a Job','companies'],['Talent Search','companies']]],['Company',[['About Us','home'],['Contact','home']]]].map(([h,links])=>(
          <div key={h}>
            <h4 style={{ fontWeight:700, marginBottom:12, fontSize:'0.9rem' }}>{h}</h4>
            {links.map(([l,p])=><div key={l} onClick={()=>onNav(p)} style={{ color:'var(--muted)', fontSize:'0.85rem', cursor:'pointer', marginBottom:8, transition:'color .2s' }} onMouseEnter={e=>e.target.style.color='var(--accent)'} onMouseLeave={e=>e.target.style.color='var(--muted)'}>{l}</div>)}
          </div>
        ))}
      </div>
      <div style={{ borderTop:'1px solid var(--border)', paddingTop:'1.5rem', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:12 }}>
        <p style={{ color:'var(--muted)', fontSize:'0.82rem' }}>© 2026 TechBridge. All rights reserved.</p>
        <div style={{ display:'flex', gap:8 }}>
          {['in','𝕏','gh','yt'].map(s=><div key={s} style={{ width:32, height:32, borderRadius:'50%', background:'var(--surface2)', border:'1px solid var(--border)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.78rem', cursor:'pointer', color:'var(--muted)', fontWeight:700 }}>{s}</div>)}
        </div>
      </div>
    </footer>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage]       = useState('home');
  const [user, setUser]       = useState(() => LS.get('tb_session', null));
  const [loginOpen, setLogin] = useState(false);
  const [signupOpen, setSignup] = useState(false);
  const [toast, setToast]     = useState(null);
  const [toastTimer, setToastTimer] = useState(null);

  // Per-user applied & saved — stored in localStorage keyed by email
  const [appliedIds, setAppliedIds] = useState(() => {
    const s = LS.get('tb_session', null);
    if (!s) return [];
    const u = LS.get('tb_users', {})[s.email];
    return u ? (u.applications || []) : [];
  });
  const [savedIds, setSavedIds] = useState(() => {
    const s = LS.get('tb_session', null);
    if (!s) return [];
    const u = LS.get('tb_users', {})[s.email];
    return u ? (u.saved || []) : [];
  });

  const showToast = useCallback((icon, msg, sub) => {
    setToast({ icon, msg, sub });
    clearTimeout(toastTimer);
    const t = setTimeout(() => setToast(null), 3500);
    setToastTimer(t);
  }, [toastTimer]);

  const persistUser = (email, updates) => {
    const users = LS.get('tb_users', {});
    if (users[email]) { Object.assign(users[email], updates); LS.set('tb_users', users); }
  };

  const handleLogin = (u) => {
    setUser(u);
    LS.set('tb_session', u);
    const apps = u.applications || [];
    const svd  = u.saved || [];
    setAppliedIds(apps);
    setSavedIds(svd);
    setTimeout(() => setPage('dashboard'), 300);
  };

  const handleLogout = () => {
    setUser(null);
    LS.set('tb_session', null);
    setAppliedIds([]);
    setSavedIds([]);
    setPage('home');
    showToast('👋', 'Logged out', 'See you again soon!');
  };

  const handleApply = (job) => {
    if (!user) { setLogin(true); return; }
    if (appliedIds.includes(job.id)) { showToast('ℹ️', 'Already applied', `You already applied for ${job.title}`); return; }
    const next = [...appliedIds, job.id];
    setAppliedIds(next);
    persistUser(user.email, { applications: next });
    showToast('🎉', 'Application Submitted!', `Applied for: ${job.title}`);
  };

  const handleSave = (jobId) => {
    if (!user) { setLogin(true); return; }
    const next = savedIds.includes(jobId) ? savedIds.filter(id=>id!==jobId) : [...savedIds, jobId];
    setSavedIds(next);
    persistUser(user.email, { saved: next });
    showToast(next.includes(jobId) ? '🔖' : '✓', next.includes(jobId) ? 'Job Saved' : 'Job Removed', next.includes(jobId) ? 'View in your dashboard' : 'Removed from saved');
  };

  const nav = (p) => {
    if (p === 'dashboard' && !user) { setLogin(true); return; }
    setPage(p);
    window.scrollTo({ top:0, behavior:'smooth' });
  };

  return (
    <>
      <style>{css}</style>
      <div style={{ minHeight:'100vh', background:'var(--bg)', color:'var(--text)', fontFamily:"'Syne',sans-serif" }}>
        <Navbar page={page} onNav={nav} user={user} onLogin={()=>setLogin(true)} onSignup={()=>setSignup(true)} onLogout={handleLogout}/>

        {page === 'home'        && <HomePage onNav={nav} onApply={handleApply} onSave={handleSave} user={user} appliedIds={appliedIds} savedIds={savedIds}/>}
        {page === 'jobs'        && <JobsPage onApply={handleApply} onSave={handleSave} appliedIds={appliedIds} savedIds={savedIds}/>}
        {page === 'internships' && <InternshipsPage onApply={handleApply} onSave={handleSave} appliedIds={appliedIds} savedIds={savedIds}/>}
        {page === 'companies'   && <CompaniesPage/>}
        {page === 'resources'   && <ResourcesPage/>}
        {page === 'dashboard'   && user && <DashboardPage user={user} appliedIds={appliedIds} savedIds={savedIds} onNav={nav}/>}

        {page !== 'dashboard' && <Footer onNav={nav}/>}

        <LoginModal  open={loginOpen}  onClose={()=>setLogin(false)}  onLogin={handleLogin}  onSwitchSignup={()=>{ setLogin(false); setSignup(true); }} showToast={showToast}/>
        <SignupModal open={signupOpen} onClose={()=>setSignup(false)} onSignup={handleLogin} onSwitchLogin={()=>{ setSignup(false); setLogin(true); }} showToast={showToast}/>
        <Toast toast={toast}/>
      </div>
    </>
  );
}
