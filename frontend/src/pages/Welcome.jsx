import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const features = [
  {
    icon: 'bi-tools',
    title: 'Inventory Management',
    desc: 'Maintain a complete record of every tool — category, condition, location, and quantity — all in one place.',
    color: '#2563eb',
    bg: '#dbeafe',
  },
  {
    icon: 'bi-person-check',
    title: 'Tool Assignment',
    desc: 'Assign tools to workers in seconds. Track who has what and when it was checked out.',
    color: '#059669',
    bg: '#d1fae5',
  },
  {
    icon: 'bi-shield-lock',
    title: 'Role-Based Access',
    desc: "Admins manage everything; workers see only what's relevant to them. Secure by design.",
    color: '#7c3aed',
    bg: '#ede9fe',
  },
  {
    icon: 'bi-graph-up',
    title: 'Live Status Tracking',
    desc: 'Know at a glance which tools are available, in use, or damaged — updated in real time.',
    color: '#d97706',
    bg: '#fef3c7',
  },
  {
    icon: 'bi-arrow-return-left',
    title: 'Verified Returns',
    desc: 'Workers request returns; admins verify and confirm. A two-step process that prevents errors.',
    color: '#0891b2',
    bg: '#cffafe',
  },
  {
    icon: 'bi-search',
    title: 'Search & Filter',
    desc: 'Find any tool instantly by name, category, or status — even across large inventories.',
    color: '#e11d48',
    bg: '#ffe4e6',
  },
];

const steps = [
  {
    step: '01',
    title: 'Tishbite Digital provisions your team',
    desc: 'Your organization gets a dedicated admin account set up and configured by our team — no complex IT setup required.',
  },
  {
    step: '02',
    title: 'Add your tools',
    desc: 'Enter tools with details like category, condition, quantity, and location. Import entire inventories in minutes.',
  },
  {
    step: '03',
    title: 'Assign & track in real time',
    desc: 'Assign tools to team members and monitor live availability from any device — desktop, tablet, or mobile.',
  },
];

const stats = [
  { value: 'Real-time', label: 'Tool Status Updates' },
  { value: 'Zero Loss', label: 'Full Accountability' },
  { value: 'Any Device', label: 'Mobile & Desktop Ready' },
  { value: 'Supported', label: 'by Tishbite Digital' },
];

const industries = [
  { icon: 'bi-building', title: 'Construction & Building', desc: 'Track hammers, drills, and heavy equipment across multiple active job sites.' },
  { icon: 'bi-gear-wide-connected', title: 'Manufacturing & Production', desc: 'Maintain precision tool accountability on the production floor, every shift.' },
  { icon: 'bi-wrench-adjustable', title: 'Engineering & Maintenance', desc: 'Monitor calibrated instruments and ensure tools are always inspection-ready.' },
  { icon: 'bi-heart-pulse', title: 'Healthcare & Facilities', desc: 'Track medical devices and facility maintenance tools with accuracy and audit trails.' },
  { icon: 'bi-calendar-event', title: 'Events & Rentals', desc: 'Log every item out and back in — zero lost rental inventory, every time.' },
  { icon: 'bi-truck', title: 'Logistics & Fleet', desc: 'Keep field teams equipped and tool audits fast, accurate, and stress-free.' },
];

const Welcome = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div style={{ background: '#f8fafc' }}>

      {/* ── Navigation ── */}
      <nav className="navbar navbar-expand shadow-sm sticky-top" style={{ background: '#fff', borderBottom: '1px solid #e2e8f0' }}>
        <div className="container">
          <div className="d-flex align-items-center gap-2">
            <img src="/toolTrackIcon.png" alt="ToolTrack" style={{ width: 32, height: 32, borderRadius: 8 }} onError={e => { e.currentTarget.style.display = 'none'; }} />
            <div>
              <span className="fw-bold" style={{ color: '#2563eb', letterSpacing: '-0.3px', lineHeight: 1, display: 'block' }}>ToolTrack</span>
              <span style={{ fontSize: '0.7rem', color: '#94a3b8', letterSpacing: '0.02em', lineHeight: 1, display: 'block' }}>by Tishbite Digital</span>
            </div>
          </div>
          <div className="d-flex gap-2 ms-auto">
            {user ? (
              <button className="btn btn-outline-primary btn-sm" onClick={() => navigate('/dashboard')}>Dashboard</button>
            ) : (
              <>
                <button className="btn btn-outline-secondary btn-sm" onClick={() => navigate('/login')}>Sign In</button>
                <button className="btn btn-primary btn-sm" onClick={() => navigate('/register')}>Get Started</button>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section style={{ background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 60%, #3b82f6 100%)', padding: '6rem 0 5rem', position: 'relative', overflow: 'hidden' }}>

        {/* Floating tool icon decorations */}
        <i className="bi bi-wrench-adjustable float-a position-absolute" style={{ top: '12%', left: '4%', fontSize: '2.5rem', opacity: 0.12, color: '#fff' }}></i>
        <i className="bi bi-lightning-charge float-b position-absolute" style={{ top: '25%', right: '6%', fontSize: '2rem', opacity: 0.1, color: '#93c5fd' }}></i>
        <i className="bi bi-shield-check float-c position-absolute" style={{ bottom: '20%', left: '7%', fontSize: '2rem', opacity: 0.1, color: '#bfdbfe' }}></i>
        <i className="bi bi-rulers float-a position-absolute" style={{ bottom: '15%', right: '5%', fontSize: '1.8rem', opacity: 0.12, color: '#fff', animationDelay: '1.2s' }}></i>
        <i className="bi bi-tools float-b position-absolute" style={{ top: '55%', left: '2%', fontSize: '1.5rem', opacity: 0.08, color: '#fff', animationDelay: '0.8s' }}></i>
        <i className="bi bi-box-seam float-c position-absolute" style={{ top: '8%', right: '18%', fontSize: '1.4rem', opacity: 0.09, color: '#93c5fd', animationDelay: '2s' }}></i>

        <div className="container text-center text-white" style={{ position: 'relative', zIndex: 1 }}>
          <div className="mb-3 slide-in-left">
            <span className="badge rounded-pill px-3 py-2" style={{ background: 'rgba(255,255,255,0.15)', fontSize: '0.85rem' }}>
              <i className="bi bi-building me-1"></i>Enterprise Tool Management &mdash; by Tishbite Digital
            </span>
          </div>
          <h1 className="fw-black mb-4 slide-in-left" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.75rem)', lineHeight: 1.1, letterSpacing: '-1px', animationDelay: '0.1s' }}>
            Take full control of<br />
            <span style={{ color: '#93c5fd' }}>your tool inventory.</span>
          </h1>
          <p className="mb-5 mx-auto opacity-90 fade-in-up" style={{ fontSize: '1.2rem', maxWidth: 580, lineHeight: 1.7, animationDelay: '0.25s' }}>
            ToolTrack gives your organization a single source of truth for every tool — who has it, where it is, and whether it's ready to use. No more lost equipment, no more guesswork.
          </p>
          <div className="d-flex flex-wrap justify-content-center gap-3 fade-in-up" style={{ animationDelay: '0.4s' }}>
            {user ? (
              <button className="btn btn-light btn-lg fw-semibold px-5" onClick={() => navigate('/dashboard')}>
                <i className="bi bi-speedometer2 me-2"></i>Go to Dashboard
              </button>
            ) : (
              <>
                <button className="btn btn-light btn-lg fw-semibold px-5" onClick={() => navigate('/register')}>
                  Get Started
                  <i className="bi bi-arrow-right ms-2"></i>
                </button>
                <button className="btn btn-outline-light btn-lg px-5" onClick={() => navigate('/login')}>
                  Sign In
                </button>
              </>
            )}
          </div>

          {/* Hero visual */}
          <div className="mt-5 pt-2 slide-in-right" style={{ animationDelay: '0.3s' }}>
            <div className="card border-0 shadow-xl mx-auto text-start" style={{ maxWidth: 680, borderRadius: '1rem', overflow: 'hidden' }}>
              <div style={{ background: '#1e293b', padding: '0.6rem 1rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <span style={{ width: 12, height: 12, background: '#ef4444', borderRadius: '50%', display: 'inline-block' }}></span>
                <span style={{ width: 12, height: 12, background: '#f59e0b', borderRadius: '50%', display: 'inline-block' }}></span>
                <span style={{ width: 12, height: 12, background: '#10b981', borderRadius: '50%', display: 'inline-block' }}></span>
                <span style={{ marginLeft: '0.5rem', color: '#94a3b8', fontSize: '0.8rem' }}>ToolTrack — Admin Dashboard</span>
              </div>
              <div className="p-4" style={{ background: '#f8fafc' }}>
                <div className="row g-3 mb-3">
                  {[['12', 'Total Tools', '#2563eb', '#dbeafe'], ['8', 'Available', '#059669', '#d1fae5'], ['3', 'In Use', '#d97706', '#fef9c3']].map(([v, l, c, bg]) => (
                    <div key={l} className="col-4">
                      <div className="card border-0 shadow-sm text-center py-2">
                        <div className="fw-black fs-3" style={{ color: c }}>{v}</div>
                        <div className="text-muted small">{l}</div>
                      </div>
                    </div>
                  ))}
                </div>
                {[
                  ['Cordless Drill', 'Power Tools', 'available', '✓ Available'],
                  ['Tape Measure', 'Measuring Tools', 'in-use', '● In Use'],
                  ['Safety Helmet', 'Safety Equipment', 'available', '✓ Available'],
                ].map(([name, cat, status, label]) => (
                  <div key={name} className="card border-0 mb-2 px-3 py-2 d-flex flex-row align-items-center justify-content-between shadow-sm">
                    <div>
                      <div className="fw-semibold small">{name}</div>
                      <div className="text-muted" style={{ fontSize: '0.75rem' }}>{cat}</div>
                    </div>
                    <span className={`badge rounded-pill px-3 ${status === 'available' ? 'bg-success' : 'bg-warning text-dark'}`} style={{ fontSize: '0.75rem' }}>
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats bar ── */}
      <section style={{ background: '#1e3a8a', padding: '2rem 0' }}>
        <div className="container">
          <div className="row g-3 text-center text-white">
            {stats.map(({ value, label }) => (
              <div key={label} className="col-6 col-md-3">
                <div className="fw-black fs-4" style={{ color: '#93c5fd' }}>{value}</div>
                <div style={{ opacity: 0.75, fontSize: '0.875rem' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section style={{ padding: '5rem 0' }}>
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-black mb-3" style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', letterSpacing: '-0.5px' }}>
              Everything you need to manage tools
            </h2>
            <p className="text-muted mx-auto" style={{ maxWidth: 520, fontSize: '1.05rem' }}>
              A complete toolkit built for teams that rely on physical equipment every day.
            </p>
          </div>
          <div className="row g-4">
            {features.map(({ icon, title, desc, color, bg }, i) => (
              <div key={title} className={`col-md-6 col-lg-4 fade-in-up stagger-${i + 1}`}>
                <div className="card border-0 shadow-sm h-100 hover-lift" style={{ borderRadius: '1rem' }}>
                  <div className="card-body p-4">
                    <div className="d-inline-flex align-items-center justify-content-center rounded-3 mb-3" style={{ width: 52, height: 52, background: bg }}>
                      <i className={`bi ${icon} fs-4`} style={{ color }}></i>
                    </div>
                    <h5 className="fw-bold mb-2">{title}</h5>
                    <p className="text-muted mb-0" style={{ lineHeight: 1.65 }}>{desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section style={{ background: '#f1f5f9', padding: '5rem 0' }}>
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-black mb-3" style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', letterSpacing: '-0.5px' }}>
              Up and running in days, not months
            </h2>
            <p className="text-muted" style={{ fontSize: '1.05rem' }}>
              Tishbite Digital handles the setup — your team hits the ground running.
            </p>
          </div>
          <div className="row g-4 justify-content-center">
            {steps.map(({ step, title, desc }, i) => (
              <div key={step} className="col-md-4">
                <div className="text-center">
                  <div className="d-inline-flex align-items-center justify-content-center rounded-circle mb-4 fw-black fs-4"
                    style={{ width: 64, height: 64, background: '#2563eb', color: '#fff' }}>
                    {step}
                  </div>
                  <h5 className="fw-bold mb-2">{title}</h5>
                  <p className="text-muted">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Industries ── */}
      <section style={{ padding: '5rem 0' }}>
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-black mb-3" style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', letterSpacing: '-0.5px' }}>
              Built for industries that depend on tools
            </h2>
            <p className="text-muted mx-auto" style={{ maxWidth: 520, fontSize: '1.05rem' }}>
              Whether you run a construction site or a rental fleet, ToolTrack fits the way your team works.
            </p>
          </div>
          <div className="row g-4">
            {industries.map(({ icon, title, desc }, i) => (
              <div key={title} className={`col-md-6 col-lg-4 fade-in-up stagger-${i + 1}`}>
                <div className="d-flex gap-3 p-4 card border-0 shadow-sm h-100 hover-lift" style={{ borderRadius: '1rem' }}>
                  <div className="flex-shrink-0">
                    <div className="d-inline-flex align-items-center justify-content-center rounded-3" style={{ width: 48, height: 48, background: '#dbeafe' }}>
                      <i className={`bi ${icon} fs-5`} style={{ color: '#2563eb' }}></i>
                    </div>
                  </div>
                  <div>
                    <h6 className="fw-bold mb-1">{title}</h6>
                    <p className="text-muted mb-0 small" style={{ lineHeight: 1.6 }}>{desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Tishbite Digital Provider Section ── */}
      <section style={{ background: '#0f172a', padding: '5rem 0' }}>
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-7">
              <div className="mb-3">
                <span className="badge rounded-pill px-3 py-2" style={{ background: 'rgba(255,255,255,0.1)', color: '#93c5fd', fontSize: '0.8rem', letterSpacing: '0.04em' }}>
                  <i className="bi bi-building me-1"></i>Sold &amp; Supported By
                </span>
              </div>
              <h2 className="fw-black text-white mb-3" style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', letterSpacing: '-0.5px' }}>
                Powered by<br /><span style={{ color: '#60a5fa' }}>Tishbite Digital</span>
              </h2>
              <p className="mb-4" style={{ color: '#94a3b8', fontSize: '1.05rem', lineHeight: 1.75 }}>
                ToolTrack is a proprietary enterprise product developed and sold exclusively by{' '}
                <strong className="text-white">Tishbite Digital</strong> — a technology company specializing in custom business software solutions for modern African organizations.
              </p>
              <p className="mb-5" style={{ color: '#94a3b8', lineHeight: 1.75 }}>
                Each deployment is tailored to your organization. Tishbite Digital provisions your admin account, onboards your team, and provides ongoing support. No self-service complexity, no hidden costs — just a working system backed by a dedicated team.
              </p>
              <div className="d-flex flex-wrap gap-3">
                <a
                  href="mailto:wilfordmtikwiri@gmail.com?subject=ToolTrack Enquiry"
                  className="btn btn-primary btn-lg fw-semibold px-4"
                  style={{ borderRadius: '0.75rem' }}
                >
                  <i className="bi bi-envelope me-2"></i>Contact Tishbite Digital
                </a>
                <a
                  href="mailto:wilfordmtikwiri@gmail.com?subject=ToolTrack Demo Request"
                  className="btn btn-outline-light btn-lg px-4"
                  style={{ borderRadius: '0.75rem' }}
                >
                  <i className="bi bi-camera-video me-2"></i>Request a Demo
                </a>
              </div>
            </div>
            <div className="col-lg-5">
              <div className="p-4" style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '1.25rem', border: '1px solid rgba(255,255,255,0.08)' }}>
                <p className="fw-semibold text-white mb-3" style={{ fontSize: '0.9rem', letterSpacing: '0.02em' }}>
                  What's included with every deployment:
                </p>
                {[
                  'Custom onboarding for your organization',
                  'White-glove setup — no IT team required',
                  'Ongoing technical support and updates',
                  'Data hosted securely in the cloud',
                  'Works on desktop, tablet, and mobile',
                  'Admin training and user guides included',
                ].map(text => (
                  <div key={text} className="d-flex align-items-center gap-3 mb-3">
                    <i className="bi bi-check-circle-fill flex-shrink-0" style={{ color: '#10b981', fontSize: '1.05rem' }}></i>
                    <span style={{ color: '#cbd5e1', fontSize: '0.95rem' }}>{text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)', padding: '5rem 0' }}>
        <div className="container text-center text-white">
          <h2 className="fw-black mb-3" style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', letterSpacing: '-0.5px' }}>
            Ready to take control of your tools?
          </h2>
          <p className="mb-5 opacity-80" style={{ fontSize: '1.1rem', maxWidth: 500, margin: '0 auto 2.5rem' }}>
            Contact Tishbite Digital to get your organization onboarded, or sign in if you already have an account.
          </p>
          <div className="d-flex flex-wrap justify-content-center gap-3">
            {user ? (
              <button className="btn btn-light btn-lg fw-semibold px-5" onClick={() => navigate('/dashboard')}>
                <i className="bi bi-speedometer2 me-2"></i>Go to Dashboard
              </button>
            ) : (
              <>
                <button className="btn btn-light btn-lg fw-semibold px-5" onClick={() => navigate('/login')}>
                  <i className="bi bi-box-arrow-in-right me-2"></i>Sign In to ToolTrack
                </button>
                <a
                  href="mailto:wilfordmtikwiri@gmail.com?subject=ToolTrack Enquiry"
                  className="btn btn-outline-light btn-lg px-5"
                >
                  Contact Tishbite Digital
                </a>
              </>
            )}
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer style={{ background: '#0f172a', padding: '2.5rem 0', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container text-center" style={{ color: '#64748b', fontSize: '0.875rem' }}>
          <div className="d-flex align-items-center justify-content-center gap-2 mb-2">
            <img src="/toolTrackIcon.png" alt="ToolTrack" style={{ width: 22, height: 22, borderRadius: 5, opacity: 0.7 }} onError={e => { e.currentTarget.style.display = 'none'; }} />
            <span className="fw-semibold" style={{ color: '#94a3b8' }}>ToolTrack</span>
          </div>
          <p className="mb-1">
            &copy; {new Date().getFullYear()} ToolTrack &mdash;{' '}
            <a
              href="mailto:wilfordmtikwiri@gmail.com"
              style={{ color: '#60a5fa', textDecoration: 'none' }}
            >
              A Tishbite Digital Product
            </a>
          </p>
          <p className="mb-0" style={{ fontSize: '0.8rem', color: '#475569' }}>
            Enterprise tool management solutions for modern African businesses.
          </p>
        </div>
      </footer>

    </div>
  );
};

export default Welcome;
