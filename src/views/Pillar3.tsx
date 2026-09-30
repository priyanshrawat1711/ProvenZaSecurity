import { useState } from 'react';
import { useApp } from '@/context';
import {
  Network,
  Plus,
  Search,
  Radio,
  Database,
  Bot,
  Ban,
  ShieldAlert,
  Building2,
  Phone,
  AlertCircle,
  ShieldCheck,
  Globe,
  MessageSquare,
  Mail,
  Landmark,
  Zap,
} from 'lucide-react';

type FilterTab = 'all' | 'pillar1' | 'pillar5' | 'i4c' | 'sme';

interface ThreatRecord {
  id: string;
  entity: string;
  classification: string;
  origin: string;
  status: string;
  statusColor: string;
  icon: typeof Ban;
}

const expandedThreats: ThreatRecord[] = [
  { id: 'xt1', entity: '+91 98888 00000', classification: 'WhatsApp Govt Impersonator', origin: 'Pillar 1 Intercept', status: 'BLOCKED (Network-wide)', statusColor: 'text-crimson-400', icon: MessageSquare },
  { id: 'xt2', entity: 'cfo-urgent@apex-fake-domain.com', classification: 'BEC Domain Spoofing', origin: 'Pillar 1 Intercept', status: 'BLOCKED (Network-wide)', statusColor: 'text-crimson-400', icon: Mail },
  { id: 'xt3', entity: 'https://example.com/gst-verify', classification: 'Phishing URL', origin: 'Pillar 1 Intercept', status: 'BLACKLISTED', statusColor: 'text-crimson-400', icon: Globe },
  { id: 'xt4', entity: 'HDFC A/C 918200045123 (IFSC: HDFC0000123)', classification: 'Mule Account', origin: 'Pillar 5 Honeypot', status: 'FROZEN / REPORTED TO RBI', statusColor: 'text-crimson-400', icon: Landmark },
  { id: 'xt5', entity: '+91 97777 00000', classification: 'Vishing Call Scammer', origin: 'I4C National Feed', status: 'HIGH RISK', statusColor: 'text-crimson-400', icon: Phone },
];

export default function Pillar3() {
  const { threatRegistry, addThreat, pushToast } = useApp();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<FilterTab>('all');
  const [showBroadcast, setShowBroadcast] = useState(false);

  const [fAccount, setFAccount] = useState('');
  const [fIfsc, setFIfsc] = useState('');
  const [fPhone, setFPhone] = useState('');
  const [fCategory, setFCategory] = useState('Fake Invoice');

  const categories = ['Fake Invoice', 'CEO Impersonation', 'Govt Audit Scam', 'Voice Clone Request', 'Mule Account', 'Phishing URL'];

  const handleReport = () => {
    if (!fAccount.trim()) {
      pushToast('Account number required to report threat', 'error');
      return;
    }
    addThreat({
      account: fAccount.trim(),
      bank: fIfsc.trim() ? 'Detected from IFSC' : 'Unknown Bank',
      ifsc: fIfsc.trim(),
      phone: fPhone.trim(),
      source: 'SME Network Report',
      category: fCategory,
    });
    setShowBroadcast(true);
    setTimeout(() => setShowBroadcast(false), 3500);
    pushToast('Threat ingested — 14,280 network nodes immunized in real-time', 'success');
    setFAccount('');
    setFIfsc('');
    setFPhone('');
    setFCategory('Fake Invoice');
  };

  const handleSyncI4C = () => pushToast('I4C database synced — 312 new threat entities ingested', 'success');
  const handleSyncRBI = () => pushToast('RBI Caution Feed synced — 87 new flagged accounts added', 'success');

  const filtered = threatRegistry.filter((t) => {
    const matchSearch =
      !search ||
      t.account.includes(search) ||
      t.ifsc.includes(search) ||
      (t.phone ?? '').includes(search);
    const matchFilter =
      filter === 'all' ||
      (filter === 'sme' && t.source.includes('SME')) ||
      (filter === 'i4c' && (t.source.includes('I4C') || t.source.includes('RBI'))) ||
      (filter === 'pillar1' && t.source.includes('Pillar 1')) ||
      (filter === 'pillar5' && t.source.includes('Honeypot'));
    return matchSearch && matchFilter;
  });

  const sourceIcon = (source: string) => {
    if (source.includes('I4C') || source.includes('RBI')) return Database;
    if (source.includes('Honeypot')) return Bot;
    if (source.includes('Pillar 1')) return MessageSquare;
    return Radio;
  };

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center gap-3">
        <Network className="w-6 h-6 text-crimson-400" />
        <div>
          <h2 className="text-xl font-bold text-white">Pillar 3: Collective Immunity Threat Registry</h2>
          <p className="text-xs text-slate-400">Shared network database — one SME's detection immunizes all nodes</p>
        </div>
      </div>

      {/* Broadcast Banner */}
      {showBroadcast && (
        <div className="flex items-center gap-3 p-3 rounded-xl bg-crimson-500/15 border border-crimson-500/40 animate-slide-in">
          <Radio className="w-5 h-5 text-crimson-400 animate-pulse" />
          <p className="text-sm font-bold text-crimson-400">
            Threat Ingested: 14,280 Network Nodes Immunized In Real-Time
          </p>
        </div>
      )}

      {/* Ingestion Pipeline & Network Sync */}
      <div className="card-surface p-4 space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </span>
            <span className="text-xs font-semibold text-emerald-400">Real-time Webhook Sync Active with I4C (National Cyber Crime Portal) &amp; RBI Caution Feeds</span>
          </div>
        </div>

        {/* Auto-Ingestion Pipeline Tags */}
        <div className="flex flex-wrap gap-2">
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800">
            <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-[11px] text-slate-400">Pillar 1 Auto-Ingestion</span>
            <span className="pill-emerald text-[9px]">ACTIVE</span>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800">
            <Bot className="w-3.5 h-3.5 text-violet-400" />
            <span className="text-[11px] text-slate-400">Pillar 5 Auto-Ingestion</span>
            <span className="pill-violet text-[9px]">ACTIVE</span>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800">
            <Database className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-[11px] text-slate-400">I4C National Feed</span>
            <span className="pill bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 text-[9px]">SYNCED</span>
          </div>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card-surface p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-violet-500/15 flex items-center justify-center">
            <Network className="w-5 h-5 text-violet-400" />
          </div>
          <div>
            <p className="text-2xl font-bold text-white">14,280</p>
            <p className="text-xs text-slate-400">SME Network Nodes Immunized</p>
          </div>
        </div>
        <div className="card-surface p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-crimson-500/15 flex items-center justify-center">
            <Ban className="w-5 h-5 text-crimson-400" />
          </div>
          <div>
            <p className="text-2xl font-bold text-white">8,940</p>
            <p className="text-xs text-slate-400">Total Blocked Fraud Entities</p>
          </div>
        </div>
        <div className="card-surface p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-emerald-500/15 flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          </div>
          <div>
            <p className="text-sm font-bold text-emerald-400">REAL-TIME</p>
            <p className="text-xs text-slate-400">Network Sync Status</p>
          </div>
        </div>
      </div>

      {/* Sync Buttons */}
      <div className="flex gap-3">
        <button onClick={handleSyncI4C} className="btn-ghost flex items-center gap-2">
          <Database className="w-4 h-4 text-cyan-400" />
          Sync I4C Database
        </button>
        <button onClick={handleSyncRBI} className="btn-ghost flex items-center gap-2">
          <Building2 className="w-4 h-4 text-emerald-400" />
          Sync RBI Caution Feed
        </button>
      </div>

      {/* Expanded Threat Intelligence Records Table */}
      <div className="card-surface flex flex-col">
        <div className="p-4 border-b border-slate-800">
          <div className="flex items-center gap-2 mb-3">
            <ShieldAlert className="w-4 h-4 text-crimson-400" />
            <h3 className="text-sm font-semibold text-white">Expanded Threat Intelligence Records</h3>
            <span className="ml-auto pill-crimson">{expandedThreats.length} entries</span>
          </div>
        </div>
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full">
            <thead className="bg-slate-850">
              <tr className="text-left text-[11px] text-slate-500 uppercase tracking-wider border-b border-slate-800">
                <th className="px-4 py-2.5 font-semibold">Entity / Indicator</th>
                <th className="px-4 py-2.5 font-semibold">Threat Classification</th>
                <th className="px-4 py-2.5 font-semibold">Intelligence Origin</th>
                <th className="px-4 py-2.5 font-semibold">Global Status</th>
              </tr>
            </thead>
            <tbody>
              {expandedThreats.map((t) => {
                const Icon = t.icon;
                return (
                  <tr key={t.id} className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <Icon className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <p className="text-xs font-mono text-slate-200">{t.entity}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs text-slate-300">{t.classification}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-[11px] font-semibold ${
                        t.origin.includes('Pillar 1') ? 'text-emerald-400' :
                        t.origin.includes('Pillar 5') ? 'text-violet-400' :
                        'text-cyan-400'
                      }`}>[{t.origin}]</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-bold ${t.statusColor}`}>
                        <span className="inline-block w-2 h-2 rounded-full bg-crimson-500 mr-1.5" />
                        {t.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left: Report Form */}
        <div className="lg:col-span-4 card-surface p-5">
          <div className="flex items-center gap-2 mb-4">
            <ShieldAlert className="w-5 h-5 text-crimson-400" />
            <h3 className="text-sm font-semibold text-white">Report Incident &amp; Immunize Network</h3>
          </div>

          <div className="space-y-3">
            <div>
              <label className="text-xs font-medium text-slate-400 mb-1 block">Scammer Account Number</label>
              <input type="text" value={fAccount} onChange={(e) => setFAccount(e.target.value)} placeholder="e.g. 918200045123" className="input-field font-mono" />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-400 mb-1 block">IFSC Code / UPI ID</label>
              <input type="text" value={fIfsc} onChange={(e) => setFIfsc(e.target.value)} placeholder="e.g. SBIN0001234" className="input-field font-mono" />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-400 mb-1 block">Phone Number</label>
              <input type="text" value={fPhone} onChange={(e) => setFPhone(e.target.value)} placeholder="e.g. +91 98200 00111" className="input-field" />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-400 mb-1 block">Scam Category</label>
              <select value={fCategory} onChange={(e) => setFCategory(e.target.value)} className="input-field">
                {categories.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <button onClick={handleReport} className="btn-crimson w-full flex items-center justify-center gap-2">
              <Plus className="w-4 h-4" />
              Report &amp; Immunize Network
            </button>
          </div>
        </div>

        {/* Right: Live Threat DB Table */}
        <div className="lg:col-span-8 card-surface flex flex-col">
          <div className="p-4 border-b border-slate-800 space-y-3">
            <div className="flex items-center gap-2">
              <Database className="w-4 h-4 text-crimson-400" />
              <h3 className="text-sm font-semibold text-white">Live Shared Threat Database</h3>
              <span className="ml-auto pill-crimson">{filtered.length} entries</span>
            </div>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by bank account, IFSC, or phone..."
                className="input-field pl-9"
              />
            </div>
            <div className="flex gap-1.5 flex-wrap">
              {([
                { key: 'all', label: 'All Records' },
                { key: 'pillar1', label: 'Pillar 1 Intercepts' },
                { key: 'pillar5', label: 'Pillar 5 Honeypot' },
                { key: 'i4c', label: 'I4C / RBI Feeds' },
                { key: 'sme', label: 'SME Network Reports' },
              ] as { key: FilterTab; label: string }[]).map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setFilter(tab.key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    filter === tab.key ? 'bg-slate-800 text-white border border-slate-700' : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto scrollbar-thin max-h-[400px]">
            <table className="w-full">
              <thead className="sticky top-0 bg-slate-850 z-10">
                <tr className="text-left text-[11px] text-slate-500 uppercase tracking-wider border-b border-slate-800">
                  <th className="px-4 py-2.5 font-semibold">Entity Details</th>
                  <th className="px-4 py-2.5 font-semibold">Source Tag</th>
                  <th className="px-4 py-2.5 font-semibold">Detection Date</th>
                  <th className="px-4 py-2.5 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((t) => {
                  const SrcIcon = sourceIcon(t.source);
                  return (
                    <tr key={t.id} className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors">
                      <td className="px-4 py-3">
                        <div className="space-y-0.5">
                          <p className="text-xs font-mono text-slate-200">{t.account}</p>
                          <p className="text-[11px] text-slate-500">{t.bank} • {t.ifsc}</p>
                          {t.phone && <p className="text-[11px] text-slate-500 flex items-center gap-1"><Phone className="w-2.5 h-2.5" />{t.phone}</p>}
                          <span className="inline-block mt-1 px-1.5 py-0.5 rounded text-[10px] bg-slate-800 text-slate-400">{t.category}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5">
                          <SrcIcon className={`w-3.5 h-3.5 ${
                            t.source.includes('I4C') || t.source.includes('RBI') ? 'text-cyan-400' :
                            t.source.includes('Honeypot') ? 'text-violet-400' :
                            t.source.includes('Pillar 1') ? 'text-emerald-400' : 'text-slate-400'
                          }`} />
                          <span className="text-xs text-slate-400">{t.source}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-500 font-mono">{t.date}</td>
                      <td className="px-4 py-3">
                        <span className="pill-crimson text-[10px]">
                          <span className="w-1.5 h-1.5 rounded-full bg-crimson-500" />
                          BLOCKED
                        </span>
                      </td>
                    </tr>
                  );
                })}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-4 py-8 text-center">
                      <AlertCircle className="w-6 h-6 text-slate-600 mx-auto mb-2" />
                      <p className="text-sm text-slate-500">No matching threat entries</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
