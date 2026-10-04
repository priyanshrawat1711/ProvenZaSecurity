import type { ViewKey } from '@/types';

interface FooterProps {
  onNavigate: (v: ViewKey) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="px-5 py-2.5 bg-slate-900 border-t border-slate-800 shrink-0">
      <div className="flex items-center justify-between gap-4">
        <p className="text-[11px] text-slate-500 leading-tight">
          Prototype for demonstration purposes. All data is simulated.{' '}
          <button
            onClick={() => onNavigate('disclaimer')}
            className="text-cyan-400 hover:text-cyan-300 underline underline-offset-2 transition-colors"
          >
            See full Disclaimer.
          </button>
        </p>
        <span className="text-[10px] text-slate-600 shrink-0">ProvenZa v2.4</span>
      </div>
    </footer>
  );
}
