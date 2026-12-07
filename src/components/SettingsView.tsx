import { useEffect, useState } from 'react';
import { CheckCircle2, Copy, Database, ShieldCheck, Trash2 } from 'lucide-react';
import type { WriteMode } from '../lib/supabase';
import type { SupabaseConfig } from '../types/coffee';

interface SettingsViewProps {
  config: SupabaseConfig;
  writeMode: WriteMode | null;
  onSaveConfig: (url: string, anonKey: string) => void;
  onClearConfig: () => void;
}

export function SettingsView({
  config,
  writeMode,
  onSaveConfig,
  onClearConfig,
}: SettingsViewProps) {
  const [url, setUrl] = useState(config.supabaseUrl);
  const [anonKey, setAnonKey] = useState(config.supabaseAnonKey);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setUrl(config.supabaseUrl);
    setAnonKey(config.supabaseAnonKey);
  }, [config]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim() || !anonKey.trim()) return;
    onSaveConfig(url, anonKey);
  };

  const handleCopyMagicLink = async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}?setup_url=${encodeURIComponent(
      config.supabaseUrl
    )}&setup_anon=${encodeURIComponent(config.supabaseAnonKey)}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="font-headline text-lg font-bold text-on-surface flex items-center gap-2">
          <Database className="w-5 h-5 text-primary" />
          <span>連線與系統設定</span>
        </h2>
        <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-primary/15 text-primary border border-primary/25">
          v3.0 Wallet
        </span>
      </div>

      <div className="rounded-2xl bg-surface-low border border-outline-variant/25 p-4 space-y-2">
        <div className="flex items-center gap-2 text-sm font-bold text-on-surface">
          <ShieldCheck className="w-4 h-4 text-primary" />
          <span>交易保護狀態（Supabase RPC）</span>
        </div>
        <p className="text-xs text-on-surface-variant leading-relaxed">
          {writeMode === 'rpc' ? (
            <span className="text-success font-semibold">
              已啟用原子性資料庫交易（RPC 模式），扣杯與歷程同步寫入更安全。
            </span>
          ) : writeMode === 'legacy' ? (
            <span>
              目前以相容模式運作。建議將專案中的{' '}
              <code className="px-1 py-0.5 rounded bg-surface-high text-primary">
                supabase_rpc.sql
              </code>{' '}
              貼至 Supabase SQL Editor 執行，即可升級為原子性交易保護。
            </span>
          ) : (
            <span>
              本版支援原子性 RPC 交易；執行{' '}
              <code className="px-1 py-0.5 rounded bg-surface-high text-primary">
                supabase_rpc.sql
              </code>{' '}
              後將於首次寫入自動啟用，未執行前也會自動相容運作。
            </span>
          )}
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl bg-surface-low border border-outline-variant/25 p-4 space-y-4"
      >
        <div>
          <label className="block text-xs font-semibold text-on-surface-variant mb-1.5">
            Supabase Project URL
          </label>
          <input
            type="url"
            required
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://xxxx.supabase.co"
            className="w-full rounded-xl bg-surface-container border border-outline-variant/40 text-on-surface px-3.5 py-2.5 text-xs focus:outline-none focus:border-primary"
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
            className="w-full rounded-xl bg-surface-container border border-outline-variant/40 text-on-surface px-3.5 py-2.5 text-xs focus:outline-none focus:border-primary"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-primary text-on-primary font-extrabold text-sm py-3 active:scale-[0.98] transition-all"
        >
          儲存連線設定
        </button>
      </form>

      <div className="space-y-2.5">
        <button
          type="button"
          onClick={handleCopyMagicLink}
          className="w-full rounded-2xl bg-surface-low border border-outline-variant/25 px-4 py-3.5 flex items-center justify-between text-xs font-semibold text-on-surface active:scale-[0.99] transition-all"
        >
          <span className="flex items-center gap-2">
            {copied ? (
              <CheckCircle2 className="w-4 h-4 text-success" />
            ) : (
              <Copy className="w-4 h-4 text-primary" />
            )}
            <span>{copied ? '已複製一鍵設定網址' : '複製手機一鍵導入網址'}</span>
          </span>
          <span className="text-[11px] text-on-surface-variant">跨裝置同步</span>
        </button>

        <button
          type="button"
          onClick={() => {
            if (window.confirm('確定要清除本機儲存的 Supabase 連線資訊嗎？')) {
              onClearConfig();
            }
          }}
          className="w-full rounded-2xl bg-red-500/10 border border-red-500/25 px-4 py-3.5 flex items-center justify-center gap-2 text-xs font-bold text-red-500 active:scale-[0.99] transition-all"
        >
          <Trash2 className="w-4 h-4" />
          <span>清除本機連線資訊</span>
        </button>
      </div>
    </section>
  );
}
