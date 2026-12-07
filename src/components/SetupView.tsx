import { useState } from 'react';
import { Coffee } from 'lucide-react';

interface SetupViewProps {
  onSaveConfig: (url: string, anonKey: string) => void;
}

export function SetupView({ onSaveConfig }: SetupViewProps) {
  const [url, setUrl] = useState('');
  const [anonKey, setAnonKey] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim() || !anonKey.trim()) return;
    onSaveConfig(url, anonKey);
  };

  return (
    <div className="min-h-[75dvh] flex items-center justify-center px-1">
      <div className="w-full rounded-pass bg-surface-low border border-outline-variant/30 p-6 pass-specular pass-card-shadow space-y-5">
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-primary/15 text-primary border border-primary/25 flex items-center justify-center mx-auto">
            <Coffee className="w-7 h-7" />
          </div>
          <h2 className="font-headline text-xl font-extrabold text-on-surface">
            連結您的 CoffeeWallet
          </h2>
          <p className="text-xs text-on-surface-variant leading-relaxed">
            初次使用請輸入 Supabase Project URL 與 Anon Key，即可同步您的咖啡寄杯卡片。
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-on-surface-variant mb-1.5">
              Supabase URL
            </label>
            <input
              type="url"
              required
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://xxxx.supabase.co"
              className="w-full rounded-xl bg-surface-container border border-outline-variant/40 text-on-surface px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-on-surface-variant mb-1.5">
              Supabase Anon Key
            </label>
            <input
              type="text"
              required
              value={anonKey}
              onChange={(e) => setAnonKey(e.target.value)}
              placeholder="eyJhbG..."
              className="w-full rounded-xl bg-surface-container border border-outline-variant/40 text-on-surface px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-2xl bg-primary text-on-primary font-extrabold text-sm py-3.5 shadow-lg shadow-primary/20 active:scale-[0.98] transition-all"
          >
            儲存連線並開啟錢包
          </button>
        </form>
      </div>
    </div>
  );
}
