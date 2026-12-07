import { Zap } from 'lucide-react';
import { getRemainingCups, type CoffeeItem } from '../types/coffee';

interface ExpressRedeemBarProps {
  item: CoffeeItem | null;
  disabled?: boolean;
  onQuickRedeem: (item: CoffeeItem) => void;
  onOpenDetail: (item: CoffeeItem) => void;
}

export function ExpressRedeemBar({
  item,
  disabled,
  onQuickRedeem,
  onOpenDetail,
}: ExpressRedeemBarProps) {
  if (!item) return null;
  const remaining = getRemainingCups(item);

  return (
    <section aria-label="每日特快取杯">
      <div className="rounded-2xl bg-surface-low p-3.5 shadow-md pass-specular border border-outline-variant/20 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onOpenDetail(item)}
          className="min-w-0 text-left flex-1 active:opacity-80 transition-opacity"
        >
          <div className="flex items-center gap-1 text-[11px] font-semibold text-primary mb-0.5">
            <Zap className="w-3.5 h-3.5 fill-current" />
            <span>每日特快取杯</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-sm font-bold text-on-surface truncate">{item.name}</span>
            <span className="text-xs text-on-surface-variant tabular-nums shrink-0">
              剩餘 {remaining} 杯
            </span>
          </div>
        </button>

        <button
          type="button"
          disabled={disabled}
          onClick={() => onQuickRedeem(item)}
          className="shrink-0 rounded-full bg-primary text-on-primary font-bold text-xs px-4 py-2.5 shadow-sm shadow-primary/25 hover:opacity-95 active:scale-95 disabled:opacity-50 transition-all"
        >
          一鍵 -1 杯
        </button>
      </div>
    </section>
  );
}
