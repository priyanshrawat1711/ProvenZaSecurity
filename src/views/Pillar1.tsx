import { useState } from 'react';
import { useApp } from '@/context';
import {
  ShieldCheck,
  ShieldAlert,
  AlertTriangle,
  Ban,
  Plus,
  MessageSquare,
  Mail,
  Lock,
  KeyRound,
  Paperclip,
  Check,
  X,
  Fingerprint,
  Smartphone,
  Hash,
  Slack,
  Eye,
  Landmark,
  Network,
} from 'lucide-react';

type ChannelType = 'whatsapp' | 'email' | 'slack';
type MsgType = 'verified' | 'unverified' | 'govt-scam';

interface StreamMessage {
  id: string;
  channel: ChannelType;
  sender: string;
  senderHandle: string;
  message: string;
  attachment?: string;
  type: MsgType;
  device?: string;
  method?: string;
  timestamp: string;
  isGovtScam?: boolean;
}

type TabFilter = 'all' | ChannelType;

const seedMessages: StreamMessage[] = [
  // WhatsApp
  {
    id: 'wa-1',
    channel: 'whatsapp',
    sender: 'Rajesh Sharma (CFO)',
    senderHandle: '+91 99999 00000',
    message: '[DEMO TEST MESSAGE] Approved payment of ₹3,50,000 for Vendor A. Please process via Tally Prime today.',
    attachment: 'Approved_Payment_VCH9901.pdf',
    type: 'verified',
    device: "Rajesh's iPhone 15 Pro",
    method: 'Signed via Apple Secure Enclave',
    timestamp: '10:42 AM',
  },
  {
    id: 'wa-2',
    channel: 'whatsapp',
    sender: 'Fake CFO / Unknown',
    senderHandle: '+91 98888 00000',
    message: '[DEMO TEST NOTICE] Urgent: GST audit pending. Pay penalty at https://example.com/gst-verify immediately to avoid account freeze.',
    attachment: 'GST_Penalty_Notice_Fake.pdf',
    type: 'unverified',
    device: 'Unknown Device',
    method: 'No hardware key detected',
    timestamp: '10:28 AM',
  },
  {
    id: 'wa-3',
    channel: 'whatsapp',
    sender: 'Unknown / External',
    senderHandle: '+91 98888 00000',
    message: '[DEMO TEST NOTICE] Urgent: Discrepancy found in GST filing for FY 2025-26 for Apex Industrial Solutions Pvt Ltd. Penalty of ₹25,000 pending. Verify immediately to prevent bank account freeze: https://example.com/gst-verify',
    type: 'govt-scam',
    device: 'Unknown / Unregistered Device',
    method: 'No Silicon Hardware Key Found (Unsigned Payload)',
    timestamp: '09:55 AM',
    isGovtScam: true,
  },
  // Email
  {
    id: 'em-1',
    channel: 'email',
    sender: 'Rajesh Sharma (CFO)',
    senderHandle: 'cfo@apex-demo.com',
    message: '[DEMO TEST MESSAGE] Please find attached the signed invoice for voucher #VCH-9901. Payment of ₹3,50,000 is authorized for release.',
    attachment: 'Signed_Invoice_VCH9901.pdf',
    type: 'verified',
    device: 'MacBook Pro (Enrolled)',
    method: 'Signed via S/MIME Hardware Signature',
    timestamp: '10:35 AM',
  },
  {
    id: 'em-2',
    channel: 'email',
    sender: 'Fake CFO / Unknown',
    senderHandle: 'cfo-urgent@apex-fake-domain.com',
    message: '[DEMO TEST NOTICE] Please update our bank account details immediately for all future payments. New account: 918200045123, HDFC Bank.',
    type: 'unverified',
    device: 'Unknown Device',
    method: 'Domain & key mismatch detected',
    timestamp: '09:50 AM',
  },
  // Slack
  {
    id: 'sl-1',
    channel: 'slack',
    sender: '@rajesh.cfo',
    senderHandle: '#finance-approvals',
    message: '[DEMO TEST MESSAGE] Please process Tally voucher #VCH-9901 for ₹3,50,000. I have approved this from my enrolled device.',
    type: 'verified',
    device: "Rajesh's iPhone 15 Pro",
    method: 'Signed via Enclave Signed Slack Payload',
    timestamp: '10:38 AM',
  },
  {
    id: 'sl-2',
    channel: 'slack',
    sender: '@rajesh_temp_guest',
    senderHandle: '#payouts (DM)',
    message: '[DEMO TEST NOTICE] Hi, can you process an immediate wire transfer? I am in a rush and cannot talk. Just need it done now.',
    type: 'unverified',
    device: 'Guest Session (No Key)',
    method: 'Guest Account - No Hardware Key Mapped',
    timestamp: '09:15 AM',
  },
];

const channelConfig: Record<ChannelType, { icon: typeof MessageSquare; label: string; color: string; bg: string }> = {
  whatsapp: { icon: MessageSquare, label: 'WhatsApp', color: 'text-emerald-400', bg: 'bg-emerald-600' },
  email: { icon: Mail, label: 'Email', color: 'text-linkedin-400', bg: 'bg-linkedin-600' },
  slack: { icon: Hash, label: 'Slack', color: 'text-violet-400', bg: 'bg-violet-600' },
};

export default function Pillar1() {
  const { addThreat, pushToast } = useApp();
  const [tab, setTab] = useState<TabFilter>('all');
  const [messages, setMessages] = useState<StreamMessage[]>(seedMessages);
  const [selected, setSelected] = useState<StreamMessage | null>(null);
  const [newName, setNewName] = useState('');
  const [newContact, setNewContact] = useState('');
  const [newMessage, setNewMessage] = useState('');
  const [newChannel, setNewChannel] = useState<ChannelType>('whatsapp');

  const filtered = tab === 'all' ? messages : messages.filter((m) => m.channel === tab);

  const handleAdd = () => {
    if (!newName.trim() || !newMessage.trim()) return;
    const msg: StreamMessage = {
      id: `c-${Date.now()}`,
      channel: newChannel,
      sender: newName.trim(),
      senderHandle: newContact.trim() || 'Unknown',
      message: newMessage.trim(),
      type: 'unverified',
      device: 'Unknown Device',
      method: 'No hardware key detected',
      timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages((prev) => [msg, ...prev]);
    setNewName('');
    setNewContact('');
    setNewMessage('');
  };

  const tabs: { key: TabFilter; label: string }[] = [
    { key: 'all', label: 'All Channels' },
    { key: 'whatsapp', label: 'WhatsApp' },
    { key: 'email', label: 'Email' },
    { key: 'slack', label: 'Slack' },
  ];

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center gap-3">
        <KeyRound className="w-6 h-6 text-emerald-400" />
        <div>
          <h2 className="text-xl font-bold text-white">Pillar 1: Channel Cryptographic Provenance</h2>
          <p className="text-xs text-slate-400">Triple-channel API ingestion — WhatsApp Business, Microsoft Graph/Gmail &amp; Slack Events</p>
        </div>
      </div>

      {/* Legal & Demo Safety Notice */}
      <div className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-900 border border-slate-800">
        <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0" />
        <p className="text-[11px] text-slate-400">
          <span className="text-cyan-400 font-semibold">Demo Safety Protocol:</span> All payloads tagged [DEMO TEST MESSAGE] / [DEMO TEST NOTICE]. Company: Apex Industrial Solutions Pvt Ltd (GSTIN: 22AAAAA0000A1Z5)
        </p>
      </div>

      {/* Sub-navigation tabs */}
      <div className="flex gap-1 flex-wrap">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              tab === t.key ? 'bg-slate-800 text-white border border-slate-700' : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            {t.key !== 'all' && (() => { const I = channelConfig[t.key as ChannelType].icon; return <I className="w-3.5 h-3.5" />; })()}
            {t.label}
          </button>
        ))}
      </div>

      {/* Triple-Column Stream Inbox */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {(Object.keys(channelConfig) as ChannelType[]).map((ch) => {
          const cfg = channelConfig[ch];
          const Icon = cfg.icon;
          const channelMsgs = filtered.filter((m) => m.channel === ch);

          return (
            <div key={ch} className="card-surface flex flex-col max-h-[560px]">
              {/* Column Header */}
              <div className={`flex items-center gap-2 px-3 py-2.5 border-b border-slate-800 ${cfg.bg}/10`} style={{ backgroundColor: ch === 'whatsapp' ? 'rgba(16,185,129,0.08)' : ch === 'email' ? 'rgba(10,102,194,0.08)' : 'rgba(139,92,246,0.08)' }}>
                <Icon className={`w-4 h-4 ${cfg.color}`} />
                <h3 className="text-sm font-semibold text-white">{cfg.label} Feed</h3>
                <span className="ml-auto pill-neutral text-[10px]">{channelMsgs.length}</span>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto scrollbar-thin p-2.5 space-y-2">
                {channelMsgs.length === 0 && (
                  <div className="flex items-center justify-center h-full text-center py-8">
                    <p className="text-xs text-slate-600">No messages in this channel</p>
                  </div>
                )}
                {channelMsgs.map((msg) => {
                  const isVerified = msg.type === 'verified';
                  const isGovtScam = msg.type === 'govt-scam';
                  return (
                    <button
                      key={msg.id}
                      onClick={() => setSelected(msg)}
                      className={`w-full text-left p-3 rounded-lg bg-slate-900 border transition-all group ${
                        isGovtScam ? 'border-crimson-500/30 ring-1 ring-crimson-500/10' : 'border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      {/* Sender row */}
                      <div className="flex items-center gap-2 mb-1.5">
                        <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${
                          isVerified ? 'bg-emerald-500/20 text-emerald-400' : 'bg-crimson-500/20 text-crimson-400'
                        }`}>
                          {msg.sender.charAt(0)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-slate-200 truncate">{msg.sender}</p>
                          <p className="text-[10px] text-slate-500 truncate font-mono">{msg.senderHandle}</p>
                        </div>
                        {isVerified ? (
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        ) : isGovtScam ? (
                          <Landmark className="w-3.5 h-3.5 text-crimson-400 shrink-0" />
                        ) : (
                          <ShieldAlert className="w-3.5 h-3.5 text-crimson-400 shrink-0" />
                        )}
                      </div>

                      {/* Message preview */}
                      <p className="text-[11px] text-slate-400 leading-relaxed line-clamp-2">{msg.message}</p>

                      {/* Attachment */}
                      {msg.attachment && (
                        <div className="flex items-center gap-1.5 mt-1.5 text-[10px] text-emerald-400">
                          <Paperclip className="w-3 h-3" />
                          {msg.attachment}
                        </div>
                      )}

                      {/* Timestamp */}
                      <p className="text-[9px] text-slate-600 mt-1.5 text-right">{msg.timestamp}</p>

                      {/* Mini badge */}
                      {isGovtScam ? (
                        <div className="mt-1.5 flex items-center gap-1 text-[9px] font-bold text-crimson-400">
                          <Landmark className="w-2.5 h-2.5" />
                          FAKE GOVT IMPERSONATION RISK
                        </div>
                      ) : (
                        <div className={`mt-1.5 flex items-center gap-1 text-[9px] font-bold ${isVerified ? 'text-emerald-400' : 'text-crimson-400'}`}>
                          {isVerified ? <Check className="w-2.5 h-2.5" /> : <AlertTriangle className="w-2.5 h-2.5" />}
                          {isVerified ? 'VERIFIED' : 'UNVERIFIED'}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Simulate New Contact */}
      <div className="card-surface p-4">
        <div className="flex items-center gap-2 mb-3">
          <Plus className="w-4 h-4 text-violet-400" />
          <h3 className="text-sm font-semibold text-white">Simulate New Incoming Contact</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2">
          <select value={newChannel} onChange={(e) => setNewChannel(e.target.value as ChannelType)} className="input-field text-xs">
            <option value="whatsapp">WhatsApp</option>
            <option value="email">Email</option>
            <option value="slack">Slack</option>
          </select>
          <input type="text" placeholder="Sender Name" value={newName} onChange={(e) => setNewName(e.target.value)} className="input-field text-xs" />
          <input type="text" placeholder="Phone / Email / Handle" value={newContact} onChange={(e) => setNewContact(e.target.value)} className="input-field text-xs" />
          <input type="text" placeholder="Message text..." value={newMessage} onChange={(e) => setNewMessage(e.target.value)} className="input-field text-xs md:col-span-2" onKeyDown={(e) => e.key === 'Enter' && handleAdd()} />
        </div>
        <button onClick={handleAdd} className="btn-ghost mt-2 text-xs flex items-center gap-1.5">
          <Plus className="w-3.5 h-3.5" />
          Add Live Thread
        </button>
      </div>

      {/* Inspection Modal */}
      {selected && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in" onClick={() => setSelected(null)}>
          <div className="w-full max-w-lg bg-slate-850 border border-slate-700 rounded-2xl shadow-2xl animate-scale-in" onClick={(e) => e.stopPropagation()}>
            {/* Modal Header */}
            <div className="flex items-center justify-between p-5 border-b border-slate-800">
              <div className="flex items-center gap-2">
                {(() => { const I = channelConfig[selected.channel].icon; return <I className={`w-5 h-5 ${channelConfig[selected.channel].color}`} />; })()}
                <h3 className="text-base font-bold text-white">Message Inspection</h3>
              </div>
              <button onClick={() => setSelected(null)} className="text-slate-500 hover:text-slate-300">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-5">
              {/* Status Badge */}
              <div className={`flex items-center gap-3 p-4 rounded-xl border-2 ${
                selected.type === 'verified'
                  ? 'bg-emerald-500/10 border-emerald-500/40'
                  : 'bg-crimson-500/10 border-crimson-500/40'
              }`}>
                {selected.type === 'verified' ? (
                  <ShieldCheck className="w-8 h-8 text-emerald-400 shrink-0" />
                ) : selected.type === 'govt-scam' ? (
                  <Landmark className="w-8 h-8 text-crimson-400 shrink-0" />
                ) : (
                  <ShieldAlert className="w-8 h-8 text-crimson-400 shrink-0" />
                )}
                <div>
                  <p className={`text-lg font-bold ${selected.type === 'verified' ? 'text-emerald-400' : 'text-crimson-400'}`}>
                    {selected.type === 'verified' ? 'VERIFIED' : selected.type === 'govt-scam' ? 'UNVERIFIED (CRITICAL RISK)' : 'UNVERIFIED'}
                  </p>
                  <p className="text-xs text-slate-400">
                    {selected.type === 'verified' ? 'Cryptographic signature matched' : selected.type === 'govt-scam' ? 'Fake govt impersonation detected' : 'Signature verification failed'}
                  </p>
                </div>
              </div>

              {/* Sender Info */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-slate-500 w-20 shrink-0">Sender:</span>
                  <span className="text-slate-200 font-semibold">{selected.sender}</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-slate-500 w-20 shrink-0">Handle:</span>
                  <span className="text-slate-300 font-mono">{selected.senderHandle}</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-slate-500 w-20 shrink-0">Channel:</span>
                  <span className="text-slate-300 capitalize">{selected.channel}</span>
                </div>
                {selected.attachment && (
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-slate-500 w-20 shrink-0">Attachment:</span>
                    <span className="text-emerald-400 flex items-center gap-1"><Paperclip className="w-3 h-3" />{selected.attachment}</span>
                  </div>
                )}
              </div>

              {/* Message Body */}
              <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                <p className="text-sm text-slate-200 leading-relaxed">{selected.message}</p>
              </div>

              {/* Device Name */}
              <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-900 border border-slate-800">
                <Smartphone className={`w-5 h-5 shrink-0 ${selected.type === 'verified' ? 'text-emerald-400' : 'text-crimson-400'}`} />
                <div>
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider">Originating Device</p>
                  <p className="text-sm font-semibold text-white">{selected.device}</p>
                </div>
              </div>

              {/* Security Method */}
              <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-900 border border-slate-800">
                <Fingerprint className={`w-5 h-5 shrink-0 ${selected.type === 'verified' ? 'text-emerald-400' : 'text-crimson-400'}`} />
                <div>
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider">Security Method</p>
                  <p className="text-sm font-semibold text-white">{selected.method}</p>
                </div>
              </div>

              {/* Govt Compliance Banner (only for govt-scam) */}
              {selected.type === 'govt-scam' && (
                <div className="flex items-start gap-3 p-4 rounded-xl bg-crimson-500/10 border-2 border-crimson-500/40">
                  <Landmark className="w-5 h-5 text-crimson-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold text-crimson-400 uppercase tracking-wider mb-1">Govt Compliance Rule</p>
                    <p className="text-xs text-slate-300 leading-relaxed italic">
                      "Official Indian Government agencies (GST Council, Income Tax Dept, CBIC) NEVER send official audits, compliance notices, penalty demands, or payment links via WhatsApp."
                    </p>
                  </div>
                </div>
              )}

              {/* Quick Action Buttons */}
              <div className="flex gap-3 pt-2">
                {selected.type === 'verified' ? (
                  <button
                    onClick={() => setSelected(null)}
                    className="flex-1 btn-emerald flex items-center justify-center gap-2 text-sm"
                  >
                    <Check className="w-4 h-4" />
                    Approve Payment
                  </button>
                ) : selected.type === 'govt-scam' ? (
                  <button
                    onClick={() => {
                      addThreat({
                        account: selected.senderHandle,
                        bank: 'Unknown',
                        ifsc: 'N/A',
                        phone: selected.senderHandle,
                        source: 'Pillar 1 — WhatsApp Govt Impersonation',
                        category: 'Fake Govt Impersonation',
                      });
                      pushToast('Sender blocked and pushed to Pillar 3 Threat Registry', 'error');
                      setSelected(null);
                    }}
                    className="flex-1 btn-crimson flex items-center justify-center gap-2 text-sm"
                  >
                    <Network className="w-4 h-4" />
                    Block &amp; Push to Pillar 3
                  </button>
                ) : (
                  <button
                    onClick={() => setSelected(null)}
                    className="flex-1 btn-crimson flex items-center justify-center gap-2 text-sm"
                  >
                    <Ban className="w-4 h-4" />
                    Block Sender
                  </button>
                )}
                <button onClick={() => setSelected(null)} className="btn-ghost text-sm px-5">
                  {selected.type === 'govt-scam' ? 'Dismiss' : 'Close'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
