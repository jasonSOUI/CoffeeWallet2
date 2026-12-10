import { ChevronLeft, Coffee, Plus, Trash2 } from 'lucide-react';
import type { ThemeMode } from '../hooks/useTheme';
import { getPassVisualStyle } from '../lib/passStyles';
import { getRemainingCups, type CoffeeItem, type CoffeeLog } from '../types/coffee';

interface PassDetailSheetProps {
  item: CoffeeItem | null;
  logs: CoffeeLog[];
  theme: ThemeMode;
  mutating: boolean;
  onClose: () => void;
  onTopup: (item: CoffeeItem) => void;
  onRequestRedeem: (item: CoffeeItem, quantity: number, note: string) => void;
  onOpenCustomRedeem: (item: CoffeeItem) => void;
  onDeleteLog: (log: CoffeeLog) => void;
}

function formatLogTime(iso: string): string {
  return new Date(iso).toLocaleString('zh-TW', {
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function PassDetailSheet({
  item,
  logs,
  theme,
  mutating,
  onClose,
  onTopup,
  onRequestRedeem,
  onOpenCustomRedeem,
  onDeleteLog,
}: PassDetailSheetProps) {
  if (!item) return null;

  const remaining = getRemainingCups(item);
  const ratio =
    item.total_purchased > 0
      ? Math.min(100, Math.round((remaining / item.total_purchased) * 100))
      : 0;
  const style = getPassVisualStyle(item.category, theme);

  const itemLogs = logs
    .filter((l) => l.item_id === item.id || (!l.item_id && l.item_name === item.name))
    .slice(0, 6);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${item.name} 寄杯卡詳情`}
      className="fixed inset-0 z-50 bg-surface/95 backdrop-blur-xl flex justify-center animate-sheet-up"
    >
      <div className="w-full max-w-[430px] h-dvh flex flex-col">
        <header className="shrink-0 z-30 bg-surface/90 backdrop-blur-xl px-4 pt-safe-header pb-3 flex items-center justify-between border-b border-outline-variant/15">
          <button
            type="button"
            onClick={onClose}
            aria-label="返回錢包主頁"
            className="inline-flex items-center gap-1 text-on-surface text-sm font-semibold pl-2 pr-3 py-1.5 rounded-full bg-surface-high hover:bg-surface-bright border border-outline-variant/30 active:scale-95 transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>返回</span>
          </button>

          <div className="flex items-center gap-1.5 bg-surface-high/90 px-3 py-1 rounded-full border border-outline-variant/25">
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                remaining > 0 ? 'bg-primary animate-pulse' : 'bg-on-surface-variant'
              }`}
            />
            <span className="text-xs font-medium text-on-surface-variant">
              {remaining > 0 ? '使用中' : '已喝完'}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onTopup(item)}
            className="flex items-center gap-1 text-primary text-sm font-semibold px-3 py-1.5 rounded-full bg-primary/15 hover:bg-primary/25 active:scale-95 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>加購</span>
          </button>
        </header>

        <main className="flex-1 overflow-y-auto">
          <div className="px-4 pt-3 pb-safe-sheet flex flex-col gap-4">
          <section
            aria-label="咖啡寄杯卡詳情"
            style={{
              background: style.cardBg,
              color: style.textColor,
              borderTop: `1px solid ${style.topBorderColor}`,
            }}
            className="relative shrink-0 rounded-pass p-4 pass-card-shadow overflow-hidden"
          >
            <div className="relative flex items-center justify-between mb-2">
              <div
                style={{
                  backgroundColor: style.badgeBg,
                  color: style.badgeText,
                  border: `1px solid ${style.badgeBorder}`,
                }}
                className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full"
              >
                <Coffee className="w-3.5 h-3.5" />
                <span className="text-[11px] font-semibold">{item.category || '咖啡系列'}</span>
              </div>
              <span
                style={{ color: style.mutedTextColor }}
                className="text-[10px] font-semibold tracking-[0.22em]"
              >
                PASS
              </span>
            </div>

            <h1
              style={{ color: style.textColor }}
              className="relative font-headline text-xl font-bold tracking-tight"
            >
              {item.name}
            </h1>

            <div className="relative my-3 flex items-baseline justify-center gap-1.5">
              <div
                style={{ color: style.accentColor }}
                className="font-headline font-extrabold text-5xl leading-none tracking-tight tabular-nums"
              >
                {remaining}
              </div>
              <div
                style={{ color: style.mutedTextColor }}
                className="text-xs font-medium tracking-wider"
              >
                杯可取用
              </div>
            </div>

            <div style={{ borderTop: `1px solid ${style.dividerColor}` }} className="relative pt-2.5">
              <div
                style={{ backgroundColor: style.progressTrackBg }}
                className="w-full h-1.5 rounded-full overflow-hidden mb-2"
              >
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${ratio}%`, background: style.progressFillBg }}
                />
              </div>
              <div
                style={{ color: style.mutedTextColor }}
                className="flex items-center justify-between text-xs tabular-nums"
              >
                <span>
                  購入總數{' '}
                  <strong style={{ color: style.textColor }} className="font-semibold">
                    {item.total_purchased}
                  </strong>{' '}
                  杯
                </span>
                <span>
                  已領取{' '}
                  <strong style={{ color: style.textColor }} className="font-semibold">
                    {item.total_redeemed}
                  </strong>{' '}
                  杯
                </span>
              </div>
            </div>
          </section>

          <section aria-label="快速取杯扣減" className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between px-1">
              <h2 className="text-xs font-semibold tracking-wider text-on-surface-variant">
                快速取杯扣減
              </h2>
              <span className="text-[11px] text-on-surface-variant/75">單手操作模式</span>
            </div>

            {remaining > 0 ? (
              <>
                <button
                  type="button"
                  disabled={mutating}
                  onClick={() => onRequestRedeem(item, 1, '出示卡片快速取杯')}
                  className="w-full rounded-2xl bg-gradient-to-b from-primary to-primary-container text-on-primary py-3 px-5 shadow-lg shadow-primary/20 flex flex-col items-center justify-center active:scale-[0.98] disabled:opacity-50 transition-all"
                >
                  <span className="font-headline text-lg font-extrabold tracking-tight">
                    取 1 杯
                  </span>
                  <span className="text-[11px] font-medium opacity-85 mt-0.5">防手滑二次確認</span>
                </button>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    disabled={mutating || remaining < 2}
                    onClick={() => onRequestRedeem(item, 2, '出示卡片快速取 2 杯')}
                    className="rounded-xl bg-surface-high hover:bg-surface-bright border border-outline-variant/30 text-on-surface py-2.5 px-3 font-headline text-base font-bold active:scale-[0.97] disabled:opacity-40 transition-all"
                  >
                    取 2 杯
                  </button>
                  <button
                    type="button"
                    disabled={mutating}
                    onClick={() => onOpenCustomRedeem(item)}
                    className="rounded-xl bg-surface-high hover:bg-surface-bright border border-outline-variant/30 text-on-surface py-2.5 px-3 text-xs font-semibold active:scale-[0.97] disabled:opacity-40 transition-all"
                  >
                    自訂數量與門市備註
                  </button>
                </div>
              </>
            ) : (
              <button
                type="button"
                onClick={() => onTopup(item)}
                className="w-full rounded-2xl bg-primary text-on-primary py-3.5 px-5 font-bold text-sm active:scale-[0.98] transition-all"
              >
                此品項已喝完 · 立即再次加購
              </button>
            )}
          </section>

          <section aria-label="此品項近期紀錄" className="flex flex-col gap-2">
            <div className="flex items-center justify-between px-1">
              <h2 className="text-xs font-semibold tracking-wider text-on-surface-variant">
                此品項近期紀錄
              </h2>
              <span className="text-[11px] text-on-surface-variant/75">
                近 {itemLogs.length} 筆
              </span>
            </div>

            {itemLogs.length === 0 ? (
              <div className="rounded-2xl bg-surface-low border border-outline-variant/20 p-5 text-center text-xs text-on-surface-variant">
                尚無此品項的變動紀錄
              </div>
            ) : (
              <div className="rounded-2xl bg-surface-low border border-outline-variant/25 divide-y divide-outline-variant/20 overflow-hidden">
                {itemLogs.map((log) => {
                  const label =
                    log.type === 'redeem' ? '取杯' : log.type === 'topup' ? '加購' : '新增';
                  return (
                    <div
                      key={log.id}
                      className="flex items-center justify-between gap-2 px-4 py-2.5"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-on-surface truncate">
                          {label} · {formatLogTime(log.created_at)}
                        </p>
                        {log.note && (
                          <p className="text-xs text-on-surface-variant truncate mt-0.5">
                            {log.note}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span
                          className={`font-headline text-sm font-bold tabular-nums ${
                            log.type === 'redeem' ? 'text-on-surface-variant' : 'text-primary'
                          }`}
                        >
                          {log.type === 'redeem' ? '-' : '+'}
                          {log.quantity} 杯
                        </span>
                        <button
                          type="button"
                          disabled={mutating}
                          onClick={() => onDeleteLog(log)}
                          aria-label="刪除此紀錄並復原杯數"
                          className="p-1.5 rounded-lg text-on-surface-variant/65 hover:text-danger hover:bg-danger/10 active:scale-90 transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
          <button
            type="button"
            onClick={onClose}
            className="w-full shrink-0 rounded-2xl bg-surface-high hover:bg-surface-bright border border-outline-variant/30 text-on-surface py-3.5 px-4 text-sm font-semibold inline-flex items-center justify-center gap-1.5 active:scale-[0.98] transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>返回錢包主頁</span>
          </button>
          </div>
        </main>
      </div>
    </div>
  );
}
