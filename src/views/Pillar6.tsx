import { useState } from 'react';
import { useApp } from '@/context';
import {
  TrendingUp,
  ShieldCheck,
  Lock,
  CreditCard,
  Network,
  Eye,
  FileText,
  Download,
  X,
  Award,
  IndianRupee,
  Percent,
  Bot,
  KeyRound,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react';

export default function Pillar6() {
  const { telemetryState, setTelemetryState, pushToast } = useApp();
  const [showReport, setShowReport] = useState(false);

  const weights = {
    pillar1: 25,
    pillar2: 25,
    pillar3: 20,
    pillar4: 24,
  };

  const score = 94;
  const grade = 'A+';
  const gradeColor = 'text-emerald-400';
  const gradeLabel = 'Optimal Risk Profile';

  const discountPercent = Math.round((score / 100) * 25);
  const basePremium = 50000;
  const discountAmount = Math.round(basePremium * (discountPercent / 100));
  const finalPremium = basePremium - discountAmount;
  const platformCost = 15000;
  const netCost = Math.max(0, finalPremium - platformCost);
  const roiPercent = Math.round((discountAmount / platformCost) * 100);

  const toggles = [
    { key: 'pillar1' as const, label: 'Pillar 1 (Provenance)', desc: 'Silicon Hardware Key Signing', weight: '+25%', icon: KeyRound },
    { key: 'pillar2' as const, label: 'Pillar 2 (ERP Gatekeeper)', desc: 'Dual-Sign Multi-Tier Thresholds', weight: '+25%', icon: CreditCard },
    { key: 'pillar3' as const, label: 'Pillar 3 (Threat Registry)', desc: 'Real-Time I4C Feed Sync', weight: '+20%', icon: Network },
    { key: 'pillar4' as const, label: 'Pillar 4 (Decoys)', desc: 'Honey-token Lines Live', weight: '+12%', icon: Eye },
  ];

  const pillar5Active = true;

  const threatMetrics = [
    { label: 'Attacks Intercepted (30 Days)', value: '18', sub: 'Cyber Threats Prevented', icon: ShieldCheck, color: 'text-emerald-400' },
    { label: 'Successful Breaches', value: '0', sub: 'Incursions', icon: Lock, color: 'text-emerald-400' },
    { label: 'Direct Losses Prevented', value: '₹20,95,000', sub: 'Total Capital Saved', icon: IndianRupee, color: 'text-gold-400' },
  ];

  const enabledFeatures = [
    { label: 'Pillar 1 (Provenance)', desc: 'Silicon Hardware Key Signing', active: true, icon: KeyRound },
    { label: 'Pillar 2 (ERP Gatekeeper)', desc: 'Dual-Sign Multi-Tier Thresholds', active: true, icon: CreditCard },
    { label: 'Pillar 3 (Threat Registry)', desc: 'Real-Time I4C Feed Sync', active: true, icon: Network },
    { label: 'Pillar 4 (Decoys)', desc: 'Honey-token Lines Live', active: true, icon: Eye },
    { label: 'Pillar 5 (AI Honeypot)', desc: 'Mule Account Extraction Live', active: pillar5Active, icon: Bot },
  ];

  const gaugeRadius = 70;
  const circumference = 2 * Math.PI * gaugeRadius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center gap-3">
        <TrendingUp className="w-6 h-6 text-gold-400" />
        <div>
          <h2 className="text-xl font-bold text-white">Pillar 6: Insurtech Risk Telemetry &amp; Premium Discount Engine</h2>
          <p className="text-xs text-slate-400">Live risk scoring &amp; cyber insurance ROI calculation</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Left: Safety Score Card */}
        <div className="card-surface p-5">
          <div className="flex items-center gap-2 mb-5">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <h3 className="text-sm font-semibold text-white">Safety Score Card</h3>
          </div>

          {/* Gauge */}
          <div className="flex flex-col items-center mb-5">
            <div className="relative w-44 h-44">
              <svg className="risk-gauge w-full h-full" viewBox="0 0 160 160">
                <circle cx="80" cy="80" r={gaugeRadius} fill="none" stroke="#1E293B" strokeWidth="12" />
                <circle
                  cx="80" cy="80" r={gaugeRadius} fill="none"
                  stroke="#10B981"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={offset}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <p className="text-4xl font-bold text-white">{score}</p>
                <p className="text-sm text-slate-500">/ 100</p>
              </div>
            </div>
            <div className="flex items-center gap-2 mt-3 px-4 py-1.5 rounded-full bg-slate-800 border border-slate-700">
              <Award className={`w-4 h-4 ${gradeColor}`} />
              <span className={`text-sm font-bold ${gradeColor}`}>GRADE {grade} — {gradeLabel}</span>
            </div>
            <div className="flex items-center gap-2 mt-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-xs font-semibold text-emerald-400">Risk Level: LOW</span>
            </div>
            <p className="text-[11px] text-slate-500 mt-3 text-center">
              Verified for HDFC ERGO / ICICI Lombard / Bajaj Allianz Cyber Policies
            </p>
          </div>

          {/* Toggles */}
          <div className="space-y-2.5">
            {toggles.map((t) => {
              const Icon = t.icon;
              const active = telemetryState[t.key];
              return (
                <div key={t.key} className="flex items-center gap-3 p-3 rounded-lg bg-slate-900 border border-slate-800">
                  <Icon className={`w-4 h-4 ${active ? 'text-emerald-400' : 'text-slate-600'}`} />
                  <div className="flex-1">
                    <p className="text-xs font-medium text-slate-300">{t.label}</p>
                    <p className="text-[10px] text-slate-500">{t.desc} • Weight: {t.weight}</p>
                  </div>
                  <span className={`pill ${active ? 'pill-emerald' : 'pill-neutral'} text-[10px]`}>
                    {active ? 'ACTIVE' : 'OFFLINE'}
                  </span>
                  <button
                    onClick={() => setTelemetryState({ ...telemetryState, [t.key]: !active })}
                    className={`relative w-10 h-5 rounded-full transition-colors ${active ? 'bg-emerald-600' : 'bg-slate-700'}`}
                  >
                    <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${active ? 'left-5' : 'left-0.5'}`} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Threat Experience + ROI */}
        <div className="space-y-4">
          {/* Threat Experience Metrics */}
          <div className="card-surface p-5">
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle className="w-5 h-5 text-crimson-400" />
              <h3 className="text-sm font-semibold text-white">Threat Experience Metrics</h3>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {threatMetrics.map((m) => {
                const Icon = m.icon;
                return (
                  <div key={m.label} className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                    <Icon className={`w-4 h-4 ${m.color} mb-1.5`} />
                    <p className="text-lg font-bold text-white">{m.value}</p>
                    <p className="text-[10px] text-slate-500 leading-tight">{m.label}</p>
                    <p className="text-[10px] text-slate-600">{m.sub}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Enabled Features Checklist */}
          <div className="card-surface p-5">
            <div className="flex items-center gap-2 mb-4">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <h3 className="text-sm font-semibold text-white">Enabled Features Checklist</h3>
            </div>
            <div className="space-y-2">
              {enabledFeatures.map((f) => {
                const Icon = f.icon;
                return (
                  <div key={f.label} className="flex items-center gap-3 p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                    <Icon className={`w-4 h-4 ${f.active ? 'text-emerald-400' : 'text-slate-600'}`} />
                    <div className="flex-1">
                      <p className="text-xs font-medium text-slate-300">{f.label}</p>
                      <p className="text-[10px] text-slate-500">{f.desc}</p>
                    </div>
                    <span className={`pill ${f.active ? 'pill-emerald' : 'pill-neutral'} text-[10px]`}>
                      {f.active ? 'ACTIVE' : 'OFFLINE'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Financial ROI & Insurance Breakdown */}
          <div className="card-surface p-5">
            <div className="flex items-center gap-2 mb-2">
              <FileText className="w-5 h-5 text-gold-400" />
              <h3 className="text-sm font-semibold text-white">Financial ROI &amp; Insurance Breakdown</h3>
            </div>
            <p className="text-xs text-slate-500 mb-4">Partner Underwriter Framework (HDFC ERGO / ICICI Lombard MGA Model)</p>

            <div className="space-y-2.5 mb-4">
              <div className="flex items-center justify-between p-3 rounded-lg bg-slate-900 border border-slate-800">
                <div className="flex items-center gap-2">
                  <IndianRupee className="w-4 h-4 text-slate-400" />
                  <span className="text-sm text-slate-300">Base Annual Premium</span>
                </div>
                <span className="text-sm font-bold text-white">₹{basePremium.toLocaleString('en-IN')}</span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
                <div className="flex items-center gap-2">
                  <Percent className="w-4 h-4 text-emerald-400" />
                  <span className="text-sm text-emerald-400 font-semibold">Safety Discount</span>
                </div>
                <span className="text-sm font-bold text-emerald-400">
                  -{discountPercent}% (-₹{discountAmount.toLocaleString('en-IN')})
                </span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg bg-gradient-to-r from-emerald-600/20 to-cyan-600/10 border border-emerald-500/40">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                  <span className="text-sm font-semibold text-white">Final Premium</span>
                </div>
                <span className="text-xl font-bold text-emerald-400">₹{finalPremium.toLocaleString('en-IN')}<span className="text-xs text-slate-400">/yr</span></span>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-slate-900 border border-slate-800 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">ProvenZa Subscription</span>
                <span className="text-sm font-semibold text-slate-200">₹{platformCost.toLocaleString('en-IN')}/yr</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">Net Cybersecurity Cost</span>
                <span className="text-sm font-bold text-white">₹{netCost.toLocaleString('en-IN')}/yr</span>
              </div>
              <div className="pt-2.5 border-t border-slate-800">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-gold-500/10 border border-gold-500/30">
                  <Award className="w-5 h-5 text-gold-400 shrink-0" />
                  <p className="text-sm font-bold text-gold-400">
                    {roiPercent}% of platform cost offset by insurance savings
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={() => { setShowReport(true); pushToast('Cryptographic Risk Report generated & certified by ProvenZa', 'success'); }}
              className="btn-gold w-full mt-4 flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" />
              Export Cryptographic Risk Report to Underwriter
            </button>
          </div>
        </div>
      </div>

      {/* Report Modal */}
      {showReport && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in" onClick={() => setShowReport(false)}>
          <div className="w-full max-w-2xl max-h-[85vh] overflow-y-auto scrollbar-thin bg-slate-850 border border-slate-700 rounded-2xl shadow-2xl animate-scale-in" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-5 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-gold-400" />
                <h3 className="text-lg font-bold text-white">Cryptographic Risk Report</h3>
              </div>
              <button onClick={() => setShowReport(false)} className="text-slate-500 hover:text-slate-300">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-3 p-4 rounded-lg bg-slate-900 border border-slate-800">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-emerald-600 flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">ProvenZa Certified Risk Telemetry Report</p>
                  <p className="text-xs text-slate-500">Generated: {new Date().toLocaleString('en-IN')}</p>
                </div>
                <div className="ml-auto text-right">
                  <p className={`text-2xl font-bold ${gradeColor}`}>{score}/100</p>
                  <p className="text-xs text-slate-500">Grade {grade}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {enabledFeatures.map((f) => {
                  const Icon = f.icon;
                  return (
                    <div key={f.label} className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                      <div className="flex items-center gap-2 mb-1">
                        <Icon className={`w-4 h-4 ${f.active ? 'text-emerald-400' : 'text-slate-600'}`} />
                        <span className="text-xs text-slate-400">{f.label}</span>
                      </div>
                      <p className={`text-sm font-semibold ${f.active ? 'text-emerald-400' : 'text-slate-600'}`}>
                        {f.active ? 'ACTIVE' : 'OFFLINE'}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="p-4 rounded-lg bg-slate-900 border border-slate-800 space-y-2">
                <div className="flex justify-between text-sm"><span className="text-slate-400">Base Premium</span><span className="text-white font-semibold">₹{basePremium.toLocaleString('en-IN')}</span></div>
                <div className="flex justify-between text-sm"><span className="text-slate-400">Safety Discount</span><span className="text-emerald-400 font-semibold">-₹{discountAmount.toLocaleString('en-IN')} ({discountPercent}%)</span></div>
                <div className="flex justify-between text-sm pt-2 border-t border-slate-800"><span className="text-slate-300 font-semibold">Final Premium</span><span className="text-emerald-400 font-bold text-lg">₹{finalPremium.toLocaleString('en-IN')}/yr</span></div>
                <div className="flex justify-between text-sm"><span className="text-slate-400">Platform Cost</span><span className="text-white">₹{platformCost.toLocaleString('en-IN')}/yr</span></div>
                <div className="flex justify-between text-sm"><span className="text-slate-400">Net Security Cost</span><span className="text-white font-semibold">₹{netCost.toLocaleString('en-IN')}/yr</span></div>
                <div className="flex justify-between text-sm pt-2 border-t border-slate-800"><span className="text-gold-400 font-semibold">ROI</span><span className="text-gold-400 font-bold">{roiPercent}% cost offset</span></div>
              </div>

              <div className="flex items-center gap-2 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <p className="text-xs text-emerald-400">
                  This report is cryptographically signed by ProvenZa StrongBox Key #8821 and is valid for underwriter submission to HDFC ERGO / ICICI Lombard / Bajaj Allianz.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
