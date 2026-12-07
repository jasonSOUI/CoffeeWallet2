import { useEffect, useState } from 'react';
import { getRemainingCups, type CoffeeItem } from '../types/coffee';

interface CustomRedeemSheetProps {
  item: CoffeeItem | null;
  onClose: () => void;
  onSubmit: (item: CoffeeItem, quantity: number, note: string) => void;
}

const QUICK_QUANTITIES = [1, 2, 3, 5];

export function CustomRedeemSheet({ item, onClose, onSubmit }: CustomRedeemSheetProps) {
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState('');

  useEffect(() => {
    if (item) {
      setQuantity(1);
      setNote('');
    }
  }, [item]);

  if (!item) return null;

  const remaining = getRemainingCups(item);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (quantity < 1 || quantity > remaining) return;
    onSubmit(item, quantity, note.trim() || '自訂取杯扣除');
  };

  return (
    <div
      className="fixed inset-0 z-[55] flex items-end justify-center bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[430px] bg-surface-high rounded-t-3xl border-t border-outline-variant/40 p-5 pb-safe-sheet shadow-2xl animate-sheet-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-10 h-1 rounded-full bg-outline-variant/60 mx-auto mb-4" />

        <h3 className="font-headline text-lg font-bold text-on-surface">自訂數量與門市備註</h3>
        <p className="text-xs text-on-surface-variant mt-0.5 mb-4">
          {item.name} · 目前剩餘 <span className="text-primary font-bold">{remaining}</span> 杯
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-on-surface-variant mb-2">
              取杯數量
            </label>
            <div className="grid grid-cols-4 gap-2 mb-2.5">
              {QUICK_QUANTITIES.map((q) => (
                <button
                  key={q}
                  type="button"
                  disabled={q > remaining}
                  onClick={() => setQuantity(q)}
                  className={`py-2 rounded-xl text-xs font-bold border active:scale-95 disabled:opacity-35 transition-all ${
                    quantity === q
                      ? 'bg-primary text-on-primary border-primary'
                      : 'bg-surface-container text-on-surface border-outline-variant/30'
                  }`}
                >
                  {q} 杯
                </button>
              ))}
            </div>
            <input
              type="number"
              min={1}
              max={remaining}
              required
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value || '1', 10)))}
              className="w-full rounded-xl bg-surface-container border border-outline-variant/40 text-center font-headline text-2xl font-extrabold text-primary py-2.5 focus:outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-on-surface-variant mb-1.5">
              門市或備註（選填）
            </label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="例如：7-11 鑫東門門市"
              className="w-full rounded-xl bg-surface-container border border-outline-variant/40 text-on-surface placeholder:text-on-surface-variant/45 px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="rounded-2xl bg-surface-container border border-outline-variant/30 py-3.5 text-sm font-semibold text-on-surface-variant active:scale-95 transition-all"
            >
              取消
            </button>
            <button
              type="submit"
              disabled={quantity < 1 || quantity > remaining}
              className="rounded-2xl bg-primary py-3.5 text-sm font-extrabold text-on-primary active:scale-95 disabled:opacity-40 transition-all"
            >
              下一步確認
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
