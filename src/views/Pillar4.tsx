import { useState } from 'react';
import { useApp } from '@/context';
import {
  Radar,
  Mail,
  Phone,
  ShieldCheck,
  Crosshair,
  ArrowRight,
  Send,
  Wifi,
  MapPin,
  Globe,
  Building2,
  Eye,
  Bug,
  Server,
  Activity,
  Target,
} from 'lucide-react';

interface InterceptLog {
  id: string;
  time: string;
  type: string;
  icon: typeof Eye;
  description: string;
}

const seedIntercepts: InterceptLog[] = [
  { id: 'il-1', time: '10:14 AM', type: 'Port Scan & Scrape', icon: Bug, description: 'IP 185.220.101.5 scraped hidden trap cfo-direct@apex-decoy.com. Origin tagged as VPN exit node.' },
  { id: 'il-2', time: '09:30 AM', type: 'WhatsApp Recon Ping', icon: MessageSquare, description: 'Unsolicited message received on decoy line +91 98712 34567. Sender details auto-indexed.' },
  { id: 'il-3', time: '08:05 AM', type: 'Spear-Phishing Payload', icon: Crosshair, description: 'Malicious link delivered to decoy VP profile; auto-detonated in sandbox environment.' },
];

import { MessageSquare } from 'lucide-react';

export default function Pillar4() {
  const { reconLogs, addReconLog, pushReconToThreatDB, addThreat, pushToast } = useApp();
  const [pingInput, setPingInput] = useState('');

  const canaryAssets = [
    { type: 'web', label: 'Hidden Web Scraper Trap', value: 'cfo-direct@apex-decoy.com', desc: 'HTML metadata footer on corporate site', icon: Globe, color: 'text-linkedin-400' },
    { type: 'directory', label: 'B2B Directory Trap Profile', value: 'Vikram Mehta - VP Procurement', desc: 'Public MCA / B2B directory profile listing virtual line +91 98712 34567', icon: Building2, color: 'text-gold-400' },
    { type: 'telecom', label: 'Decoy Telecom Trap Line', value: '+91 98712 34567', desc: 'Cloud virtual SIM / WhatsApp listening for cold social engineering', icon: Phone, color: 'text-emerald-400' },
  ];

  const handlePing = () => {
    if (!pingInput.trim()) {
      pushToast('Enter a phone number or email to simulate recon ping', 'error');
      return;
    }
    const isEmail = pingInput.includes('@');
    addReconLog({
      senderId: pingInput.trim(),
      decoyChannel: isEmail ? 'cfo-direct@apex-decoy.com' : '+91 98712 34567',
      ip: `103.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
    });
    pushToast('Attacker recon ping intercepted & logged', 'violet');
    setPingInput('');
  };

  const handlePushToDB = (id: string) => {
    const log = reconLogs.find((r) => r.id === id);
    if (!log) return;
    addThreat({
      account: log.senderId.replace(/\D/g, '').slice(0, 12) || '000000000000',
      bank: 'Unknown Bank',
      ifsc: '',
      phone: log.senderId,
      source: 'Pillar 4 Recon Decoy',
      category: 'Reconnaissance Ping',
    });
    pushReconToThreatDB(id);
    pushToast('Scammer details pushed to Pillar 3 shared threat registry', 'success');
  };

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center gap-3">
        <Radar className="w-6 h-6 text-violet-400" />
        <div>
          <h2 className="text-xl font-bold text-white">Pillar 4: Passive Reconnaissance Decoys</h2>
          <p className="text-xs text-slate-400">Decoy channels trap attackers — near-zero false positives, real intelligence</p>
        </div>
      </div>

      {/* Deployed Canary Assets */}
      <div>
        <h3 className="text-sm font-semibold text-slate-300 mb-3 uppercase tracking-wider">Deployed Canary Assets &amp; Locations</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {canaryAssets.map((d) => {
            const Icon = d.icon;
            return (
              <div key={d.type} className="card-surface p-4 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-violet-500/5 rounded-full blur-2xl" />
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center">
                    <Icon className={`w-4 h-4 ${d.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] text-slate-500 uppercase tracking-wider">{d.label}</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[9px] text-emerald-400 font-semibold">LIVE</span>
                  </div>
                </div>
                <p className="text-sm font-mono text-white truncate">{d.value}</p>
                <p className="text-[11px] text-slate-500 mt-1 leading-snug">{d.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Threat Metrics Card */}
      <div className="card-surface p-4">
        <div className="flex items-center gap-2 mb-3">
          <Activity className="w-4 h-4 text-violet-400" />
          <h3 className="text-sm font-semibold text-white">Threat Metrics</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
            <div className="flex items-center gap-2 mb-1">
              <Target className="w-3.5 h-3.5 text-violet-400" />
              <span className="text-[10px] text-slate-500 uppercase tracking-wider">Weekly Intercepts</span>
            </div>
            <p className="text-lg font-bold text-white">4 Recon Pings Trapped</p>
          </div>
          <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
            <div className="flex items-center gap-2 mb-1">
              <Bug className="w-3.5 h-3.5 text-crimson-400" />
              <span className="text-[10px] text-slate-500 uppercase tracking-wider">Threat Types</span>
            </div>
            <p className="text-sm font-bold text-white">75% Web Scraping</p>
            <p className="text-xs text-slate-500">25% Social Engineering</p>
          </div>
          <div className="p-3 rounded-lg bg-slate-900 border border-emerald-500/20">
            <div className="flex items-center gap-2 mb-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-[10px] text-slate-500 uppercase tracking-wider">Accuracy</span>
            </div>
            <p className="text-sm font-bold text-emerald-400">0 False Positives</p>
            <p className="text-xs text-slate-500">1 Entity Pushed to Pillar 3</p>
          </div>
        </div>
      </div>

      {/* Zero False Positive Notice */}
      <div className="flex items-center gap-3 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
        <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
        <p className="text-sm text-emerald-400 font-semibold">
          Near-Zero False Positives by Design — Real employees &amp; vendors never use decoy channels.
        </p>
      </div>

      {/* Interactive Test Panel */}
      <div className="card-surface p-5">
        <div className="flex items-center gap-2 mb-4">
          <Crosshair className="w-5 h-5 text-violet-400" />
          <h3 className="text-sm font-semibold text-white">Simulate Attacker Recon Ping</h3>
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={pingInput}
            onChange={(e) => setPingInput(e.target.value)}
            placeholder="Enter scammer phone / email (e.g. +91 98111 22334)"
            className="input-field flex-1"
            onKeyDown={(e) => e.key === 'Enter' && handlePing()}
          />
          <button onClick={handlePing} className="btn-violet flex items-center gap-2 shrink-0">
            <Send className="w-4 h-4" />
            Simulate Attacker Recon Ping
          </button>
        </div>
      </div>

      {/* Live Intercept Log Stream */}
      <div className="card-surface flex flex-col">
        <div className="p-4 border-b border-slate-800 flex items-center gap-2">
          <Eye className="w-4 h-4 text-violet-400" />
          <h3 className="text-sm font-semibold text-white">Live Intercept Log Stream</h3>
          <span className="ml-auto pill-violet">{seedIntercepts.length + reconLogs.filter(r => !r.pushed).length} new</span>
        </div>
        <div className="p-4 space-y-2.5">
          {seedIntercepts.map((log) => {
            const Icon = log.icon;
            return (
              <div key={log.id} className="flex items-start gap-3 p-3 rounded-lg bg-slate-900 border border-slate-800">
                <div className="flex flex-col items-center gap-1 shrink-0">
                  <Icon className="w-4 h-4 text-violet-400" />
                  <span className="text-[10px] text-slate-500 font-mono">{log.time}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-violet-400">{log.type}</p>
                  <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{log.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Intercepted Recon Log Table */}
      <div className="card-surface flex flex-col">
        <div className="p-4 border-b border-slate-800 flex items-center gap-2">
          <Wifi className="w-4 h-4 text-violet-400" />
          <h3 className="text-sm font-semibold text-white">Intercepted Recon Log</h3>
          <span className="ml-auto pill-violet">{reconLogs.length} hits</span>
        </div>

        {reconLogs.length === 0 ? (
          <div className="p-8 text-center">
            <Radar className="w-8 h-8 text-slate-600 mx-auto mb-2" />
            <p className="text-sm text-slate-500">No recon pings intercepted yet. Simulate an attacker ping above.</p>
          </div>
        ) : (
          <div className="overflow-x-auto scrollbar-thin max-h-[400px]">
            <table className="w-full">
              <thead className="sticky top-0 bg-slate-850 z-10">
                <tr className="text-left text-[11px] text-slate-500 uppercase tracking-wider border-b border-slate-800">
                  <th className="px-4 py-2.5 font-semibold">Sender ID</th>
                  <th className="px-4 py-2.5 font-semibold">Decoy Channel</th>
                  <th className="px-4 py-2.5 font-semibold">Timestamp</th>
                  <th className="px-4 py-2.5 font-semibold">IP Address</th>
                  <th className="px-4 py-2.5 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody>
                {reconLogs.map((log) => (
                  <tr key={log.id} className={`border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors ${!log.pushed ? 'animate-fade-in ring-1 ring-violet-500/30' : ''}`}>
                    <td className="px-4 py-3 text-xs font-mono text-slate-200">{log.senderId}</td>
                    <td className="px-4 py-3 text-xs text-slate-400 font-mono">{log.decoyChannel}</td>
                    <td className="px-4 py-3 text-xs text-slate-500 font-mono">{log.timestamp}</td>
                    <td className="px-4 py-3 text-xs text-slate-400 font-mono flex items-center gap-1">
                      <Globe className="w-3 h-3 text-slate-600" />
                      {log.ip}
                    </td>
                    <td className="px-4 py-3">
                      {log.pushed ? (
                        <span className="pill-emerald text-[10px]">
                          <ShieldCheck className="w-3 h-3" /> PUSHED TO PILLAR 3 (IMMUNIZED)
                        </span>
                      ) : (
                        <button
                          onClick={() => handlePushToDB(log.id)}
                          className="btn-ghost text-xs py-1.5 px-3 flex items-center gap-1.5"
                        >
                          <ArrowRight className="w-3 h-3" />
                          Auto-Push to Pillar 3
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
