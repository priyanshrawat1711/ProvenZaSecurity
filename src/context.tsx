import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import type {
  ThreatEntity,
  VerifiedVendor,
  ReconLogEntry,
  ToastMessage,
  GatekeeperSettings,
  TelemetryState,
} from './types';

interface AppContextValue {
  threatRegistry: ThreatEntity[];
  addThreat: (t: Omit<ThreatEntity, 'id' | 'date' | 'status'>) => void;
  verifiedVendors: VerifiedVendor[];
  gatekeeperSettings: GatekeeperSettings;
  setGatekeeperSettings: (s: GatekeeperSettings) => void;
  telemetryState: TelemetryState;
  setTelemetryState: (s: TelemetryState) => void;
  reconLogs: ReconLogEntry[];
  addReconLog: (e: Omit<ReconLogEntry, 'id' | 'timestamp' | 'pushed'>) => void;
  pushReconToThreatDB: (id: string) => void;
  toasts: ToastMessage[];
  pushToast: (text: string, variant?: ToastMessage['variant']) => void;
  dismissToast: (id: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const seedThreats: ThreatEntity[] = [
  {
    id: 't1',
    account: '918200045123',
    bank: 'State Bank of India',
    ifsc: 'SBIN0001234',
    phone: '+91 98200 00111',
    source: 'I4C Feed',
    category: 'Fake Invoice',
    date: '2026-09-20 14:32:00',
    status: 'BLOCKED',
  },
  {
    id: 't2',
    account: '409188231011',
    bank: 'HDFC Bank',
    ifsc: 'HDFC0001234',
    phone: '+91 91234 56789',
    source: 'Pillar 5 AI Honeypot',
    category: 'Invoice Fraud / Legal Coercion',
    date: '2026-09-22 09:15:00',
    status: 'BLOCKED',
  },
];

const seedVendors: VerifiedVendor[] = [
  {
    account: '9876543210',
    name: 'Apex Logistics',
    bank: 'ICICI Bank',
    ifsc: 'ICIC0004567',
    auditTrails: 12,
  },
  {
    account: '1122334455',
    name: 'Reliable Industrial Supplies',
    bank: 'Axis Bank',
    ifsc: 'UTIB0008901',
    auditTrails: 12,
  },
];

export function AppProvider({ children }: { children: ReactNode }) {
  const [threatRegistry, setThreatRegistry] = useState<ThreatEntity[]>(seedThreats);
  const [verifiedVendors] = useState<VerifiedVendor[]>(seedVendors);
  const [gatekeeperSettings, setGatekeeperSettings] = useState<GatekeeperSettings>({
    thresholdAmount: 50000,
    approverDevice: 'CFO Mobile - Rajesh\'s iPhone 15 Pro',
  });
  const [telemetryState, setTelemetryState] = useState<TelemetryState>({
    pillar1: true,
    pillar2: true,
    pillar3: true,
    pillar4: true,
  });
  const [reconLogs, setReconLogs] = useState<ReconLogEntry[]>([
    {
      id: 'r-seed-1',
      senderId: 'attacker-recon@darknet-scrape.org',
      decoyChannel: 'cfo-direct@company-decoy.com',
      timestamp: '2026-09-23 09:14:00',
      ip: '185.220.101.5',
      pushed: true,
    },
    {
      id: 'r-seed-2',
      senderId: '+91 91234 98765',
      decoyChannel: '+91 98712 34567',
      timestamp: '2026-09-22 16:30:00',
      ip: '103.21.244.12',
      pushed: true,
    },
    {
      id: 'r-seed-3',
      senderId: 'phish-bot-99@spoof-domain.co',
      decoyChannel: 'cfo-direct@company-decoy.com',
      timestamp: '2026-09-21 11:42:00',
      ip: '45.142.214.8',
      pushed: true,
    },
  ]);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const pushToast = useCallback((text: string, variant: ToastMessage['variant'] = 'success') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, text, variant }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addThreat = useCallback((t: Omit<ThreatEntity, 'id' | 'date' | 'status'>) => {
    const newThreat: ThreatEntity = {
      ...t,
      id: `t-${Date.now()}`,
      date: new Date().toISOString().replace('T', ' ').slice(0, 19),
      status: 'BLOCKED',
    };
    setThreatRegistry((prev) => [newThreat, ...prev]);
  }, []);

  const addReconLog = useCallback((e: Omit<ReconLogEntry, 'id' | 'timestamp' | 'pushed'>) => {
    const entry: ReconLogEntry = {
      ...e,
      id: `r-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
      pushed: false,
    };
    setReconLogs((prev) => [entry, ...prev]);
  }, []);

  const pushReconToThreatDB = useCallback((id: string) => {
    setReconLogs((prev) =>
      prev.map((r) => (r.id === id ? { ...r, pushed: true } : r))
    );
  }, []);

  return (
    <AppContext.Provider
      value={{
        threatRegistry,
        addThreat,
        verifiedVendors,
        gatekeeperSettings,
        setGatekeeperSettings,
        telemetryState,
        setTelemetryState,
        reconLogs,
        addReconLog,
        pushReconToThreatDB,
        toasts,
        pushToast,
        dismissToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
