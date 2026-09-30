import { useApp } from '@/context';
import { CheckCircle2, XCircle, Info, Zap, X } from 'lucide-react';

export default function ToastHost() {
  const { toasts, dismissToast } = useApp();

  const styles: Record<string, { bg: string; icon: typeof CheckCircle2 }> = {
    success: { bg: 'bg-emerald-600', icon: CheckCircle2 },
    error: { bg: 'bg-crimson-600', icon: XCircle },
    info: { bg: 'bg-slate-700', icon: Info },
    violet: { bg: 'bg-violet-600', icon: Zap },
  };

  return (
    <div className="fixed bottom-6 right-6 z-[200] flex flex-col gap-2 max-w-sm">
      {toasts.map((t) => {
        const s = styles[t.variant];
        const Icon = s.icon;
        return (
          <div
            key={t.id}
            className={`flex items-start gap-3 ${s.bg} text-white px-4 py-3 rounded-xl shadow-2xl animate-slide-in`}
          >
            <Icon className="w-5 h-5 mt-0.5 shrink-0" />
            <p className="text-sm font-medium leading-snug flex-1">{t.text}</p>
            <button onClick={() => dismissToast(t.id)} className="shrink-0 opacity-70 hover:opacity-100">
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
