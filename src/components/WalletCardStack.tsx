import { useState } from 'react';
import { ChevronDown, ChevronRight, Coffee, Plus, Wifi } from 'lucide-react';
import type { ThemeMode } from '../hooks/useTheme';
import { getPassVisualStyle } from '../lib/passStyles';
import { getRemainingCups, type CoffeeItem } from '../types/coffee';

interface WalletCardStackProps {
  activePasses: CoffeeItem[];
  depletedPasses: CoffeeItem[];
  theme: ThemeMode;
  loading: boolean;
  onOpenDetail: (item: CoffeeItem) => void;
  onOpenTopup: (item: CoffeeItem) => void;
  onOpenAdd: () => void;
}

export function WalletCardStack({
  activePasses,
  depletedPasses,
  theme,
  loading,
  onOpenDetail,
  onOpenTopup,
  onOpenAdd,
}: WalletCardStackProps) {
  const [featuredId, setFeaturedId] = useState<string | null>(null);
  const [showDepleted, setShowDepleted] = useState(false);

  if (loading && activePasses.length === 0 && depletedPasses.length === 0) {
    return (
      <div className="py-16 text-center rounded-pass bg-surface-low border border-outline-variant/20">
        <Coffee className="w-8 h-8 text-primary mx-auto animate-bounce mb-2" />
        <p className="text-xs text-on-surface-variant">正在同步您的寄杯卡片...</p>
      </div>
    );
  }

  const effectiveFeatured =
    activePasses.find((p) => p.id === featuredId) ?? activePasses[0] ?? null;
  const stackedBehind = activePasses.filter((p) => p.id !== effectiveFeatured?.id).reverse();

  const renderFeaturedCard = (item: CoffeeItem) => {
    const remaining = getRemainingCups(item);
    const ratio =
      item.total_purchased > 0
        ? Math.min(100, Math.round((remaining / item.total_purchased) * 100))
        : 0;
    const style = getPassVisualStyle(item.category, theme);

    return (
      <div
        key={item.id}
        onClick={() => onOpenDetail(item)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpenDetail(item);
          }
        }}
        style={{
          background: style.cardBg,
          color: style.textColor,
          borderTop: `1px solid ${style.topBorderColor}`,
        }}
        className={`relative z-40 ${
          stackedBehind.length > 0 ? '-mt-7' : ''
        } rounded-pass p-5 pass-card-shadow cursor-pointer active:scale-[0.985] transition-all duration-200 overflow-hidden`}
      >
        <div className="relative flex items-center justify-between mb-5">
          <span
            style={{
              backgroundColor: style.badgeBg,
              color: style.badgeText,
              border: `1px solid ${style.badgeBorder}`,
            }}
            className="text-[11px] font-semibold px-3 py-1 rounded-full"
          >
            {item.category || '咖啡系列'}
          </span>
          <Wifi style={{ color: style.mutedTextColor }} className="w-4 h-4 rotate-90 opacity-80" />
        </div>

        <div className="relative flex items-end justify-between gap-3 mb-5">
          <div className="min-w-0">
            <p style={{ color: style.mutedTextColor }} className="text-[11px] mb-1">
              目前焦點寄杯卡
            </p>
            <h2
              style={{ color: style.textColor }}
              className="text-xl font-bold tracking-tight leading-snug truncate"
            >
              {item.name}
            </h2>
          </div>
          <div className="text-right shrink-0">
            <span
              style={{ color: style.accentColor }}
              className="text-5xl font-headline font-extrabold tabular-nums leading-none"
            >
              {remaining}
            </span>
            <span style={{ color: style.mutedTextColor }} className="text-xs font-medium ml-1">
              杯剩餘
            </span>
          </div>
        </div>

        <div className="relative mb-5">
          <div
            style={{ color: style.mutedTextColor }}
            className="flex justify-between items-center text-[11px] mb-1.5 tabular-nums"
          >
            <span>
              已取 {item.total_redeemed} / 共 {item.total_purchased} 杯
            </span>
            <span>{ratio}%</span>
          </div>
          <div
            style={{ backgroundColor: style.progressTrackBg }}
            className="w-full h-2 rounded-full overflow-hidden"
          >
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${ratio}%`, background: style.progressFillBg }}
            />
          </div>
        </div>

        <div
          style={{ borderTop: `1px solid ${style.dividerColor}` }}
          className="relative flex items-center justify-between pt-3"
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenTopup(item);
            }}
            style={{
              backgroundColor: style.actionBtnBg,
              color: style.actionBtnText,
            }}
            className="inline-flex items-center gap-1 text-xs font-semibold px-3.5 py-1.5 rounded-full active:scale-95 transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>加購</span>
          </button>

          <span
            style={{ color: style.accentColor }}
            className="flex items-center gap-0.5 text-xs font-semibold"
          >
            <span>點擊展開取杯</span>
            <ChevronRight className="w-4 h-4" />
          </span>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      <section aria-label="寄杯卡片堆疊" className="pt-1">
        {activePasses.length === 0 ? (
          <div className="rounded-pass bg-surface-low border border-outline-variant/25 p-8 text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-primary/15 text-primary flex items-center justify-center mx-auto">
              <Coffee className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-bold text-on-surface">目前沒有剩餘杯數的卡片</p>
              <p className="text-xs text-on-surface-variant mt-1">
                點擊下方展開已喝完品項再次加購，或新增全新寄杯卡
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenAdd}
              className="inline-flex items-center gap-1.5 rounded-full bg-primary text-on-primary text-xs font-bold px-4 py-2.5 active:scale-95 transition-transform"
            >
              <Plus className="w-4 h-4" />
              <span>新增咖啡寄杯卡</span>
            </button>
          </div>
        ) : (
          <div className="relative flex flex-col">
            {stackedBehind.map((item, idx) => {
              const remaining = getRemainingCups(item);
              const style = getPassVisualStyle(item.category, theme);
              return (
                <div
                  key={item.id}
                  onClick={() => setFeaturedId(item.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setFeaturedId(item.id);
                    }
                  }}
                  style={{
                    zIndex: 10 + idx,
                    background: style.cardBg,
                    color: style.textColor,
                    borderTop: `1px solid ${style.topBorderColor}`,
                  }}
                  className={`relative ${
                    idx > 0 ? '-mt-7' : ''
                  } rounded-t-pass rounded-b-xl px-5 pt-4 pb-11 pass-card-shadow cursor-pointer transition-transform duration-200 hover:-translate-y-1 active:scale-[0.99]`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        style={{
                          backgroundColor: style.badgeBg,
                          color: style.badgeText,
                          border: `1px solid ${style.badgeBorder}`,
                        }}
                        className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full shrink-0"
                      >
                        {item.category || '咖啡'}
                      </span>
                      <h3 style={{ color: style.textColor }} className="text-sm font-bold truncate">
                        {item.name}
                      </h3>
                    </div>
                    <span
                      style={{ color: style.accentColor }}
                      className="text-sm font-headline font-bold tabular-nums shrink-0"
                    >
                      {remaining} 杯
                    </span>
                  </div>
                </div>
              );
            })}

            {effectiveFeatured && renderFeaturedCard(effectiveFeatured)}
          </div>
        )}
      </section>

      {depletedPasses.length > 0 && (
        <section className="flex flex-col items-center pt-1">
          <button
            type="button"
            onClick={() => setShowDepleted((prev) => !prev)}
            className="rounded-full bg-surface-low hover:bg-surface-high border border-outline-variant/25 text-on-surface-variant text-xs font-medium px-4 py-2 active:scale-95 transition-all flex items-center gap-1.5"
          >
            <span>
              {showDepleted ? '隱藏' : '顯示'}已喝完品項 ({depletedPasses.length})
            </span>
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-200 ${
                showDepleted ? 'rotate-180' : ''
              }`}
            />
          </button>

          {showDepleted && (
            <div className="w-full mt-3 space-y-2.5 animate-sheet-up">
              {depletedPasses.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl bg-surface-low/80 border border-outline-variant/20 px-4 py-3 flex items-center justify-between gap-3"
                >
                  <button
                    type="button"
                    onClick={() => onOpenDetail(item)}
                    className="min-w-0 text-left flex-1"
                  >
                    <span className="text-[10px] font-medium text-on-surface-variant">
                      {item.category} · 累計已喝 {item.total_redeemed} 杯
                    </span>
                    <p className="text-sm font-semibold text-on-surface truncate">{item.name}</p>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenTopup(item)}
                    className="shrink-0 text-xs font-bold text-primary bg-primary/15 hover:bg-primary/25 px-3.5 py-1.5 rounded-full active:scale-95 transition-all"
                  >
                    再次加購
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
