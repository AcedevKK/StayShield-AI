import { ChangeEvent, FormEvent, useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  ArrowUpRight as JumpIcon,
  Bell,
  BrainCircuit,
  Building2,
  Calculator,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Copy,
  Droplets,
  FileCheck2,
  FileText,
  Gauge,
  LockKeyhole,
  MapPin,
  MessageCircle,
  Pencil,
  Plus,
  Printer,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  Tag,
  TimerReset,
  Upload,
  WalletCards,
  WandSparkles,
  Wrench,
  X,
  Zap,
} from 'lucide-react';

type ClauseRisk = 'High Risk' | 'Moderate Risk' | 'Safe Clause';
type Photo = { src: string; label: string };
type Clause = {
  id: number;
  title: string;
  original: string;
  plain: string;
  loss: number;
  risk: ClauseRisk;
};
type PersistedState = {
  property: string;
  city: string;
  clauses: Clause[];
  photos: Photo[];
  condition: string;
  category: string;
  location: string;
  note: string;
  checks: boolean[];
  rent: number;
  deposit: number;
  lockIn: number;
  notice: number;
  sensitivity: number;
  toggles: boolean[];
};

const photoDefaults: Photo[] = [
  {
    src: 'https://images.pexels.com/photos/7746090/pexels-photo-7746090.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    label: 'Bathroom pipe',
  },
  {
    src: 'https://images.pexels.com/photos/6782479/pexels-photo-6782479.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    label: 'Bedroom wall',
  },
  {
    src: 'https://images.pexels.com/photos/20725943/pexels-photo-20725943.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    label: 'Study desk',
  },
];

const defaultClauses: Clause[] = [
  {
    id: 1,
    title: 'Lock-in forfeiture',
    original: 'If the occupant vacates before 6 months, the entire security deposit shall be forfeited.',
    plain: 'Leaving early could cost your full deposit, even when the owner finds a replacement.',
    loss: 8500,
    risk: 'High Risk',
  },
  {
    id: 2,
    title: 'Painting & cleaning cut',
    original: 'A mandatory painting and deep cleaning fee of ₹3,500 shall be deducted at exit.',
    plain: 'You pay a fixed exit fee regardless of the room condition or actual cleaning cost.',
    loss: 3500,
    risk: 'High Risk',
  },
  {
    id: 3,
    title: 'Notice period',
    original: 'A written notice of 45 days is required before vacating the premises.',
    plain: 'You may owe another month and a half of rent if you need to move quickly.',
    loss: 4500,
    risk: 'Moderate Risk',
  },
];

const presets: Record<string, Clause[]> = {
  strict: defaultClauses,
  deposit: [
    {
      id: 11,
      title: 'Three-month deposit',
      original: 'The tenant shall deposit an amount equivalent to three months rent as security.',
      plain: '₹30,000 stays blocked upfront, increasing the amount you need to recover later.',
      loss: 30000,
      risk: 'Moderate Risk',
    },
    {
      id: 12,
      title: 'Repair cost shift',
      original: 'All repairs and maintenance within the premises shall be borne by the tenant.',
      plain: 'The owner can try to pass normal appliance and plumbing repairs onto you.',
      loss: 6500,
      risk: 'High Risk',
    },
    {
      id: 13,
      title: 'Unilateral rent hike',
      original: 'The landlord may revise the monthly rent at their discretion during the term.',
      plain: 'Your rent could increase without a clear cap or advance agreement.',
      loss: 24000,
      risk: 'High Risk',
    },
  ],
  fair: [
    {
      id: 21,
      title: 'Normal wear and tear',
      original: 'The deposit shall not be reduced for reasonable wear and tear from ordinary use.',
      plain: 'Everyday marks and ageing should not be treated as damage you must pay for.',
      loss: 0,
      risk: 'Safe Clause',
    },
    {
      id: 22,
      title: 'Thirty-day notice',
      original: 'Either party may end this agreement with 30 days written notice.',
      plain: 'You have a clear, reasonable exit window without a long lock-in penalty.',
      loss: 0,
      risk: 'Safe Clause',
    },
    {
      id: 23,
      title: 'Refund timeline',
      original: 'The security deposit will be returned within 14 days of handover after agreed deductions.',
      plain: 'You have a concrete date for getting your money back after moving out.',
      loss: 0,
      risk: 'Safe Clause',
    },
  ],
};

const checklistItems = [
  'Is the full deposit refund timeline written into the agreement?',
  'Can you get a timestamped inventory and condition checklist?',
  'Which repairs are the owner’s responsibility?',
  'Are all deductions capped and supported with receipts?',
  'Can you confirm the notice period and lock-in in writing?',
];

const initialPersisted: PersistedState = {
  property: 'Sunshine Student PG', city: 'Koramangala, Bengaluru', clauses: defaultClauses, photos: photoDefaults,
  condition: 'Pre-Existing Minor Wear', category: 'Plumbing', location: 'Bathroom', note: 'Please confirm this leak is repaired before handover.', checks: [true, false, true, false, false], rent: 10000, deposit: 20000, lockIn: 6, notice: 45, sensitivity: 45, toggles: [true, false, true, false],
};

const readStored = (): PersistedState => {
  try {
    const stored = window.localStorage.getItem('stayshield-state');
    return stored ? { ...initialPersisted, ...JSON.parse(stored) as Partial<PersistedState> } : initialPersisted;
  } catch {
    return initialPersisted;
  }
};

function App() {
  const [stored] = useState<PersistedState>(readStored);
  const [property, setProperty] = useState(stored.property);
  const [city, setCity] = useState(stored.city);
  const [clauses, setClauses] = useState<Clause[]>(stored.clauses);
  const [photos, setPhotos] = useState<Photo[]>(stored.photos);
  const [activePhoto, setActivePhoto] = useState(0);
  const [condition, setCondition] = useState(stored.condition);
  const [category, setCategory] = useState(stored.category);
  const [location, setLocation] = useState(stored.location);
  const [note, setNote] = useState(stored.note);
  const [checks, setChecks] = useState<boolean[]>(stored.checks);
  const [rent, setRent] = useState(stored.rent);
  const [deposit, setDeposit] = useState(stored.deposit);
  const [lockIn, setLockIn] = useState(stored.lockIn);
  const [notice, setNotice] = useState(stored.notice);
  const [sensitivity, setSensitivity] = useState(stored.sensitivity);
  const [toggles, setToggles] = useState<boolean[]>(stored.toggles);
  const [assistantPrompt, setAssistantPrompt] = useState('');
  const [assistantReply, setAssistantReply] = useState('');
  const [leaseText, setLeaseText] = useState('');
  const [activeRoomTab, setActiveRoomTab] = useState('All rooms');
  const [copied, setCopied] = useState(false);
  const [showCertificate, setShowCertificate] = useState(false);
  const [showPropertyEdit, setShowPropertyEdit] = useState(false);
  const [tone, setTone] = useState('Polite & Friendly');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const state: PersistedState = { property, city, clauses, photos, condition, category, location, note, checks, rent, deposit, lockIn, notice, sensitivity, toggles };
    window.localStorage.setItem('stayshield-state', JSON.stringify(state));
  }, [property, city, clauses, photos, condition, category, location, note, checks, rent, deposit, lockIn, notice, sensitivity, toggles]);

  const totalRisk = useMemo(() => clauses.reduce((sum, clause) => sum + clause.loss, 0), [clauses]);
  const hiddenRisk = toggles.reduce((sum, active, index) => sum + (active ? [3500, 3000, 2500, 1500][index] : 0), 0);
  const atRisk = Math.min(deposit, Math.round(totalRisk * (sensitivity / 100) + hiddenRisk));
  const safeAmount = Math.max(0, deposit - atRisk);
  const score = Math.max(24, Math.min(98, Math.round(100 - (atRisk / Math.max(deposit, 1)) * 56 - lockIn * 2 - (notice > 30 ? 5 : 0) + (checks.filter(Boolean).length * 2))));
  const progress = Math.min(6, photos.length + (checks.filter(Boolean).length > 2 ? 2 : 1));

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  const askAssistant = (event?: FormEvent, promptOverride?: string) => {
    event?.preventDefault();
    const prompt = (promptOverride ?? assistantPrompt).toLowerCase();
    if (prompt.includes('deposit') || prompt.includes('money')) setAssistantReply(`Your current exposure is ₹${atRisk.toLocaleString('en-IN')}. Ask for a written refund date and receipts for every proposed deduction before you transfer anything.`);
    else if (prompt.includes('room') || prompt.includes('problem') || prompt.includes('leak')) setAssistantReply('Document the issue with a wide shot, a close-up, and a timestamp. Add it to the handover note and ask the owner to acknowledge it in writing.');
    else if (prompt.includes('notice') || prompt.includes('lock')) setAssistantReply(`The ${notice}-day notice and ${lockIn}-month lock-in are the clauses most likely to affect your exit. Ask whether the lock-in is waived when a replacement tenant is found.`);
    else setAssistantReply('Start with a timestamped inventory, then confirm deposit, notice period, repairs, and refund terms in writing. Your audit currently flags three items to negotiate.');
    setAssistantPrompt('');
  };

  const loadPreset = (name: string) => {
    setClauses(presets[name]);
    setLeaseText(name === 'strict' ? '6-month lock-in. Mandatory ₹3,500 painting and cleaning cut. 45-day notice. Warden may deduct for any damages.' : name === 'deposit' ? 'Tenant pays three months deposit. All repairs are tenant responsibility. Landlord may revise rent at discretion.' : 'Normal wear and tear is protected. 30-day notice. Deposit returned within 14 days of handover.');
  };

  const analyzeLease = () => {
    if (!leaseText.trim()) return loadPreset('strict');
    const input = leaseText.toLowerCase();
    const next: Clause[] = [];
    if (input.includes('lock') || input.includes('forfeit')) next.push(defaultClauses[0]);
    if (input.includes('paint') || input.includes('clean')) next.push(defaultClauses[1]);
    if (input.includes('notice')) next.push(defaultClauses[2]);
    if (input.includes('wear') || input.includes('refund')) next.push(presets.fair[0], presets.fair[2]);
    setClauses(next.length ? next : defaultClauses);
  };

  const handlePhotos = (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []).slice(0, 5 - photos.length);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => setPhotos((current) => [...current, { src: String(reader.result), label: file.name }].slice(0, 5));
      reader.readAsDataURL(file);
    });
    event.target.value = '';
  };

  const getMessage = useCallback((selectedTone = tone) => {
    const riskLine = clauses.filter((clause) => clause.risk !== 'Safe Clause').map((clause) => `• ${clause.title}: please confirm the exact limit in writing.`).join('\n');
    const issueLine = `${photos.length} photo${photos.length === 1 ? '' : 's'} uploaded, including ${location.toLowerCase()} condition notes (${condition.toLowerCase()}).`;
    if (selectedTone === 'Firm Negotiation') return `Hi, before I pay the token for ${property}, I need these items confirmed and added to the agreement:\n${riskLine}\n• ${issueLine}\n• Please confirm the deposit refund date and repair responsibility. I can proceed once these are documented.`;
    if (selectedTone === 'WhatsApp Proof Record') return `Hi, recording our pre-move-in checks for ${property}:\n${riskLine}\n• ${issueLine}\nPlease reply here confirming the above and the ₹${deposit.toLocaleString('en-IN')} deposit refund terms. Thank you.`;
    return `Hi, I’m excited about ${property}. Before transferring the deposit, could we please confirm:\n${riskLine}\n• ${issueLine}\nIt would help me feel comfortable if the repair and refund terms are added to the agreement. Thank you.`;
  }, [clauses, photos.length, location, condition, property, deposit, tone]);

  useEffect(() => setMessage(getMessage()), [getMessage]);

  const copyMessage = async () => {
    await navigator.clipboard?.writeText(message);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const resetDemo = () => {
    setProperty(initialPersisted.property); setCity(initialPersisted.city); setClauses(initialPersisted.clauses); setPhotos(initialPersisted.photos); setCondition(initialPersisted.condition); setCategory(initialPersisted.category); setLocation(initialPersisted.location); setNote(initialPersisted.note); setChecks(initialPersisted.checks); setRent(initialPersisted.rent); setDeposit(initialPersisted.deposit); setLockIn(initialPersisted.lockIn); setNotice(initialPersisted.notice); setSensitivity(initialPersisted.sensitivity); setToggles(initialPersisted.toggles); setLeaseText('');
  };

  const confidenceTone = (risk: ClauseRisk) => risk === 'High Risk' ? 'risk-high' : risk === 'Moderate Risk' ? 'risk-medium' : 'risk-safe';

  return (
    <div className="app-shell">
      <nav className="topbar">
        <button className="brand" onClick={() => scrollTo('overview')} aria-label="Go to overview">
          <span className="brand-mark"><ShieldCheck size={18} strokeWidth={2.4} /></span>
          <span>Stay<span>Shield</span><small>AI</small></span>
        </button>
        <div className="nav-links">
          <button onClick={() => scrollTo('overview')}>Overview</button>
          <button onClick={() => scrollTo('lease-audit')}>AI Lease Audit</button>
          <button onClick={() => scrollTo('deposit-risk')}>Deposit Risk</button>
          <button onClick={() => scrollTo('room-check')}>Room AI Check</button>
          <button onClick={() => scrollTo('owner-message')}>Owner Messages</button>
        </div>
        <div className="nav-actions">
          <button className="button button-light" onClick={() => loadPreset('strict')}><RotateCcw size={14} /> Load sample case</button>
          <button className="button button-dark" onClick={() => setShowCertificate(true)}><FileCheck2 size={14} /> Export audit PDF</button>
        </div>
        <button className="mobile-bell" aria-label="Notifications"><Bell size={18} /></button>
      </nav>

      <main>
        <section id="overview" className="hero-section content-width">
          <div className="hero-copy">
            <div className="eyebrow"><span className="live-dot" /> PRE-MOVE-IN WORKSPACE</div>
            <h1>Protect your deposit<br /><em>before you move in.</em></h1>
            <p>One calm place to understand your lease, document your room, and keep your deposit protected.</p>
            <div className="property-pill">
              <span className="property-icon"><Building2 size={16} /></span>
              <span><small>ACTIVE PROPERTY</small><strong>{property} <i>• {city}</i></strong></span>
              <button onClick={() => setShowPropertyEdit(!showPropertyEdit)} aria-label="Edit property"><Pencil size={14} /></button>
            </div>
            {showPropertyEdit && <div className="property-editor"><input value={property} onChange={(event) => setProperty(event.target.value)} placeholder="Property name" /><input value={city} onChange={(event) => setCity(event.target.value)} placeholder="City / area" /><button onClick={() => setShowPropertyEdit(false)}><Check size={16} /></button></div>}
          </div>
          <div className="hero-stat-card">
            <div className="hero-stat-top"><span className="soft-icon mint"><ShieldCheck size={18} /></span><span className="status-chip"><span /> Audit active</span></div>
            <span className="stat-label">StayShield safety score</span>
            <strong className="hero-score">{score}<small>/100</small></strong>
            <div className="score-bar"><span style={{ width: `${score}%` }} /></div>
            <p>{score > 70 ? 'Your setup is looking steady.' : 'A few terms need your attention.'}</p>
          </div>
        </section>

        <section className="content-width assistant-grid">
          <div className="assistant-card dark-card">
            <div className="assistant-header"><div className="assistant-title"><span className="soft-icon peach"><Sparkles size={18} /></span><div><span>AI PROPERTY & LEASE ASSISTANT</span><strong>Ask anything about this stay</strong></div></div><span className="dark-tag">Pre-move-in audit active</span></div>
            <div className="assistant-panel">
              <form onSubmit={askAssistant} className="assistant-input-wrap"><div className="assistant-input-icon"><WandSparkles size={17} /></div><input value={assistantPrompt} onChange={(event) => setAssistantPrompt(event.target.value)} placeholder="Ask about rent, lock-in, deposit, maintenance..." /><button type="submit" aria-label="Ask StayShield"><Send size={16} /></button></form>
              <div className="quick-prompts"><button onClick={() => { setAssistantPrompt('Next deposit risk?'); askAssistant(undefined, 'Next deposit risk?'); }}>Next deposit risk?</button><button onClick={() => { setAssistantPrompt('Report a room problem'); askAssistant(undefined, 'Report a room problem'); }}>Report a room problem?</button><button onClick={() => { setAssistantPrompt('Check unfair PG rules'); askAssistant(undefined, 'Check unfair PG rules'); }}>Check unfair PG rules</button><button onClick={() => { setAssistantPrompt('Notice period trap?'); askAssistant(undefined, 'Notice period trap?'); }}>Notice period trap?</button></div>
              {assistantReply && <div className="assistant-reply"><span className="soft-icon mint"><CheckCircle2 size={15} /></span><p>{assistantReply}</p><button onClick={() => setAssistantReply('')} aria-label="Close reply"><X size={15} /></button></div>}
            </div>
          </div>
          <div className="exposure-card dark-card">
            <div className="exposure-glow" /><div className="exposure-content"><span className="overline-light">YOUR DEPOSIT EXPOSURE</span><strong>₹{atRisk.toLocaleString('en-IN')} <small>at risk</small></strong><p>of ₹{deposit.toLocaleString('en-IN')} deposit · {Math.round((atRisk / deposit) * 100)}% exposed</p><button className="white-button" onClick={() => scrollTo('deposit-risk')}>Audit risk now <ArrowUpRight size={15} /></button></div><div className="room-shape"><div className="window-shape" /><div className="floor-shape" /></div>
          </div>
        </section>

        <section className="content-width quick-actions-section"><div className="section-heading"><div><span className="eyebrow">YOUR WORKSPACE</span><h2>Make your next move with clarity.</h2></div><span className="heading-note"><Zap size={15} /> 4 checks ready for you</span></div><div className="quick-grid">
          <button className="quick-card" onClick={() => scrollTo('lease-audit')}><span className="soft-icon coral"><FileText size={18} /></span><JumpIcon className="corner-arrow" size={17} /><strong>Audit lease clauses</strong><p>Find expensive rules hiding in plain sight.</p></button>
          <button className="quick-card" onClick={() => scrollTo('room-check')}><span className="soft-icon sky"><Camera size={18} /></span><JumpIcon className="corner-arrow" size={17} /><strong>AI room photo check</strong><p>Build proof before your bags arrive.</p></button>
          <button className="quick-card" onClick={() => scrollTo('deposit-risk')}><span className="soft-icon mint"><Gauge size={18} /></span><JumpIcon className="corner-arrow" size={17} /><strong>Deposit risk meter</strong><p>See what could come out of your deposit.</p></button>
          <button className="quick-card" onClick={() => scrollTo('owner-message')}><span className="soft-icon lavender"><MessageCircle size={18} /></span><JumpIcon className="corner-arrow" size={17} /><strong>Owner message templates</strong><p>Ask clearly without starting a fight.</p></button>
        </div></section>

        <section id="lease-audit" className="content-width section-block"><div className="section-heading"><div><span className="eyebrow">01 · AGREEMENT INTELLIGENCE</span><h2>AI lease & PG agreement audit.</h2><p className="section-subtitle">Turn confusing rental language into plain-English decisions.</p></div><div className="audit-count"><strong>{clauses.length}</strong><span>clauses<br />reviewed</span></div></div>
          <div className="lease-layout"><div className="input-card white-card"><div className="card-title"><span className="soft-icon peach"><FileText size={18} /></span><div><strong>Paste your agreement</strong><span>PG rulebook, rental agreement, or broker WhatsApp terms</span></div></div><textarea value={leaseText} onChange={(event) => setLeaseText(event.target.value)} placeholder="Paste any lease language here..." /><div className="input-footer"><label className="file-button"><Upload size={15} /> Load .txt file<input type="file" accept=".txt,text/plain" onChange={(event) => { const file = event.target.files?.[0]; if (file) file.text().then(setLeaseText); }} /></label><button className="button button-dark" onClick={analyzeLease}><BrainCircuit size={15} /> Analyze agreement</button></div><div className="preset-title"><span>Try a realistic case</span><span className="tiny-note">One click to explore</span></div><div className="preset-list"><button onClick={() => loadPreset('strict')}><span className="preset-dot coral" /><span><strong>Strict PG lock-in & maintenance trap</strong><small>Deposit forfeiture · 45-day notice · arbitrary cuts</small></span><ChevronDown size={14} /></button><button onClick={() => loadPreset('deposit')}><span className="preset-dot amber" /><span><strong>High security deposit flat lease</strong><small>3-month deposit · repair shifting · rent hike</small></span><ChevronDown size={14} /></button><button onClick={() => loadPreset('fair')}><span className="preset-dot mint" /><span><strong>Fair 11-month student co-living</strong><small>Wear-and-tear cover · 30-day notice · clear refund</small></span><ChevronDown size={14} /></button></div></div>
            <div className="clauses-column">{clauses.map((clause) => <article className="clause-card white-card" key={clause.id}><div className="clause-top"><span className={`soft-icon ${clause.risk === 'High Risk' ? 'coral' : clause.risk === 'Moderate Risk' ? 'peach' : 'mint'}`}><Tag size={17} /></span><div><span className="micro-label">CLAUSE FINDING</span><h3>{clause.title}</h3></div><span className={`risk-pill ${confidenceTone(clause.risk)}`}>{clause.risk}</span></div><div className="clause-original"><span>Original clause</span><p>“{clause.original}”</p></div><div className="clause-translation"><span><Sparkles size={13} /> In plain English</span><p>{clause.plain}</p></div><div className="clause-bottom"><span className="loss-label"><WalletCards size={15} /> Est. exposure <strong>₹{clause.loss.toLocaleString('en-IN')}</strong></span><button onClick={() => scrollTo('owner-message')}><Plus size={14} /> Add to owner message</button></div></article>)}</div></div>
        </section>

        <section id="room-check" className="content-width section-block"><div className="section-heading"><div><span className="eyebrow">02 · VISUAL HANDOVER PROOF</span><h2>Room AI check.</h2><p className="section-subtitle">Capture the little things now, so nobody can call them your damage later.</p></div><div className="progress-summary"><div className="progress-ring"><span>{progress}/6</span></div><span>areas<br />protected</span></div></div>
          <div className="room-layout"><div className="photo-card white-card"><div className="photo-stage"><img src={photos[activePhoto]?.src ?? photoDefaults[0].src} alt={photos[activePhoto]?.label ?? 'Room evidence'} /><span className="scan-badge"><span className="scan-pulse" /> AI scan complete</span><span className="photo-index">{activePhoto + 1} / {photos.length}</span></div><div className="thumb-row">{photos.map((photo, index) => <button className={`thumb ${activePhoto === index ? 'active' : ''}`} key={`${photo.src}-${index}`} onClick={() => setActivePhoto(index)}><img src={photo.src} alt={photo.label} /></button>)}{photos.length < 5 && <label className="add-photo"><Plus size={18} /><small>Add more</small><input type="file" accept="image/*" multiple onChange={handlePhotos} /></label>}</div><div className="photo-foot"><span><CheckCircle2 size={15} /> {photos.length} photos uploaded</span><small>You can add up to 5 photos per area</small></div></div>
            <div className="issue-card white-card"><div className="issue-header"><div><span className="eyebrow">ACTIVE INSPECTION</span><h3>Bathroom · pipe & wall</h3></div><button className="button button-light"><TimerReset size={14} /> Timestamp</button></div><div className="issue-rows"><div className="issue-row"><span className="soft-icon coral"><Droplets size={17} /></span><div><span>Possible problem</span><strong>Water leakage / damp wall</strong></div><span className="confidence-pill">High confidence</span></div><div className="issue-row"><span className="soft-icon lavender"><Wrench size={17} /></span><div><span>Suggested category</span><select value={category} onChange={(event) => setCategory(event.target.value)}><option>Plumbing</option><option>Walls</option><option>Electrical</option><option>Furniture</option></select></div><button className="edit-pill"><Pencil size={12} /> Edit</button></div><div className="issue-row"><span className="soft-icon sky"><MapPin size={17} /></span><div><span>Suggested location</span><select value={location} onChange={(event) => setLocation(event.target.value)}><option>Bathroom</option><option>Bedroom</option><option>Balcony</option><option>Kitchen</option></select></div><button className="edit-pill"><Pencil size={12} /> Edit</button></div></div><div className="condition-block"><span className="micro-label">CONDITION STATUS</span><div className="condition-options">{['Good Condition', 'Pre-Existing Minor Wear', 'Damaged — Owner Must Fix'].map((item) => <button className={condition === item ? 'selected' : ''} key={item} onClick={() => setCondition(item)}>{condition === item && <Check size={13} />}{item}</button>)}</div><label className="note-field"><Pencil size={14} /><input value={note} onChange={(event) => setNote(event.target.value)} placeholder="Add a note for the owner..." /></label></div></div></div>
          <div className="room-tabs white-card"><div className="tabs-label"><ClipboardCheck size={16} /> Handover proof checklist</div><div className="tab-list">{['All rooms', 'Bathroom & plumbing', 'Walls & paint', 'Electrical & AC', 'Furniture & locks'].map((tab) => <button className={activeRoomTab === tab ? 'active' : ''} onClick={() => setActiveRoomTab(tab)} key={tab}>{tab}</button>)}</div><div className="handover-progress"><div className="progress-copy"><span>Overall handover proof</span><strong>{progress}/6 areas timestamped & protected</strong></div><div className="long-progress"><span style={{ width: `${(progress / 6) * 100}%` }} /></div></div></div>
        </section>

        <section id="deposit-risk" className="content-width section-block"><div className="section-heading"><div><span className="eyebrow">03 · MONEY PROTECTION</span><h2>Deposit risk meter.</h2><p className="section-subtitle">Play out the numbers before your money is locked in.</p></div><div className="score-widget"><span>LIVE SAFETY SCORE</span><strong>{score}<small>/100</small></strong></div></div>
          <div className="calculator-layout"><div className="calculator-card dark-card"><div className="calculator-header"><div><span className="overline-light">EXPOSURE CALCULATOR</span><h3>What could you really lose?</h3></div><span className="soft-icon peach"><Calculator size={18} /></span></div><div className="control-grid"><label>Stay type<select><option>PG / Hostel</option><option>Shared room</option><option>1RK / 1BHK flat</option></select></label><label>Monthly rent <span className="numeric-prefix">₹</span><input type="number" value={rent} onChange={(event) => setRent(Number(event.target.value))} /></label><label>Security deposit <span className="numeric-prefix">₹</span><input type="number" value={deposit} onChange={(event) => setDeposit(Number(event.target.value))} /></label><label>Lock-in period <span className="numeric-suffix">months</span><input type="number" value={lockIn} onChange={(event) => setLockIn(Number(event.target.value))} /></label><label>Notice period <span className="numeric-suffix">days</span><input type="number" value={notice} onChange={(event) => setNotice(Number(event.target.value))} /></label></div><div className="sensitivity"><div><span>Deduction sensitivity</span><strong>{sensitivity}%</strong></div><input type="range" min="0" max="100" value={sensitivity} onChange={(event) => setSensitivity(Number(event.target.value))} /></div><div className="toggle-grid">{['Mandatory painting cut', 'Non-refundable maintenance', 'No written inventory', 'Verbal promises only'].map((item, index) => <button className={`toggle-option ${toggles[index] ? 'on' : ''}`} key={item} onClick={() => setToggles(toggles.map((value, i) => i === index ? !value : value))}><span className="toggle"><span /></span>{item}</button>)}</div></div>
            <div className="breakdown-card white-card"><div className="breakdown-top"><div><span className="micro-label">DEPOSIT BREAKDOWN</span><h3>₹{deposit.toLocaleString('en-IN')}</h3><span>security deposit</span></div><div className={`gauge ${score > 70 ? 'good' : 'warn'}`}><strong>{score}</strong><small>safe</small></div></div><div className="breakdown-bar"><span className="safe-segment" style={{ width: `${(safeAmount / deposit) * 100}%` }} /><span className="risk-segment" style={{ width: `${(atRisk / deposit) * 100}%` }} /></div><div className="breakdown-legend"><span><i className="safe-dot" /> Safe deposit <strong>₹{safeAmount.toLocaleString('en-IN')}</strong></span><span><i className="risk-dot" /> At-risk deductions <strong>₹{atRisk.toLocaleString('en-IN')}</strong></span></div><div className="breakdown-callout"><span className="soft-icon mint"><ShieldCheck size={17} /></span><p><strong>{score > 70 ? 'Looking fairly protected.' : 'Worth negotiating before you pay.'}</strong> Your biggest swing factor is the {lockIn}-month lock-in and written proof of the room condition.</p></div></div></div>
        </section>

        <section id="owner-message" className="content-width section-block owner-section"><div className="section-heading"><div><span className="eyebrow">04 · CLEAR CONVERSATIONS</span><h2>Before you pay, ask clearly.</h2><p className="section-subtitle">A calm written record is your best deposit insurance.</p></div><span className="message-ready"><CheckCircle2 size={15} /> Message ready</span></div><div className="owner-layout"><div className="checklist-card white-card"><div className="card-title"><span className="soft-icon mint"><ClipboardCheck size={18} /></span><div><strong>Before you transfer money</strong><span>Tick these off with the owner or warden</span></div></div><div className="checklist">{checklistItems.map((item, index) => <button className={checks[index] ? 'checked' : ''} onClick={() => setChecks(checks.map((value, i) => i === index ? !value : value))} key={item}><span>{checks[index] ? <Check size={14} /> : index + 1}</span>{item}</button>)}</div><div className="checklist-foot"><span>{checks.filter(Boolean).length}/5 confirmed</span><div className="mini-progress"><span style={{ width: `${checks.filter(Boolean).length * 20}%` }} /></div></div></div><div className="message-card dark-card"><div className="message-header"><div><span className="overline-light">OWNER / BROKER MESSAGE BUILDER</span><h3>Turn your audit into a paper trail.</h3></div><MessageCircle size={20} /></div><div className="tone-switcher">{['Polite & Friendly', 'WhatsApp Proof Record', 'Firm Negotiation'].map((item) => <button className={tone === item ? 'active' : ''} onClick={() => { setTone(item); setMessage(getMessage(item)); }} key={item}>{item}</button>)}</div><textarea value={message} onChange={(event) => setMessage(event.target.value)} /><div className="message-actions"><button className="copy-button" onClick={copyMessage}>{copied ? <Check size={15} /> : <Copy size={15} />} {copied ? 'Copied!' : 'Copy message'}</button><a className="whatsapp-button" href={`https://wa.me/?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer"><Send size={15} /> Send via WhatsApp</a></div></div></div></section>

        <footer className="content-width footer"><div className="footer-brand"><span className="brand-mark"><ShieldCheck size={16} /></span><strong>StayShield <small>AI</small></strong><span>Protect the move, protect the money.</span></div><button onClick={resetDemo}><RotateCcw size={14} /> Reset to demo data</button><span className="footer-note"><LockKeyhole size={13} /> Your workspace is saved privately on this device</span></footer>
      </main>

      {showCertificate && <div className="modal-backdrop" onClick={() => setShowCertificate(false)}><div className="certificate-modal" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setShowCertificate(false)}><X size={18} /></button><div className="certificate-header"><span className="certificate-logo"><ShieldCheck size={24} /></span><div><strong>StayShield <small>AI</small></strong><span>PRE-MOVE-IN AUDIT & HANDOVER CERTIFICATE</span></div><span className="certificate-score">{score}<small>/100</small></span></div><div className="certificate-property"><span><Building2 size={16} /> {property}</span><span><MapPin size={16} /> {city}</span><span><TimerReset size={16} /> {new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</span></div><div className="certificate-summary"><div><span>Deposit</span><strong>₹{deposit.toLocaleString('en-IN')}</strong></div><div><span>At-risk amount</span><strong className="red-text">₹{atRisk.toLocaleString('en-IN')}</strong></div><div><span>Evidence photos</span><strong>{photos.length} uploaded</strong></div></div><h4>Flagged agreement clauses</h4><div className="certificate-clauses">{clauses.map((clause) => <div key={clause.id}><span className={confidenceTone(clause.risk)}>{clause.risk}</span><strong>{clause.title}</strong><span>₹{clause.loss.toLocaleString('en-IN')} exposure</span></div>)}</div><h4>Room condition record</h4><div className="certificate-table"><div><span>Area</span><span>Condition</span><span>Evidence</span></div><div><strong>{location}</strong><span>{condition}</span><span>{photos.length} photos</span></div><div><strong>{category}</strong><span>{note}</span><span>Timestamp ready</span></div></div><div className="certificate-actions"><button className="button button-light" onClick={() => setShowCertificate(false)}>Close preview</button><button className="button button-dark" onClick={() => window.print()}><Printer size={15} /> Print / save PDF</button></div></div></div>}
    </div>
  );
}

export default App;
