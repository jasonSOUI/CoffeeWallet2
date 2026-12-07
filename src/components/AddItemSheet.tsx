import { useEffect, useState } from 'react';
import { COFFEE_CATEGORIES } from '../lib/passStyles';

interface AddItemSheetProps {
  open: boolean;
  mutating: boolean;
  onClose: () => void;
  onSubmit: (name: string, category: string, quantity: number) => Promise<boolean>;
}

export function AddItemSheet({ open, mutating, onClose, onSubmit }: AddItemSheetProps) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState<string>(COFFEE_CATEGORIES[0]);
  const [quantity, setQuantity] = useState(10);

  useEffect(() => {
    if (open) {
      setName('');
      setCategory(COFFEE_CATEGORIES[0]);
      setQuantity(10);
    }
  }, [open]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || quantity < 1) return;
    const ok = await onSubmit(name.trim(), category, quantity);
    if (ok) onClose();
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

        <h3 className="font-headline text-lg font-bold text-on-surface mb-4">新增咖啡寄杯卡</h3>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-on-surface-variant mb-1.5">
              咖啡品項名稱
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="例如：特大冰拿鐵、大杯特選美式"
              className="w-full rounded-xl bg-surface-container border border-outline-variant/40 text-on-surface placeholder:text-on-surface-variant/45 px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-on-surface-variant mb-1.5">
              卡片系列風格
            </label>
            <div className="flex flex-wrap gap-2">
              {COFFEE_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border active:scale-95 transition-all ${
                    category === cat
                      ? 'bg-primary text-on-primary border-primary'
                      : 'bg-surface-container text-on-surface-variant border-outline-variant/30'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-on-surface-variant mb-1.5">
              初始購入杯數
            </label>
            <input
              type="number"
              min={1}
              max={500}
              required
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value || '1', 10)))}
              className="w-full rounded-xl bg-surface-container border border-outline-variant/40 text-center font-headline text-2xl font-extrabold text-primary py-2.5 focus:outline-none focus:border-primary"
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
              disabled={mutating || !name.trim()}
              className="rounded-2xl bg-primary py-3.5 text-sm font-extrabold text-on-primary active:scale-95 disabled:opacity-40 transition-all"
            >
              {mutating ? '建立中...' : '建立卡片'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
