import { useState } from 'react';
import { useApp } from '@/context';
import type { ViewKey } from '@/types';
import {
  ShieldCheck,
  AlertTriangle,
  Network,
  KeyRound,
  CreditCard,
  Radar,
  Bot,
  TrendingUp,
  ArrowRight,
  Activity,
  Cpu,
  Lock,
  Eye,
  Database,
  Building2,
  IndianRupee,
  Ban,
  Clock,
  Siren,
  X,
  CheckCircle2,
  Zap,
  FileText,
  Wifi,
} from 'lucide-react';

interface Props {
  onNavigate: (v: ViewKey) => void;
}

export default function OverviewDashboard({ onNavigate }: Props) {
  const { threatRegistry, telemetryState, pushToast } = useApp();
  const [showLockout, setShowLockout] = useState(false);
  const [lockoutActive, setLockoutActive] = useState(false);

  const activePillars = Object.values(telemetryState).filter(Boolean).length;

  const metrics = [
    {
      icon: IndianRupee,
      iconColor: 'text-emerald-400',
      glow: 'bg-emerald-500/10',
      label: 'Payments Verified Today',
      value: '₹12,45,000',
      sub: '18 Transactions • 100% Cryptographically Signed',
      badge: '+12% vs Yesterday',
      badgeClass: 'pill-emerald',
    },
    {
      icon: Ban,
      iconColor: 'text-crimson-400',
      glow: 'bg-crimson-500/10',
      label: 'Blocked Threats Today',
      value: '3 Fraud Attempts',
      sub: '₹8,50,000 Saved • 2 Scammers Added to Network DB',
      badge: 'HIGH RISK PREVENTED',
      badgeClass: 'pill-crimson',
    },
    {
      icon: Clock,
      iconColor: 'text-gold-400',
      glow: 'bg-gold-500/10',
      label: 'Pending Gatekeeper Approvals',
      value: '1 Voucher',
      sub: 'Amount: ₹3,50,000 (Vendor: Acme Logistics)',
      badge: 'Requires CFO Action',
      badgeClass: 'pill-gold',
    },
    {
      icon: Radar,
      iconColor: 'text-cyan-400',
      glow: 'bg-cyan-500/10',
      label: 'Decoy Recon Pings',
      value: '4 Passive Intercepts',
      sub: '1 Auto-Pushed to Pillar 3 Threat Registry',
      badge: 'Zero False Positive',
      badgeClass: 'pill bg-cyan-500/15 text-cyan-400 border border-cyan-500/30',
    },
    {
      icon: TrendingUp,
      iconColor: 'text-violet-400',
      glow: 'bg-violet-500/10',
      label: 'Security Safety Score',
      value: '94 / 100',
      sub: 'Grade A+ Optimal • -22% Cyber Insurance Premium Offset',
      badge: 'Pillar 6 Telemetry',
      badgeClass: 'pill-violet',
    },
  ];

  const pillars: { key: ViewKey; title: string; status: string; statusColor: string; desc: string; icon: typeof KeyRound; color: string; bg: string }[] = [
    { key: 'pillar1', title: 'Channel Provenance', status: 'ACTIVE', statusColor: 'text-emerald-400', desc: '128 Verified Messages (WhatsApp, Email, Slack) • Hardware Keys Active', icon: KeyRound, color: 'text-emerald-400', bg: 'from-emerald-600/20 to-emerald-600/5' },
    { key: 'pillar2', title: 'Payment Gatekeeper', status: '1 PENDING', statusColor: 'text-gold-400', desc: '1 High-Value Voucher Pending CFO Approval • Threshold: ₹50,000', icon: CreditCard, color: 'text-gold-400', bg: 'from-gold-600/20 to-gold-600/5' },
    { key: 'pillar3', title: 'Threat Registry', status: 'SYNCED', statusColor: 'text-emerald-400', desc: '8,940 Network Threat Entities Blocked • I4C & RBI Feeds Live', icon: Network, color: 'text-crimson-400', bg: 'from-crimson-600/20 to-crimson-600/5' },
    { key: 'pillar4', title: 'Decoy Recon', status: 'MONITORING', statusColor: 'text-emerald-400', desc: '2 Recon Pings Trapped This Week • Passive Decoy Lines Active', icon: Radar, color: 'text-violet-400', bg: 'from-violet-600/20 to-violet-600/5' },
    { key: 'pillar5', title: 'AI Honeypot', status: 'ENGAGED', statusColor: 'text-violet-400', desc: '1 Scammer Trapped on LinkedIn InMail • A/C Credentials Extracted', icon: Bot, color: 'text-linkedin-400', bg: 'from-linkedin-600/20 to-linkedin-600/5' },
    { key: 'pillar6', title: 'Insurtech Telemetry', status: 'CERTIFIED', statusColor: 'text-emerald-400', desc: 'Annual Savings: ₹11,000 • Net Platform Cost: ₹4,000/yr', icon: TrendingUp, color: 'text-gold-400', bg: 'from-gold-600/20 to-gold-600/5' },
  ];

  const activityFeed = [
    { time: '10:42 AM', pillar: 'Pillar 1', icon: ShieldCheck, iconColor: 'text-emerald-400', text: 'CFO Rajesh Sharma (+91 99999 00000) verified via StrongBox Key #8821 (WhatsApp).' },
    { time: '10:15 AM', pillar: 'Pillar 3 & 5', icon: Ban, iconColor: 'text-crimson-400', text: 'Scammer HDFC A/C 918200045123 extracted by AI Honeypot and blocked network-wide.' },
    { time: '09:30 AM', pillar: 'Pillar 2', icon: AlertTriangle, iconColor: 'text-gold-400', text: 'Tally Voucher #VCH-9901 for ₹3,50,000 flagged for dual-approval (New Vendor).' },
    { time: '08:12 AM', pillar: 'Pillar 4', icon: Eye, iconColor: 'text-violet-400', text: 'Passive Recon Ping trapped from IP 185.220.101.5 on decoy CFO line.' },
  ];

  const handleLockout = () => {
    setLockoutActive(true);
    setShowLockout(false);
    pushToast('Emergency Threat Lockout activated — all outgoing Tally/Zoho disbursements paused', 'error');
  };

  return (
    <div className="space-y-5 animate-fade-in">
      {/* 1. Top-Level Status Summary Strip */}
      <div className="card-surface p-4 flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center">
            <Building2 className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <p className="text-sm font-bold text-white">Apex Industrial Solutions Pvt Ltd</p>
            <p className="text-[11px] text-slate-500">GSTIN: 22AAAAA0000A1Z5</p>
          </div>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
          </span>
          <span className="text-xs font-semibold text-emerald-400">SYSTEM STATUS: FULLY PROTECTED | RBI &amp; I4C SYNC ACTIVE</span>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-slate-400">
          <Clock className="w-3.5 h-3.5 text-cyan-400" />
          <span>Last Telemetry Refresh: <span className="text-cyan-400 font-semibold">Just Now (Live)</span></span>
        </div>

        <button
          onClick={() => setShowLockout(true)}
          className="ml-auto flex items-center gap-2 px-3 py-1.5 rounded-lg border border-crimson-500/50 text-crimson-400 hover:bg-crimson-500/10 transition-colors text-xs font-bold"
        >
          <Siren className="w-4 h-4" />
          Emergency Threat Lockout
        </button>
      </div>

      {lockoutActive && (
        <div className="flex items-center gap-3 p-3 rounded-xl bg-crimson-500/15 border border-crimson-500/40 animate-scale-in">
          <Siren className="w-5 h-5 text-crimson-400 animate-pulse" />
          <p className="text-sm font-bold text-crimson-400">LOCKOUT ACTIVE — All outgoing Tally/Zoho disbursements have been paused.</p>
          <button onClick={() => { setLockoutActive(false); pushToast('Threat lockout lifted — disbursements resumed', 'success'); }} className="ml-auto btn-ghost text-xs">
            Lift Lockout
          </button>
        </div>
      )}

      {/* 2. Key Metrics Row (5 cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {metrics.map((m) => {
          const Icon = m.icon;
          return (
            <div key={m.label} className="card-surface p-4 relative overflow-hidden">
              <div className={`absolute top-0 right-0 w-20 h-20 ${m.glow} rounded-full blur-2xl`} />
              <div className="flex items-center gap-2 mb-2">
                <Icon className={`w-4 h-4 ${m.iconColor}`} />
                <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider leading-tight">{m.label}</span>
              </div>
              <p className="text-lg font-bold text-white leading-tight">{m.value}</p>
              <p className="text-[11px] text-slate-500 mt-1 leading-snug">{m.sub}</p>
              <span className={`${m.badgeClass} text-[10px] mt-2`}>{m.badge}</span>
            </div>
          );
        })}
      </div>

      {/* 3. Six-Pillar Defense Grid */}
      <div>
        <h3 className="text-sm font-semibold text-slate-300 mb-3 uppercase tracking-wider">Six-Pillar Defense Grid</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {pillars.map((p) => {
            const Icon = p.icon;
            return (
              <button
                key={p.key}
                onClick={() => onNavigate(p.key)}
                className={`card-surface-hover p-4 text-left bg-gradient-to-br ${p.bg} group`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center">
                    <Icon className={`w-4.5 h-4.5 ${p.color}`} />
                  </div>
                  <span className={`text-xs font-bold ${p.statusColor}`}>{p.status}</span>
                </div>
                <h4 className="text-sm font-semibold text-white">{p.title}</h4>
                <p className="text-[11px] text-slate-400 mt-1 leading-snug">{p.desc}</p>
                <div className="flex items-center gap-1 mt-2 text-[11px] text-slate-500 group-hover:text-slate-300 transition-colors">
                  Open pillar <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Live Activity Feed & Action Center */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Activity Stream (2/3) */}
        <div className="lg:col-span-2 card-surface p-5">
          <div className="flex items-center gap-2 mb-4">
            <Activity className="w-4 h-4 text-cyan-400" />
            <h3 className="text-sm font-semibold text-white">Live Recent Activity Feed</h3>
            <span className="ml-auto pill bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" /> LIVE
            </span>
          </div>
          <div className="space-y-3">
            {activityFeed.map((a, i) => {
              const Icon = a.icon;
              return (
                <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-slate-900 border border-slate-800">
                  <div className="flex flex-col items-center gap-1 shrink-0">
                    <Icon className={`w-4 h-4 ${a.iconColor}`} />
                    <span className="text-[10px] text-slate-500 font-mono">{a.time}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-slate-300">{a.pillar}</p>
                    <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{a.text}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Threat Registry Snapshot */}
          <div className="mt-4 pt-4 border-t border-slate-800">
            <div className="flex items-center gap-2 mb-3">
              <Database className="w-4 h-4 text-crimson-400" />
              <h4 className="text-xs font-semibold text-slate-300">Threat Registry Snapshot</h4>
              <span className="ml-auto pill-crimson text-[10px]">{threatRegistry.length} entries</span>
            </div>
            <div className="space-y-2 max-h-32 overflow-y-auto scrollbar-thin">
              {threatRegistry.slice(0, 4).map((t) => (
                <div key={t.id} className="flex items-center gap-3 p-2 rounded-lg bg-slate-900 border border-slate-800">
                  <div className="w-2 h-2 rounded-full bg-crimson-500 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-mono text-slate-300 truncate">A/C: {t.account}</p>
                    <p className="text-[10px] text-slate-500">{t.bank} • {t.source}</p>
                  </div>
                  <span className="pill-crimson text-[9px]">BLOCKED</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Action Center (1/3) */}
        <div className="space-y-4">
          {/* Urgent Action Banner */}
          <div className="card-surface p-5 border-gold-500/40 ring-1 ring-gold-500/20" style={{ borderColor: 'rgba(245, 158, 11, 0.4)' }}>
            <div className="flex items-center gap-2 mb-3">
              <Lock className="w-5 h-5 text-gold-400" />
              <h3 className="text-sm font-semibold text-white">Action Required</h3>
              <span className="ml-auto pill-gold text-[10px]">URGENT</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed mb-3">
              Payment Voucher <span className="text-gold-400 font-semibold">#VCH-9901</span> (₹3,50,000) exceeds threshold and targets an unverified beneficiary.
            </p>
            <button
              onClick={() => onNavigate('pillar2')}
              className="btn-gold w-full flex items-center justify-center gap-2 text-xs"
            >
              <FileText className="w-3.5 h-3.5" />
              Review &amp; Approve Payment
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Active Defense Modules */}
          <div className="card-surface p-5">
            <div className="flex items-center gap-2 mb-3">
              <Cpu className="w-4 h-4 text-emerald-400" />
              <h3 className="text-sm font-semibold text-white">Active Defense Modules</h3>
            </div>
            <div className="space-y-2">
              {[
                { label: 'Hardware Enclave (StrongBox)', icon: Lock, active: telemetryState.pillar1 },
                { label: 'Tally/Zoho Gatekeeper', icon: ShieldCheck, active: telemetryState.pillar2 },
                { label: 'I4C / RBI Threat Sync', icon: Network, active: telemetryState.pillar3 },
                { label: 'Decoys & AI Honeypot', icon: Eye, active: telemetryState.pillar4 },
              ].map((m) => {
                const Icon = m.icon;
                return (
                  <div key={m.label} className="flex items-center gap-2.5 p-2 rounded-lg bg-slate-900 border border-slate-800">
                    <Icon className={`w-3.5 h-3.5 ${m.active ? 'text-emerald-400' : 'text-slate-600'}`} />
                    <span className="text-[11px] text-slate-300 flex-1">{m.label}</span>
                    <span className={`pill ${m.active ? 'pill-emerald' : 'pill-neutral'} text-[9px]`}>
                      {m.active ? 'ACTIVE' : 'OFFLINE'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="card-surface p-5">
            <div className="flex items-center gap-2 mb-3">
              <Zap className="w-4 h-4 text-violet-400" />
              <h3 className="text-sm font-semibold text-white">Network Quick Stats</h3>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                <p className="text-lg font-bold text-white">1,420</p>
                <p className="text-[10px] text-slate-500">SMEs Protected</p>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                <p className="text-lg font-bold text-white">8,940</p>
                <p className="text-[10px] text-slate-500">Threats Blocked</p>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                <p className="text-lg font-bold text-emerald-400">{activePillars}/4</p>
                <p className="text-[10px] text-slate-500">Pillars Active</p>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                <p className="text-lg font-bold text-gold-400">₹11K</p>
                <p className="text-[10px] text-slate-500">Insurance Saved</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Emergency Lockout Modal */}
      {showLockout && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in" onClick={() => setShowLockout(false)}>
          <div className="w-full max-w-md bg-slate-850 border border-crimson-500/40 rounded-2xl shadow-2xl animate-scale-in" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-5 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Siren className="w-5 h-5 text-crimson-400" />
                <h3 className="text-lg font-bold text-white">Emergency Threat Lockout</h3>
              </div>
              <button onClick={() => setShowLockout(false)} className="text-slate-500 hover:text-slate-300">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-sm text-slate-300 leading-relaxed">
                This will immediately <span className="text-crimson-400 font-semibold">pause all outgoing Tally/Zoho disbursements</span> and freeze the payment gatekeeper.
              </p>
              <p className="text-xs text-slate-500">No payments will be processed until the lockout is manually lifted by an authorized administrator.</p>
              <div className="flex gap-3 pt-2">
                <button onClick={() => setShowLockout(false)} className="btn-ghost flex-1 text-xs">Cancel</button>
                <button onClick={handleLockout} className="btn-crimson flex-1 text-xs flex items-center justify-center gap-2">
                  <Siren className="w-3.5 h-3.5" />
                  Activate Lockout
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
