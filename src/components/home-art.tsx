import type { CSSProperties } from 'react';
import { Activity, Check, Copy, LockKeyhole, MessageCircle } from 'lucide-react';
import { FalakMark, Media } from './ui';

export function AnnouncementPill() {
  return (
    <a className="hero-news" href="/case-studies/granite" aria-label="New: Granite now onboards clients 4x faster">
      <span className="hero-news-tag">New</span>
      <span className="hero-news-window" aria-hidden="true">
        <span className="hero-news-track">
          {[0, 1].map(index => <span className="hero-news-message" key={index}><Media name="result-1-2" eager /> now onboards clients 4x faster</span>)}
        </span>
      </span>
      <span className="hero-news-arrow" aria-hidden="true">›</span>
    </a>
  );
}

const partnerLogos = [
  [{ image: 'leap', name: 'Leap' }, { image: 'result-3-0', name: 'Catalog' }],
  [{ image: 'lightbox', name: 'Lightbox' }, { image: 'ipsum', name: 'Ipsum' }],
  [{ image: 'result-1-2', name: 'Granite' }, { image: 'result-3-1', name: 'Norse' }],
  [{ image: 'rail', name: 'Rail' }, { image: 'result-2-0', name: 'Hourglass' }],
];

export function PartnerLogos() {
  return <div className="partner-grid" data-load="stagger" aria-label="Clients">
    {partnerLogos.map(([first, second]) => (
      <div className="partner-cell" key={first.name}>
        <Media name={first.image} alt={first.name} eager />
        <Media name={second.image} alt={second.name} eager />
      </div>
    ))}
  </div>;
}

export function AuditArt() {
  return (
    <div className="mockup mockup--audit" aria-hidden="true">
      <div className="audit-folder">
        <div className="folder-back" />
        <div className="audit-paper audit-support"><span>Support</span><p>23 recurring tickets handled manually per day. Average resolution time: 4.2 hours.</p></div>
        <div className="audit-paper audit-operations"><span>Operations</span><p>Invoices take 11 steps across 3 tools. Projected cost reduction: $8,400/month.</p></div>
        <div className="audit-paper audit-sales"><span>Sales</span><p>47 manual tasks identified across 12 workflows. Estimated time savings: 34 hours per week.</p></div>
        <div className="folder-front">
          <span className="audit-status"><i />Analyzing...</span>
          <span className="audit-meter">5.2/10GB <b /><b /><b /><b /><b /></span>
        </div>
      </div>
    </div>
  );
}

export function WorkforceArt() {
  return (
    <div className="mockup mockup--workforce" aria-hidden="true">
      <div className="workforce-panel">
        <div className="task-heading"><span>Assign task to...</span><kbd>⌘ + A</kbd></div>
        <div className="task-list">
          <div className="task-row selected"><span className="task-icon"><Activity size={13} /></span> Sales <span className="task-tag">Agent</span></div>
          <div className="task-row"><span className="task-icon"><Check size={13} /></span> Lead Qualifier <span className="task-tag">Agent</span></div>
          <div className="task-row"><span className="task-icon"><MessageCircle size={13} /></span> Customer Support <span className="task-tag">Agent</span></div>
        </div>
      </div>
    </div>
  );
}

export function VoiceArt() {
  return (
    <div className="mockup mockup--voice" aria-hidden="true">
      <div className="voice-panel">
        <div className="voice-call">
          <div>Incoming call<small>05:24</small></div>
          <div className="voice-wave">{[16, 21, 12, 19, 15, 21].map((height, index) => <i key={index} style={{ height, animationDelay: `-${index * .12}s` }} />)}</div>
        </div>
        <div className="voice-chat">
          <span><FalakMark className="voice-agent-mark" /> AI</span>
          <p>"Yes, I can definitely book an appointment for you."</p>
          <div className="voice-times"><span>9 am</span><span>11 am</span><span>1 pm</span></div>
        </div>
      </div>
    </div>
  );
}

const tools = [
  { x: 10, y: 58, image: 'workflow-a' },
  { x: 32.5, y: 37, image: 'workflow-b' },
  { x: 50, y: 15, image: 'workflow-c' },
  { x: 67.5, y: 37, image: 'workflow-e' },
  { x: 90, y: 58, image: 'workflow-d' },
];

export function WorkflowArt() {
  return (
    <div className="mockup mockup--workflow" aria-hidden="true">
      <div className="workflow-graphic">
        <svg viewBox="0 0 500 260" preserveAspectRatio="none">
          <g fill="none" stroke="#1b1b1b">
            <path d="M30 237C35 102 146 15 250 0c104 15 215 102 220 237M123 260c1-139 63-226 127-260 64 34 126 121 127 260M250 0v260" />
            <path d="M155 12c-10 43 201 43 190 0M74 55c7 54 345 54 353 0M20 120c20 85 439 85 460 0" />
          </g>
          <path className="workflow-signal" pathLength="100" fill="none" stroke="#ececec" strokeWidth="2" d="M30 237C35 102 146 15 250 0c104 15 215 102 220 237" />
        </svg>
        {tools.map(tool => (
          <span key={tool.image} className="workflow-node" style={{ left: `${tool.x}%`, top: `${tool.y}%` }}><Media name={tool.image} /></span>
        ))}
        <span className="mock-status"><i />Running</span>
      </div>
    </div>
  );
}

const radarContacts = [
  { x: 329, y: 115, delay: '2.0s' },
  { x: 284, y: 279, delay: '4.9s' },
  { x: 112, y: 280, delay: '7.9s' },
  { x: 107, y: 109, delay: '11.2s' },
];

export function RadarArt() {
  return (
    <div className="process-art radar-art" data-process-visual aria-hidden="true">
      <div className="radar-face">
        <svg className="radar-guides" viewBox="0 0 400 400" fill="none">
          <path d="M0 200h400M200 0v400M0 0l400 400M400 0L0 400" strokeDasharray="3 4" />
          {[50, 100, 150, 200, 250].map(radius => <circle key={radius} cx="200" cy="200" r={radius} />)}
        </svg>
        <div className="radar-sweep"><span /></div>
        <svg className="radar-contacts" viewBox="0 0 400 400">
          {radarContacts.map(({ x, y, delay }) => (
            <circle key={x} className="radar-contact" cx={x} cy={y} r="3.5" style={{ '--contact-delay': delay } as CSSProperties} />
          ))}
        </svg>
      </div>
    </div>
  );
}

const buildPulses = [
  { column: 1, row: 1, delay: '.15s' },
  { column: 2, row: 0, delay: '1.35s' },
  { column: 3, row: 0, delay: '1.8s' },
  { column: 3, row: 1, delay: '2.02s' },
  { column: 3, row: 2, delay: '2.14s' },
  { column: 4, row: 1, delay: '3.5s' },
  { column: 2, row: 2, delay: '4.15s' },
  { column: 1, row: 0, delay: '4.64s' },
];

export function BuildArt() {
  return (
    <div className="process-art build-art" data-process-visual aria-hidden="true">
      <div className="build-top"><span className="window-dots"><i /><i /><i /></span><span><LockKeyhole size={12} />SDR_Agent.tsx</span><Copy size={15} /></div>
      <div className="build-grid">
        {buildPulses.map(({ column, row, delay }) => (
          <span className="build-ray" key={delay} style={{ left: `${column * 20}%`, top: `${row * 25}%`, '--ray-delay': delay } as CSSProperties} />
        ))}
      </div>
      <span className="build-status">
        <span className="build-loader">
          {Array.from({ length: 9 }, (_, index) => <i key={index} style={{ '--dot-delay': `${index * 75}ms` } as CSSProperties} />)}
        </span>
        Building
      </span>
    </div>
  );
}

const operateLine = 'M0 161h32v-14h32v24h32v-30h32v12h32v15h32v-22h32v-46h32v-48h32v-35h32';

export function OperateArt() {
  return (
    <div className="process-art operate-art" data-process-visual aria-hidden="true">
      <div className="operate-stat"><span>+ 2%</span> vs. last week</div>
      <svg viewBox="0 0 320 225" preserveAspectRatio="none">
        <defs>
          <linearGradient id="operate-gradient" x1="0" x2="0" y1="0" y2="1">
            <stop stopColor="#666" stopOpacity=".29" />
            <stop offset="1" stopColor="#111" stopOpacity=".13" />
          </linearGradient>
        </defs>
        <g className="operate-plot">
          <path d={`${operateLine}V225H0Z`} fill="url(#operate-gradient)" />
          <path className="chart-line" d={operateLine} fill="none" stroke="#aaa" strokeWidth="1.35" vectorEffect="non-scaling-stroke" />
        </g>
        <path className="operate-guide" d="M160 0v225" stroke="#303030" strokeDasharray="4 5" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="chart-days"><span>Mon</span><span>Wed</span><span>Fri</span></div>
    </div>
  );
}

export function PlanMark() {
  return (
    <div className="plan-mark" aria-hidden="true">
      {[0, 1, 2].map(index => <FalakMark key={index} />)}
    </div>
  );
}
