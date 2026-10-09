import { Activity, ShieldCheck } from 'lucide-react';

interface HeaderProps {
  onBack: () => void;
}

export default function Header({ onBack }: HeaderProps) {
  return (
    <header className="flex shrink-0 items-center justify-between border-b border-slate-800 bg-slate-900 px-5 py-3">
      <button
        onClick={onBack}
        className="group flex items-center gap-3 rounded-lg text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
        aria-label="Return to Provenza landing page"
      >
        <div className="relative h-10 w-10 overflow-hidden rounded-xl bg-black shadow-lg shadow-emerald-500/20">
          <img src="/logo_of_provenza.jpeg" alt="Provenza logo" className="h-full w-full object-cover" />
        </div>
        <div>
          <h1 className="text-lg font-bold leading-tight tracking-tight text-white group-hover:text-cyan-100">
            Proven<span className="text-cyan-400">Za</span>
          </h1>
          <p className="text-[11px] leading-tight text-slate-400">Zero-Trust Payment Defense &amp; Insurtech Platform</p>
        </div>
      </button>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-850 px-3 py-1.5">
          <Activity className="h-4 w-4 animate-pulse text-emerald-400" />
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="text-xs font-semibold text-slate-300">Network Defense Active</span>
            <span className="text-slate-600">|</span>
            <span className="text-xs font-medium text-emerald-400">RBI / I4C Feed Connected</span>
          </div>
        </div>
        <ShieldCheck className="h-5 w-5 text-emerald-500" />
      </div>
    </header>
  );
}
