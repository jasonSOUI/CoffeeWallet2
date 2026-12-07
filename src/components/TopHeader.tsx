import { Coffee, Moon, Plus, RefreshCw, Sun } from 'lucide-react';
import type { ThemeMode } from '../hooks/useTheme';

interface TopHeaderProps {
  totalRemaining: number;
  totalRedeemed: number;
  theme: ThemeMode;
  loading: boolean;
  onToggleTheme: () => void;
  onAddPass: () => void;
  onRefresh: () => void;
}

export function TopHeader({
  totalRemaining,
  totalRedeemed,
  theme,
  loading,
  onToggleTheme,
  onAddPass,
  onRefresh,
}: TopHeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-surface/85 backdrop-blur-xl px-4 py-3 flex items-center justify-between border-b border-outline-variant/15">
      <button
        type="button"
        onClick={onRefresh}
        className="flex items-center gap-2.5 text-left active:scale-[0.98] transition-transform"
        title="點擊重新整理庫存"
      >
        <div className="w-9 h-9 rounded-xl bg-primary-container/20 border border-primary/25 flex items-center justify-center text-primary">
          {loading ? (
            <RefreshCw className="w-[18px] h-[18px] animate-spin" />
          ) : (
            <Coffee className="w-[19px] h-[19px]" />
          )}
        </div>
        <div>
          <h1 className="text-xl font-headline font-extrabold tracking-tight text-on-surface leading-none">
            CoffeeWallet
          </h1>
          <p className="text-xs text-on-surface-variant mt-1 tabular-nums">
            總剩餘 <span className="font-semibold text-on-surface">{totalRemaining}</span> 杯 · 已取{' '}
            {totalRedeemed} 杯
          </p>
        </div>
      </button>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label="切換深淺色主題"
          className="w-9 h-9 rounded-full bg-surface-high text-on-surface-variant hover:text-on-surface active:scale-95 transition-all flex items-center justify-center border border-outline-variant/25"
        >
          {theme === 'dark' ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
        </button>
        <button
          type="button"
          onClick={onAddPass}
          aria-label="新增寄杯品項"
          className="w-9 h-9 rounded-full bg-primary text-on-primary hover:opacity-90 active:scale-95 transition-all flex items-center justify-center shadow-md shadow-primary/20"
        >
          <Plus className="w-5 h-5 stroke-[2.5]" />
        </button>
      </div>
    </header>
  );
}
