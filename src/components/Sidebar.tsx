import type { ViewKey } from '@/types';
import {
  LayoutDashboard,
  KeyRound,
  ShieldCheck,
  Network,
  Radar,
  Bot,
  TrendingUp,
} from 'lucide-react';

interface SidebarProps {
  active: ViewKey;
  onSelect: (v: ViewKey) => void;
}

const items: { key: ViewKey; label: string; icon: typeof LayoutDashboard; color: string }[] = [
  { key: 'overview', label: 'Overview Dashboard', icon: LayoutDashboard, color: 'text-cyan-400' },
  { key: 'pillar1', label: 'Pillar 1: Cryptographic Provenance', icon: KeyRound, color: 'text-emerald-400' },
  { key: 'pillar2', label: 'Pillar 2: Payment Gatekeeper', icon: ShieldCheck, color: 'text-gold-400' },
  { key: 'pillar3', label: 'Pillar 3: Threat Registry', icon: Network, color: 'text-crimson-400' },
  { key: 'pillar4', label: 'Pillar 4: Recon Decoys', icon: Radar, color: 'text-violet-400' },
  { key: 'pillar5', label: 'Pillar 5: AI Honeypot', icon: Bot, color: 'text-linkedin-400' },
  { key: 'pillar6', label: 'Pillar 6: Insurtech Telemetry', icon: TrendingUp, color: 'text-gold-400' },
];

export default function Sidebar({ active, onSelect }: SidebarProps) {
  return (
    <aside className="w-64 shrink-0 bg-slate-900 border-r border-slate-800 flex flex-col">
      <nav className="flex-1 px-2.5 py-3 space-y-0.5 overflow-y-auto scrollbar-thin">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.key;
          return (
            <button
              key={item.key}
              onClick={() => onSelect(item.key)}
              className={`nav-item w-full text-left ${isActive ? 'nav-item-active' : 'nav-item-inactive'}`}
            >
              <Icon className={`w-4 h-4 shrink-0 ${isActive ? item.color : 'text-slate-500'}`} />
              <span className="leading-tight">{item.label}</span>
              {isActive && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-emerald-400" />}
            </button>
          );
        })}
      </nav>
      <div className="px-3 py-3 border-t border-slate-800">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>ProvenZa v2.4 • Secure Session</span>
        </div>
      </div>
    </aside>
  );
}
