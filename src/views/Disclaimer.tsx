import { ShieldAlert, ArrowLeft } from 'lucide-react';
import type { ViewKey } from '@/types';

interface DisclaimerProps {
  onNavigate: (v: ViewKey) => void;
}

export default function Disclaimer({ onNavigate }: DisclaimerProps) {
  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
      <button
        onClick={() => onNavigate('overview')}
        className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-slate-200 transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to Dashboard
      </button>

      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center">
          <ShieldAlert className="w-5 h-5 text-amber-400" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-white">Disclaimer</h1>
          <p className="text-xs text-slate-400">Provenza prototype — demonstration and evaluation purposes only</p>
        </div>
      </div>

      <div className="card-surface p-6 space-y-5">
        <p className="text-sm leading-relaxed text-slate-300">
          Provenza is an early-stage prototype built for demonstration and evaluation purposes only.
          It is not a live, commercially operating product.
        </p>

        <div className="h-px bg-slate-800" />

        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-cyan-400">Simulated Data</h2>
          <p className="text-sm leading-relaxed text-slate-300">
            All data shown on this site — including transaction amounts, bank account numbers, IFSC codes,
            company names, vendor names, risk scores, insurance premiums, and fraud alerts — is simulated
            and fictional. None of it reflects real transactions, real individuals, real businesses, or
            real financial data.
          </p>
        </div>

        <div className="h-px bg-slate-800" />

        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-cyan-400">Third-Party Platforms</h2>
          <p className="text-sm leading-relaxed text-slate-300">
            References to third-party platforms such as Tally, Zoho Books, WhatsApp Business API, and
            similar tools describe intended future integrations only. Provenza is not affiliated with,
            endorsed by, or officially connected to these platforms or their respective owners.
          </p>
        </div>

        <div className="h-px bg-slate-800" />

        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-cyan-400">Conceptual Features</h2>
          <p className="text-sm leading-relaxed text-slate-300">
            Features related to insurance and risk-based premium pricing ('Pillar 6') and AI-driven
            conversational agents ('Pillar 5') are conceptual and represent our product roadmap. They
            are not currently operational, licensed, or available as real services. Provenza does not
            offer, sell, or facilitate insurance products in any jurisdiction at this time.
          </p>
        </div>

        <div className="h-px bg-slate-800" />

        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-cyan-400">Purpose</h2>
          <p className="text-sm leading-relaxed text-slate-300">
            This site and its contents are provided for illustrative and evaluative purposes as part of
            a startup/business-plan competition submission.
          </p>
        </div>
      </div>
    </div>
  );
}
