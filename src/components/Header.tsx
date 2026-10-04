import { ShieldCheck, Activity } from 'lucide-react';

export default function Header() {
  return (
    <header className="flex items-center justify-between px-5 py-3 bg-slate-900 border-b border-slate-800 shrink-0">
      <div className="flex items-center gap-3">
        <div className="relative w-10 h-10 rounded-xl overflow-hidden bg-black shadow-lg shadow-emerald-500/20">
          <img
            src="/logo_of_provenza.jpeg"
            alt="Provenza logo"
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <h1 className="text-lg font-bold text-white leading-tight tracking-tight">
            Proven<span className="text-cyan-400">Za</span>
          </h1>
          <p className="text-[11px] text-slate-400 leading-tight">
            Zero-Trust Payment Defense &amp; Insurtech Platform
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-850 border border-slate-800">
          <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-xs font-semibold text-slate-300">
              Network Defense Active
            </span>
            <span className="text-slate-600">|</span>
            <span className="text-xs font-medium text-emerald-400">
              RBI / I4C Feed Connected
            </span>
          </div>
        </div>
        <ShieldCheck className="w-5 h-5 text-emerald-500" />
      </div>
    </header>
  );
}
