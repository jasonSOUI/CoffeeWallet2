import type { ToastMessage } from '../types/coffee';

interface ToastContainerProps {
  toasts: ToastMessage[];
}

export function ToastContainer({ toasts }: ToastContainerProps) {
  if (toasts.length === 0) return null;

  return (
    <div
      style={{ top: 'calc(56px + env(safe-area-inset-top))' }}
      className="fixed left-1/2 -translate-x-1/2 z-[70] flex flex-col gap-2 w-[calc(100%-32px)] max-w-[380px] pointer-events-none"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`px-4 py-2.5 rounded-full text-xs font-semibold text-center shadow-xl border backdrop-blur-md animate-sheet-up ${
            toast.tone === 'error'
              ? 'bg-red-600/95 text-white border-red-400/50'
              : toast.tone === 'success'
              ? 'bg-primary text-on-primary border-primary/50'
              : 'bg-surface-bright text-on-surface border-outline-variant/40'
          }`}
        >
          {toast.text}
        </div>
      ))}
    </div>
  );
}
