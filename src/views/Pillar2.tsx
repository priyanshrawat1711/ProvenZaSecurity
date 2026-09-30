import { useState } from 'react';
import { useApp } from '@/context';
import {
  CreditCard,
  Smartphone,
  ShieldCheck,
  ShieldAlert,
  Ban,
  Fingerprint,
  X,
  Check,
  FileText,
  Bell,
  Lock,
  Wifi,
  Clock,
  AlertTriangle,
  Building2,
  KeyRound,
  Cpu,
  ArrowRight,
  Landmark,
} from 'lucide-react';

type Tier = 1 | 2 | 3 | null;

export default function Pillar2() {
  const { threatRegistry, verifiedVendors, pushToast } = useApp();
  const [account, setAccount] = useState('');
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [voucherStatus, setVoucherStatus] = useState<'idle' | 'pending' | 'approved' | 'rejected'>('idle');
  const [showPushNotification, setShowPushNotification] = useState(false);
  const [showAuditModal, setShowAuditModal] = useState(false);
  const [showMDApproval, setShowMDApproval] = useState(false);

  const checkVendor = () => {
    if (!account.trim()) return null;
    const inThreat = threatRegistry.find((t) => t.account === account.trim());
    if (inThreat) return { type: 'blocked' as const, data: inThreat };
    const verified = verifiedVendors.find((v) => v.account === account.trim());
    if (verified) return { type: 'verified' as const, data: verified };
    return { type: 'new' as const };
  };

  const vendorStatus = checkVendor();
  const numAmount = Number(amount) || 0;

  const getTier = (): Tier => {
    if (numAmount <= 0) return null;
    if (numAmount <= 50000) return 1;
    if (numAmount <= 1000000) return 2;
    return 3;
  };

  const currentTier = getTier();

  const handleSubmit = () => {
    if (!account.trim() || !name.trim() || !amount.trim()) {
      pushToast('Please fill all voucher fields before submitting', 'error');
      return;
    }
    if (vendorStatus?.type === 'blocked') {
      pushToast('CRITICAL: Payment blocked — account flagged in threat registry', 'error');
      setVoucherStatus('rejected');
      return;
    }
    if (currentTier === 1 && vendorStatus?.type === 'verified') {
      setVoucherStatus('approved');
      pushToast('Tier 1 auto-cleared — verified vendor, below threshold', 'success');
      return;
    }
    setShowPushNotification(true);
    setVoucherStatus('pending');
  };

  const handleApprove = () => {
    if (currentTier === 3) {
      setShowPushNotification(false);
      setShowMDApproval(true);
      return;
    }
    setShowPushNotification(false);
    setVoucherStatus('approved');
    pushToast('Payment approved via biometric — voucher audited & disbursed', 'success');
  };

  const handleMDApprove = () => {
    setShowMDApproval(false);
    setVoucherStatus('approved');
    pushToast('Dual-authorization complete — CFO + MD both signed. Tally XML released.', 'success');
  };

  const handleReject = () => {
    setShowPushNotification(false);
    setShowMDApproval(false);
    setVoucherStatus('rejected');
    pushToast('Payment rejected & blocked by approver device', 'error');
  };

  const tierConfig: Record<number, { label: string; color: string; desc: string }> = {
    1: { label: 'Tier 1: Auto-Clear', color: 'text-emerald-400', desc: '₹0 – ₹50,000 — Auto-released for verified vendors' },
    2: { label: 'Tier 2: CFO Biometric Push', color: 'text-gold-400', desc: '₹50,000 – ₹10,00,000 — 1-tap CFO authorization' },
    3: { label: 'Tier 3: Dual Authorization', color: 'text-crimson-400', desc: '> ₹10,00,000 — CFO + MD hardware-signed' },
  };

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center gap-3">
        <CreditCard className="w-6 h-6 text-gold-400" />
        <div>
          <h2 className="text-xl font-bold text-white">Pillar 2: Tally &amp; Zoho Payment Gatekeeper</h2>
          <p className="text-xs text-slate-400">Multi-tier approval workflow with cryptographic vendor verification</p>
        </div>
      </div>

      {/* Live ERP Connection & Queue Stats */}
      <div className="card-surface p-4 space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </span>
            <span className="text-xs font-semibold text-emerald-400">Connected to TallyPrime v4.0 &amp; Zoho Books API (Sync Latency: 18ms)</span>
          </div>
          <button
            onClick={() => setShowAuditModal(true)}
            className="ml-auto flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-800 transition-colors text-xs font-semibold"
          >
            <FileText className="w-3.5 h-3.5" />
            View Audit Trail
          </button>
        </div>

        {/* Queue Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
            <div className="flex items-center gap-2 mb-1">
              <FileText className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-[10px] text-slate-500 uppercase tracking-wider">Total Scanned Today</span>
            </div>
            <p className="text-lg font-bold text-white">₹15,95,000</p>
            <p className="text-[11px] text-slate-500">19 Vouchers</p>
          </div>
          <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
            <div className="flex items-center gap-2 mb-1">
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-[10px] text-slate-500 uppercase tracking-wider">Auto-Released</span>
            </div>
            <p className="text-lg font-bold text-emerald-400">18 Cleared</p>
            <p className="text-[11px] text-slate-500">Tier 1 auto-approved</p>
          </div>
          <div className="p-3 rounded-lg bg-slate-900 border border-gold-500/30 ring-1 ring-gold-500/10">
            <div className="flex items-center gap-2 mb-1">
              <Clock className="w-3.5 h-3.5 text-gold-400" />
              <span className="text-[10px] text-slate-500 uppercase tracking-wider">Quarantined</span>
            </div>
            <p className="text-lg font-bold text-gold-400">1 Held</p>
            <p className="text-[11px] text-slate-500">Voucher #VCH-9901 — ₹3,50,000</p>
          </div>
        </div>
      </div>

      {/* Tier Workflow Visualizer */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {[1, 2, 3].map((t) => {
          const cfg = tierConfig[t];
          const isActive = currentTier === t;
          return (
            <div key={t} className={`p-3 rounded-lg border transition-all ${
              isActive ? 'bg-slate-800 border-slate-600 ring-1 ring-gold-500/20' : 'bg-slate-900 border-slate-800'
            }`}>
              <div className="flex items-center gap-2 mb-1">
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${isActive ? 'bg-gold-500/20 text-gold-400' : 'bg-slate-800 text-slate-500'}`}>{t}</span>
                <span className={`text-xs font-bold ${isActive ? cfg.color : 'text-slate-500'}`}>{cfg.label}</span>
              </div>
              <p className="text-[11px] text-slate-500 leading-snug">{cfg.desc}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Left: Voucher Form */}
        <div className="card-surface p-5">
          <div className="flex items-center gap-2 mb-4">
            <FileText className="w-5 h-5 text-gold-400" />
            <h3 className="text-sm font-semibold text-white">Tally Prime / Zoho Books — New Payment Voucher</h3>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-xs font-medium text-slate-400 mb-1.5 block">Beneficiary Account Number</label>
              <input
                type="text"
                value={account}
                onChange={(e) => setAccount(e.target.value)}
                placeholder="Try: 9876543210 (verified) / 918200045123 (blocked) / 5566778899 (new)"
                className="input-field font-mono"
              />
              {vendorStatus && (
                <div className="mt-2">
                  {vendorStatus.type === 'verified' && (
                    <div className="flex items-center gap-2 p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
                      <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                      <p className="text-xs text-emerald-400 font-semibold">
                        VERIFIED EXISTING VENDOR ({(vendorStatus.data as any).auditTrails} Previous Audit Trails) — {(vendorStatus.data as any).name}
                      </p>
                    </div>
                  )}
                  {vendorStatus.type === 'new' && (
                    <div className="flex items-center gap-2 p-2.5 rounded-lg bg-crimson-500/10 border border-crimson-500/30">
                      <ShieldAlert className="w-4 h-4 text-crimson-400 shrink-0" />
                      <p className="text-xs text-crimson-400 font-semibold">
                        NEW UNVERIFIED VENDOR (Requires 2nd Approval)
                      </p>
                    </div>
                  )}
                  {vendorStatus.type === 'blocked' && (
                    <div className="flex items-center gap-2 p-2.5 rounded-lg bg-crimson-500/10 border border-crimson-500/40 animate-pulse">
                      <Ban className="w-4 h-4 text-crimson-400 shrink-0" />
                      <p className="text-xs text-crimson-400 font-bold">
                        CRITICAL BLOCK: Flagged in Network Threat Registry!
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div>
              <label className="text-xs font-medium text-slate-400 mb-1.5 block">Beneficiary Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Acme Logistics Pvt Ltd"
                className="input-field"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-slate-400 mb-1.5 block">Payment Amount (₹)</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm">₹</span>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="e.g. 250000"
                  className="input-field pl-7"
                />
              </div>
              {currentTier && (
                <div className="mt-1.5 flex items-center gap-1.5">
                  <span className={`pill ${currentTier === 1 ? 'pill-emerald' : currentTier === 2 ? 'pill-gold' : 'pill-crimson'} text-[10px]`}>
                    {tierConfig[currentTier].label}
                  </span>
                </div>
              )}
            </div>

            {/* 48-Hour Cooling-Off Warning */}
            {vendorStatus?.type === 'verified' && (
              <div className="flex items-start gap-2 p-3 rounded-lg bg-gold-500/10 border border-gold-500/30">
                <AlertTriangle className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-gold-400 font-semibold">CAUTION: Beneficiary bank details updated 14 hours ago in Tally Master</p>
                  <p className="text-[11px] text-slate-400 mt-1 flex items-center gap-1.5">
                    <Building2 className="w-3 h-3" />
                    Acme Logistics (GSTIN Active | Bank A/C Match: 100%)
                  </p>
                </div>
              </div>
            )}

            <button
              onClick={handleSubmit}
              disabled={voucherStatus === 'approved'}
              className={`w-full py-2.5 rounded-lg font-semibold text-sm transition-all ${
                voucherStatus === 'approved'
                  ? 'bg-emerald-600/30 text-emerald-400 cursor-not-allowed'
                  : 'bg-gold-600 hover:bg-gold-500 text-white active:scale-[0.98]'
              }`}
            >
              Submit Voucher / Execute Payment
            </button>

            {voucherStatus === 'approved' && (
              <div className="flex items-center justify-center gap-2 py-4 rounded-lg bg-emerald-500/10 border-2 border-emerald-500/50 animate-scale-in">
                <Check className="w-6 h-6 text-emerald-400" />
                <span className="text-lg font-bold text-emerald-400 tracking-wider">PAYMENT DISBURSED &amp; AUDITED</span>
              </div>
            )}
            {voucherStatus === 'rejected' && (
              <div className="flex items-center justify-center gap-2 py-4 rounded-lg bg-crimson-500/10 border-2 border-crimson-500/50 animate-scale-in">
                <X className="w-6 h-6 text-crimson-400" />
                <span className="text-lg font-bold text-crimson-400 tracking-wider">PAYMENT BLOCKED</span>
              </div>
            )}
          </div>
        </div>

        {/* Right: CFO Mobile Phone Screen */}
        <div className="card-surface p-5 flex flex-col items-center">
          <div className="flex items-center gap-2 mb-4 self-start">
            <Smartphone className="w-5 h-5 text-slate-300" />
            <h3 className="text-sm font-semibold text-white">CFO Mobile — Rajesh's iPhone 15 Pro</h3>
            <span className="ml-auto pill-emerald text-[10px]">+91 99999 00000</span>
          </div>

          {/* Phone Frame */}
          <div className="relative w-[280px] h-[560px] bg-slate-950 rounded-[2.5rem] border-4 border-slate-700 shadow-2xl overflow-hidden">
            {/* Dynamic Island */}
            <div
              className={`absolute top-2.5 left-1/2 -translate-x-1/2 z-30 bg-black flex items-center transition-all duration-500 ease-out rounded-full overflow-hidden ${
                showPushNotification || showMDApproval
                  ? 'w-[230px] h-8 px-3'
                  : voucherStatus === 'approved'
                    ? 'w-[200px] h-8 px-3'
                    : voucherStatus === 'rejected'
                      ? 'w-[200px] h-8 px-3'
                      : 'w-[95px] h-[26px]'
              }`}
            >
              {/* Compact: just the pill */}
              {!showPushNotification && !showMDApproval && voucherStatus === 'idle' && (
                <div className="flex items-center justify-center w-full h-full">
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-700" />
                </div>
              )}

              {/* Expanded: Push notification pending */}
              {(showPushNotification || showMDApproval) && (
                <div className="flex items-center gap-2 w-full animate-fade-in">
                  <div className="w-4 h-4 rounded-full bg-gold-500/30 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-2.5 h-2.5 text-gold-400" />
                  </div>
                  <span className="text-[9px] font-semibold text-white truncate flex-1">
                    {showMDApproval ? 'MD Co-Sign Required' : 'CFO Auth Required'}
                  </span>
                  <div className="flex gap-0.5 shrink-0">
                    <div className="w-1 h-1 rounded-full bg-gold-400 animate-pulse" />
                    <div className="w-1 h-1 rounded-full bg-gold-400 animate-pulse" style={{ animationDelay: '200ms' }} />
                    <div className="w-1 h-1 rounded-full bg-gold-400 animate-pulse" style={{ animationDelay: '400ms' }} />
                  </div>
                </div>
              )}

              {/* Expanded: Approved */}
              {voucherStatus === 'approved' && (
                <div className="flex items-center gap-2 w-full animate-fade-in">
                  <div className="w-4 h-4 rounded-full bg-emerald-500/30 flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5 text-emerald-400" />
                  </div>
                  <span className="text-[9px] font-semibold text-emerald-400 truncate flex-1">Payment Authorized</span>
                </div>
              )}

              {/* Expanded: Rejected */}
              {voucherStatus === 'rejected' && (
                <div className="flex items-center gap-2 w-full animate-fade-in">
                  <div className="w-4 h-4 rounded-full bg-crimson-500/30 flex items-center justify-center shrink-0">
                    <X className="w-2.5 h-2.5 text-crimson-400" />
                  </div>
                  <span className="text-[9px] font-semibold text-crimson-400 truncate flex-1">Payment Blocked</span>
                </div>
              )}
            </div>

            {/* Screen */}
            <div className="absolute inset-0 flex flex-col">
              {/* Status bar — wraps around Dynamic Island */}
              <div className="flex items-center justify-between px-5 pt-3 pb-2 text-[10px] text-slate-400">
                <span className="font-semibold">9:41</span>
                <div className="flex items-center gap-1">
                  <div className="flex gap-0.5 items-end">
                    <div className="w-0.5 h-1.5 bg-slate-500 rounded-sm" />
                    <div className="w-0.5 h-2 bg-slate-500 rounded-sm" />
                    <div className="w-0.5 h-2.5 bg-slate-500 rounded-sm" />
                    <div className="w-0.5 h-3 bg-slate-400 rounded-sm" />
                  </div>
                  <span className="ml-0.5">5G</span>
                  <div className="w-4 h-2 border border-slate-500 rounded-sm ml-0.5 relative">
                    <div className="absolute inset-0.5 bg-slate-500 rounded-[1px]" />
                  </div>
                </div>
              </div>

              {/* App label */}
              <div className="text-center mt-5">
                <p className="text-[10px] text-slate-500">ProvenZa Gatekeeper</p>
              </div>

              {/* Idle state */}
              {!showPushNotification && !showMDApproval && voucherStatus !== 'approved' && voucherStatus !== 'rejected' && (
                <div className="flex-1 flex flex-col items-center justify-center gap-3 px-6 text-center">
                  <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center">
                    <Bell className="w-7 h-7 text-slate-600" />
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Awaiting incoming payment authorization request...
                  </p>
                  <div className="flex items-center gap-1.5 mt-2">
                    <Fingerprint className="w-3.5 h-3.5 text-slate-600" />
                    <span className="text-[10px] text-slate-600">Biometric Ready</span>
                  </div>
                </div>
              )}

              {/* Push notification (Tier 2) */}
              {showPushNotification && !showMDApproval && (
                <div className="flex-1 flex flex-col px-3 pt-4 animate-scale-in">
                  <div className="bg-slate-850 rounded-2xl border border-slate-700 p-4 shadow-xl">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-8 h-8 rounded-lg bg-gold-500/20 flex items-center justify-center">
                        <ShieldCheck className="w-4 h-4 text-gold-400" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white">
                          {currentTier === 3 ? '🔒 Dual-Approval Required (Tier 3)' : '🔒 CFO Authorization Required (Tier 2)'}
                        </p>
                        <p className="text-[10px] text-slate-500">ProvenZa Gatekeeper</p>
                      </div>
                    </div>
                    <div className="space-y-1.5 text-[11px]">
                      <div className="flex gap-2"><span className="text-slate-500">Amount:</span><span className="text-white font-semibold">₹{numAmount.toLocaleString('en-IN')}</span></div>
                      <div className="flex gap-2"><span className="text-slate-500">Beneficiary:</span><span className="text-white font-semibold">{name}</span></div>
                      <div className="flex gap-2"><span className="text-slate-500">Account:</span><span className="text-slate-300 font-mono">{account}</span></div>
                      <div className="flex gap-2"><span className="text-slate-500">Voucher:</span><span className="text-slate-300 font-mono">#VCH-9901</span></div>
                      {currentTier === 3 && (
                        <div className="flex gap-2"><span className="text-slate-500">MD Sign:</span><span className="text-crimson-400">Also required</span></div>
                      )}
                    </div>
                    <div className="flex gap-2 mt-4">
                      <button
                        onClick={handleApprove}
                        className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <Fingerprint className="w-4 h-4" />
                        Approve with Biometrics
                      </button>
                    </div>
                    <button
                      onClick={handleReject}
                      className="w-full mt-2 py-2.5 rounded-xl bg-crimson-600/80 hover:bg-crimson-500 text-white text-xs font-bold transition-colors"
                    >
                      Reject &amp; Block
                    </button>
                  </div>
                </div>
              )}

              {/* MD Approval screen (Tier 3) */}
              {showMDApproval && (
                <div className="flex-1 flex flex-col px-3 pt-4 animate-scale-in">
                  <div className="bg-slate-850 rounded-2xl border border-crimson-500/30 p-4 shadow-xl">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-8 h-8 rounded-lg bg-crimson-500/20 flex items-center justify-center">
                        <Landmark className="w-4 h-4 text-crimson-400" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white">MD Co-Sign Required</p>
                        <p className="text-[10px] text-slate-500">Tier 3 Dual-Auth</p>
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-400 mb-3">CFO biometric verified. Awaiting Managing Director hardware signature to release Tally XML payload.</p>
                    <div className="space-y-1.5 text-[11px] mb-4">
                      <div className="flex gap-2"><span className="text-slate-500">Amount:</span><span className="text-white font-semibold">₹{numAmount.toLocaleString('en-IN')}</span></div>
                      <div className="flex gap-2"><span className="text-slate-500">CFO Status:</span><span className="text-emerald-400">Signed ✓</span></div>
                      <div className="flex gap-2"><span className="text-slate-500">MD Status:</span><span className="text-gold-400">Pending...</span></div>
                    </div>
                    <button
                      onClick={handleMDApprove}
                      className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Fingerprint className="w-4 h-4" />
                      MD Biometric Sign
                    </button>
                    <button
                      onClick={handleReject}
                      className="w-full mt-2 py-2.5 rounded-xl bg-crimson-600/80 hover:bg-crimson-500 text-white text-xs font-bold transition-colors"
                    >
                      Reject
                    </button>
                  </div>
                </div>
              )}

              {/* Approved */}
              {voucherStatus === 'approved' && (
                <div className="flex-1 flex flex-col items-center justify-center gap-3 px-6 text-center animate-scale-in">
                  <div className="w-20 h-20 rounded-full bg-emerald-500/20 flex items-center justify-center animate-glow">
                    <Check className="w-10 h-10 text-emerald-400" />
                  </div>
                  <p className="text-sm font-bold text-emerald-400">Biometric Verified</p>
                  <p className="text-xs text-slate-500">Payment authorized &amp; released</p>
                  {currentTier === 3 && <p className="text-[10px] text-crimson-400/70">Dual-signed by CFO + MD</p>}
                </div>
              )}

              {/* Rejected */}
              {voucherStatus === 'rejected' && (
                <div className="flex-1 flex flex-col items-center justify-center gap-3 px-6 text-center animate-scale-in">
                  <div className="w-20 h-20 rounded-full bg-crimson-500/20 flex items-center justify-center">
                    <X className="w-10 h-10 text-crimson-400" />
                  </div>
                  <p className="text-sm font-bold text-crimson-400">Payment Rejected</p>
                  <p className="text-xs text-slate-500">Transaction blocked by approver</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Audit Trail Modal */}
      {showAuditModal && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in" onClick={() => setShowAuditModal(false)}>
          <div className="w-full max-w-md bg-slate-850 border border-slate-700 rounded-2xl shadow-2xl animate-scale-in" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-5 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <KeyRound className="w-5 h-5 text-gold-400" />
                <h3 className="text-base font-bold text-white">Cryptographic Audit Trail</h3>
              </div>
              <button onClick={() => setShowAuditModal(false)} className="text-slate-500 hover:text-slate-300">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-3">
              {[
                { label: 'Origin', value: 'Tally ERP User: Accountant_1', icon: Cpu },
                { label: 'Voucher ID', value: '#VCH-9901', icon: FileText },
                { label: 'Amount', value: '₹3,50,000', icon: CreditCard },
                { label: 'Status', value: 'Pending CFO Biometric Push Token (Tier 2)', icon: Clock },
                { label: 'Hardware Enclave ID', value: 'SE_AUTH_TOKEN_PENDING', icon: KeyRound },
              ].map((row) => {
                const Icon = row.icon;
                return (
                  <div key={row.label} className="flex items-center gap-3 p-3 rounded-lg bg-slate-900 border border-slate-800">
                    <Icon className="w-4 h-4 text-slate-400 shrink-0" />
                    <div className="flex-1">
                      <p className="text-[10px] text-slate-500 uppercase tracking-wider">{row.label}</p>
                      <p className="text-sm font-semibold text-white">{row.value}</p>
                    </div>
                  </div>
                );
              })}
              <button onClick={() => setShowAuditModal(false)} className="btn-ghost w-full text-xs">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
