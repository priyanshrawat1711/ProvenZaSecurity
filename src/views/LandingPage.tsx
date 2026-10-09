import {
  Activity,
  ArrowRight,
  Bot,
  CheckCircle2,
  ChevronRight,
  CreditCard,
  Globe2,
  KeyRound,
  LockKeyhole,
  Menu,
  Network,
  Radar,
  ShieldCheck,
  TrendingUp,
  X,
} from 'lucide-react';
import { useState } from 'react';
import type { ViewKey } from '@/types';

interface LandingPageProps {
  onNavigate: (path: string) => void;
}

const targetCustomers = [
  'Wholesale, distribution & trading',
  'Manufacturing SMEs',
  'Logistics & transport',
  'IT services & digital agencies',
  'EdTech, coaching & training institutes',
  'D2C brands & e-commerce startups',
  'Construction, real estate & contractors',
  'Healthcare: clinics, diagnostic chains, pharma distributors',
  'CA firms & outsourced accounting firms',
];

const warningHeadlines = [
  'AI voice scams are becoming indistinguishable',
  'Fake vendor messages can move money in seconds',
  'One convincing call can be enough',
  'Trust must be verified, not assumed',
];

const pillars: {
  key: ViewKey;
  number: string;
  title: string;
  description: string;
  icon: typeof KeyRound;
  accent: string;
  accentSoft: string;
}[] = [
  {
    key: 'pillar1',
    number: '01',
    title: 'Channel Cryptographic Provenance',
    description: 'Review WhatsApp, email, and Slack messages against verified senders, devices, and signing signals.',
    icon: KeyRound,
    accent: 'text-emerald-300',
    accentSoft: 'bg-emerald-400/10 border-emerald-400/20',
  },
  {
    key: 'pillar2',
    number: '02',
    title: 'Payment Gatekeeper',
    description: 'Route payment vouchers through vendor checks and tiered approval controls before release.',
    icon: CreditCard,
    accent: 'text-amber-300',
    accentSoft: 'bg-amber-400/10 border-amber-400/20',
  },
  {
    key: 'pillar3',
    number: '03',
    title: 'Collective Immunity Threat Registry',
    description: 'Search, report, and share suspicious accounts, domains, and indicators across the threat registry.',
    icon: Network,
    accent: 'text-rose-300',
    accentSoft: 'bg-rose-400/10 border-rose-400/20',
  },
  {
    key: 'pillar4',
    number: '04',
    title: 'Passive Reconnaissance Decoys',
    description: 'Use decoy channels to capture reconnaissance signals and push actionable logs into the registry.',
    icon: Radar,
    accent: 'text-sky-300',
    accentSoft: 'bg-sky-400/10 border-sky-400/20',
  },
  {
    key: 'pillar5',
    number: '05',
    title: 'AI Honeypot',
    description: 'Run a live or scripted scam conversation that extracts payment details and triggers defensive actions.',
    icon: Bot,
    accent: 'text-cyan-300',
    accentSoft: 'bg-cyan-400/10 border-cyan-400/20',
  },
  {
    key: 'pillar6',
    number: '06',
    title: 'Insurtech Risk Telemetry',
    description: 'See how enabled controls shape a safety score, risk profile, and illustrative insurance cost model.',
    icon: TrendingUp,
    accent: 'text-orange-300',
    accentSoft: 'bg-orange-400/10 border-orange-400/20',
  },
];

function navigateToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function LandingPage({ onNavigate }: LandingPageProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const openDemo = (path = '/demo') => {
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#070b12] text-slate-200">
      <div className="pointer-events-none fixed inset-0 -z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute left-1/2 top-[-22rem] h-[42rem] w-[70rem] -translate-x-1/2 rounded-full bg-cyan-500/[0.07] blur-3xl" />
        <div className="absolute right-[-12rem] top-[32rem] h-[28rem] w-[28rem] rounded-full bg-blue-500/[0.05] blur-3xl" />
        <div className="absolute inset-0 opacity-[0.035]" style={{ backgroundImage: 'linear-gradient(rgba(148,163,184,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.5) 1px, transparent 1px)', backgroundSize: '72px 72px' }} />
      </div>

      <header className="relative z-20 border-b border-white/[0.08] bg-[#070b12]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <button onClick={() => navigateToSection('top')} className="group flex items-center gap-3 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300">
            <span className="h-10 w-10 overflow-hidden rounded-xl border border-white/10 bg-black shadow-lg shadow-cyan-950/30">
              <img src="/logo_of_provenza copy.jpeg" alt="Provenza logo" className="h-full w-full object-cover" />
            </span>
            <span className="text-left">
              <span className="block text-[15px] font-bold tracking-[0.22em] text-white">PROVENZA</span>
              <span className="block text-[9px] font-medium uppercase tracking-[0.2em] text-slate-500">Trust infrastructure</span>
            </span>
          </button>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
            <button onClick={() => navigateToSection('top')} className="text-sm text-slate-300 transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300">Overview</button>
            <button onClick={() => navigateToSection('about')} className="text-sm text-slate-300 transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300">About ProvenZa</button>
            <button onClick={() => navigateToSection('pillars')} className="text-sm text-slate-300 transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300">Our Pillars</button>
            <button onClick={() => openDemo()} className="flex items-center gap-2 rounded-lg border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-100 transition-all hover:border-cyan-200/60 hover:bg-cyan-300/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300">
              Explore Demo <ArrowRight className="h-4 w-4" />
            </button>
          </nav>

          <button onClick={() => setMobileOpen((open) => !open)} className="rounded-lg p-2 text-slate-300 hover:bg-white/10 md:hidden" aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={mobileOpen}>
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        {mobileOpen && (
          <nav className="border-t border-white/[0.08] px-5 py-4 md:hidden" aria-label="Mobile navigation">
            <div className="mx-auto flex max-w-7xl flex-col gap-2">
              <button onClick={() => { setMobileOpen(false); navigateToSection('top'); }} className="rounded-lg px-3 py-3 text-left text-sm text-slate-300 hover:bg-white/5">Overview</button>
              <button onClick={() => { setMobileOpen(false); navigateToSection('about'); }} className="rounded-lg px-3 py-3 text-left text-sm text-slate-300 hover:bg-white/5">About ProvenZa</button>
              <button onClick={() => { setMobileOpen(false); navigateToSection('pillars'); }} className="rounded-lg px-3 py-3 text-left text-sm text-slate-300 hover:bg-white/5">Our Pillars</button>
              <button onClick={() => openDemo()} className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-cyan-300 px-4 py-3 text-sm font-bold text-slate-950">Explore Demo <ArrowRight className="h-4 w-4" /></button>
            </div>
          </nav>
        )}
      </header>

      <main id="top" className="relative z-10">
        <section className="mx-auto grid max-w-7xl gap-16 px-5 pb-24 pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-8 lg:pb-32 lg:pt-28">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/[0.07] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-200">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(103,232,249,0.9)]" />
              Security signal intelligence
            </div>
            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.04] tracking-[-0.045em] text-white sm:text-6xl lg:text-7xl">
              Trust every signal.<br />
              <span className="bg-gradient-to-r from-cyan-200 via-sky-300 to-blue-400 bg-clip-text text-transparent">Verify every transaction.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
              ProvenZa is building a unified security layer for businesses to verify digital communications, identify suspicious activity, and apply stronger controls to high-risk payments.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <button onClick={() => openDemo()} className="group flex items-center justify-center gap-3 rounded-lg bg-cyan-300 px-5 py-3.5 text-sm font-bold text-slate-950 shadow-[0_0_32px_rgba(103,232,249,0.14)] transition-all hover:bg-cyan-200 hover:shadow-[0_0_38px_rgba(103,232,249,0.24)] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200 focus-visible:ring-offset-2 focus-visible:ring-offset-[#070b12]">
                Explore Live Demo <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <button onClick={() => navigateToSection('pillars')} className="flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-5 py-3.5 text-sm font-semibold text-slate-200 transition-colors hover:border-white/30 hover:bg-white/[0.07] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300">
                Explore Our Pillars <ChevronRight className="h-4 w-4 text-cyan-300" />
              </button>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-slate-500">
              <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-400" /> Six connected defense layers</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-400" /> Interactive working prototype</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl lg:ml-auto">
            <div className="absolute -inset-5 rounded-[2rem] bg-cyan-400/[0.06] blur-3xl" />
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0d141f]/90 p-4 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-5">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-300/10 text-cyan-300"><ShieldCheck className="h-5 w-5" /></div>
                  <div><p className="text-sm font-semibold text-white">ProvenZa Signal Console</p><p className="text-[11px] text-slate-500">Unified defense overview</p></div>
                </div>
                <span className="flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-300"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> LIVE</span>
              </div>
              <div className="grid grid-cols-2 gap-3 py-4">
                <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3"><p className="text-[10px] uppercase tracking-[0.16em] text-slate-500">Signals assessed</p><p className="mt-2 text-2xl font-semibold text-white">6<span className="ml-1 text-sm font-normal text-slate-500">layers</span></p></div>
                <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3"><p className="text-[10px] uppercase tracking-[0.16em] text-slate-500">Safety score</p><p className="mt-2 text-2xl font-semibold text-emerald-300">94<span className="ml-1 text-sm font-normal text-slate-500">/100</span></p></div>
              </div>
              <div className="space-y-2">
                {[
                  { label: 'Communication provenance', value: 'Verified', color: 'text-emerald-300', icon: KeyRound },
                  { label: 'Payment control', value: 'Protected', color: 'text-amber-300', icon: LockKeyhole },
                  { label: 'Threat intelligence', value: 'Monitoring', color: 'text-cyan-300', icon: Activity },
                ].map((item) => {
                  const Icon = item.icon;
                  return <div key={item.label} className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-[#0a1019] px-3 py-3"><Icon className={`h-4 w-4 ${item.color}`} /><span className="flex-1 text-xs text-slate-300">{item.label}</span><span className={`text-[10px] font-semibold uppercase tracking-wider ${item.color}`}>{item.value}</span></div>;
                })}
              </div>
              <div className="mt-4 flex items-center justify-between rounded-xl border border-cyan-300/10 bg-cyan-300/[0.05] px-3 py-3"><div className="flex items-center gap-2 text-xs text-slate-400"><Globe2 className="h-4 w-4 text-cyan-300" /> Signal network synchronized</div><span className="font-mono text-[10px] text-slate-500">00:00:18</span></div>
            </div>
          </div>
        </section>

        <section className="border-y border-amber-300/10 bg-[#0d141c]">
          <div className="flex items-center gap-4 py-3">
            <div className="shrink-0 border-r border-amber-300/20 px-5 text-[10px] font-bold uppercase tracking-[0.18em] text-amber-300 sm:px-8">Headlines have been warning us loudly</div>
            <div className="marquee-mask min-w-0 flex-1">
              <div className="marquee-track marquee-track-slow items-center gap-8 whitespace-nowrap text-xs font-medium text-slate-400">
                {[...warningHeadlines, ...warningHeadlines].map((headline, index) => (
                  <span key={`${headline}-${index}`} className="flex items-center gap-8"><span className="h-1.5 w-1.5 rounded-full bg-amber-300" />{headline}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-white/[0.07] bg-white/[0.015]">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 py-9 sm:grid-cols-3 lg:px-8">
            <div><p className="text-2xl font-semibold text-white">01</p><p className="mt-1 text-sm text-slate-500">Verified communications</p></div>
            <div><p className="text-2xl font-semibold text-white">02</p><p className="mt-1 text-sm text-slate-500">Controlled payments</p></div>
            <div><p className="text-2xl font-semibold text-white">03</p><p className="mt-1 text-sm text-slate-500">Shared threat intelligence</p></div>
          </div>
        </section>

        <section className="border-b border-white/[0.07] bg-[#0a1018] py-10">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="mb-5 flex items-end justify-between gap-4">
              <div><p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">Who we protect</p><h2 className="mt-2 text-xl font-semibold text-white sm:text-2xl">Built for the businesses moving India forward.</h2></div>
              <span className="hidden text-[10px] uppercase tracking-[0.18em] text-slate-600 sm:block">Trusted signals for every growing team</span>
            </div>
          </div>
          <div className="marquee-mask border-y border-white/[0.07] py-4">
            <div className="marquee-track items-center gap-4 whitespace-nowrap text-sm text-slate-300">
              {[...targetCustomers, ...targetCustomers].map((customer, index) => (
                <span key={`${customer}-${index}`} className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2">{customer}</span>
              ))}
            </div>
          </div>
        </section>

        <section id="pillars" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 lg:px-8 lg:py-32">
          <div className="max-w-2xl"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">The ProvenZa framework</p><h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">One security posture, six connected lenses.</h2><p className="mt-5 text-base leading-7 text-slate-400">Explore the working prototype behind each layer. Every module is designed to turn a weak signal into a clear decision.</p></div>
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return <article key={pillar.key} className="group flex min-h-[258px] flex-col rounded-2xl border border-white/[0.09] bg-white/[0.025] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.045]">
                <div className="flex items-start justify-between"><div className={`flex h-11 w-11 items-center justify-center rounded-xl border ${pillar.accentSoft}`}><Icon className={`h-5 w-5 ${pillar.accent}`} /></div><div className="flex items-center gap-2">{pillar.key === 'pillar6' && <span className="rounded-full border border-orange-300/30 bg-orange-300/10 px-2 py-1 text-[9px] font-bold uppercase tracking-wider text-orange-300">Demo</span>}<span className="font-mono text-xs text-slate-600">{pillar.number}</span></div></div>
                <h3 className="mt-6 text-lg font-semibold leading-snug text-white">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">{pillar.description}</p>
                <button onClick={() => openDemo(`/demo/${pillar.key}`)} className={`mt-auto flex items-center gap-2 pt-6 text-xs font-semibold ${pillar.accent} focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300`}>
                  Open live module <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </button>
              </article>;
            })}
          </div>
        </section>

        <section id="about" className="scroll-mt-24 border-y border-white/[0.07] bg-[#0b121c]">
          <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
            <div className="max-w-4xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">About ProvenZa</p>
              <h2 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-emerald-300 sm:text-5xl lg:text-6xl">In an era where trust can be synthesized, ProvenZa makes authenticity absolute.</h2>
            </div>

            <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-x-20">
              <div>
                <h3 className="text-lg font-semibold text-white">Who we are</h3>
                <p className="mt-4 text-sm leading-7 text-slate-400">ProvenZa is a B2B SaaS startup building protection for Indian small and medium businesses against AI-driven impersonation fraud. That means cloned voices, fake video calls, spoofed vendor messages and fake government notices. Our team of three works on one question: how can a business be sure that a message, a call or a payment request is really what it claims to be?</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">Why we’re building this</h3>
                <p className="mt-4 text-sm leading-7 text-slate-400">AI can clone a voice from a few seconds of audio and fake a face on a live video call. Indian SMEs are exposed to this because they rarely have a dedicated security team or a second person who approves large payments. RBI reported ₹48,021 crore in bank fraud in FY26, up 46.4% in a year. One convincing call can be enough to move a payment, and for a small business that loss can be fatal.</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">Our approach</h3>
                <p className="mt-4 text-sm leading-7 text-slate-400">Most tools try to detect fakes, which gets harder every year as AI improves. We ask a different question: can this be proven real, and did more than one person approve it? That question doesn’t get harder as the fakes get better.</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">The six pillars</h3>
                <div className="mt-4 space-y-3 text-sm leading-6 text-slate-400">
                  <p><span className="font-semibold text-emerald-300">Cryptographic Provenance:</span> Messages from verified devices are signed automatically, so genuine instructions can be proven and anything unsigned is treated as unverified.</p>
                  <p><span className="font-semibold text-amber-300">Payment Gatekeeping:</span> High-value payments and new vendors need an independent second approval, so no single person can move money alone.</p>
                  <p><span className="font-semibold text-rose-300">Collective Immunity:</span> Accounts flagged as fraudulent by one business, or in public fraud data, are blocked for every business on the network.</p>
                  <p><span className="font-semibold text-sky-300">Passive Decoys:</span> Decoy contact details catch scammers while they are still researching a company, before they reach a real employee.</p>
                  <p><span className="font-semibold text-cyan-300">Conversational Honeypot Agent <span className="text-[10px] uppercase tracking-wider text-slate-500">(roadmap)</span>:</span> An AI agent that keeps a scammer talking and learns how they operate.</p>
                  <p><span className="font-semibold text-orange-300">Insurtech Flywheel <span className="text-[10px] uppercase tracking-wider text-slate-500">(roadmap)</span>:</span> Real protection data used to support fairer cyber-fraud insurance pricing through a licensed partner.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/[0.08] bg-[#070b12]">
        <div className="mx-auto flex max-w-7xl flex-col gap-7 px-5 py-10 lg:flex-row lg:items-end lg:justify-between lg:px-8">
          <div><div className="flex items-center gap-3"><span className="h-9 w-9 overflow-hidden rounded-lg border border-white/10 bg-black"><img src="/logo_of_provenza copy.jpeg" alt="" className="h-full w-full object-cover" /></span><span className="font-bold tracking-[0.2em] text-white">PROVENZA</span></div><p className="mt-4 max-w-sm text-xs leading-5 text-slate-500">Trust infrastructure for the signals that matter most.</p></div>
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-xs text-slate-400"><button onClick={() => navigateToSection('top')} className="hover:text-white">Home</button><button onClick={() => openDemo()} className="hover:text-white">Explore Demo</button><button onClick={() => navigateToSection('pillars')} className="hover:text-white">Our Pillars</button><button onClick={() => openDemo('/demo/disclaimer')} className="hover:text-white">Disclaimer</button></div>
          <p className="text-xs text-slate-600">Prototype for demonstration purposes. All data is simulated.</p>
        </div>
      </footer>
    </div>
  );
}
