import { Coffee } from 'lucide-react';
import { getRemainingCups, type PendingRedeemTask } from '../types/coffee';

interface ConfirmRedeemSheetProps {
  task: PendingRedeemTask | null;
  mutating: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export function ConfirmRedeemSheet({
  task,
  mutating,
  onCancel,
  onConfirm,
}: ConfirmRedeemSheetProps) {
  if (!task) return null;

  const currentRemaining = getRemainingCups(task.item);
  const afterRemaining = Math.max(0, currentRemaining - task.quantity);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/70 backdrop-blur-sm"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-[430px] bg-surface-high rounded-t-3xl border-t border-outline-variant/40 p-5 pb-safe-sheet shadow-2xl animate-sheet-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-10 h-1 rounded-full bg-outline-variant/60 mx-auto mb-4" />

        <div className="w-12 h-12 rounded-2xl bg-primary/15 text-primary border border-primary/25 flex items-center justify-center mx-auto mb-3">
          <Coffee className="w-6 h-6" />
        </div>

        <h3 className="font-headline text-lg font-bold text-on-surface text-center">
          確認取杯扣減
        </h3>
        <p className="text-xs text-on-surface-variant text-center mt-1 mb-4">
          請確認品項與數量，避免手滑誤扣
        </p>

        <div className="rounded-2xl bg-surface-container border border-outline-variant/25 p-4 space-y-2 mb-5 text-xs">
          <div className="flex justify-between items-center">
            <span className="text-on-surface-variant">咖啡品項</span>
            <span className="font-bold text-on-surface">{task.item.name}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-on-surface-variant">本次扣除</span>
            <span className="font-headline font-extrabold text-sm text-primary tabular-nums">
              -{task.quantity} 杯
            </span>
          </div>
          {task.note && (
            <div className="flex justify-between items-center gap-3">
              <span className="text-on-surface-variant shrink-0">備註</span>
              <span className="text-on-surface truncate">{task.note}</span>
            </div>
          )}
          <div className="flex justify-between items-center pt-2 border-t border-outline-variant/25">
            <span className="text-on-surface-variant">扣除後剩餘</span>
            <span className="font-headline font-bold text-success tabular-nums">
              {afterRemaining} 杯
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            disabled={mutating}
            onClick={onCancel}
            className="rounded-2xl bg-surface-container border border-outline-variant/30 py-3.5 text-sm font-semibold text-on-surface-variant hover:text-on-surface active:scale-95 transition-all"
          >
            取消
          </button>
          <button
            type="button"
            disabled={mutating}
            onClick={onConfirm}
            className="rounded-2xl bg-primary py-3.5 text-sm font-extrabold text-on-primary active:scale-95 disabled:opacity-50 transition-all shadow-md shadow-primary/20"
          >
            {mutating ? '處理中...' : '確認扣減'}
          </button>
        </div>
      </div>
    </div>
  );
}
