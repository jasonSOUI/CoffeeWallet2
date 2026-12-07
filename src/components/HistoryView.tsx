import { useMemo, useState } from 'react';
import { History, Trash2 } from 'lucide-react';
import type { CoffeeLog, CoffeeLogType } from '../types/coffee';

interface HistoryViewProps {
  logs: CoffeeLog[];
  mutating: boolean;
  onDeleteLog: (log: CoffeeLog) => void;
}

type FilterType = 'all' | CoffeeLogType;

function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleString('zh-TW', {
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function HistoryView({ logs, mutating, onDeleteLog }: HistoryViewProps) {
  const [filter, setFilter] = useState<FilterType>('all');

  const filteredLogs = useMemo(() => {
    if (filter === 'all') return logs;
    return logs.filter((l) => l.type === filter);
  }, [logs, filter]);

  const filters: { id: FilterType; label: string }[] = [
    { id: 'all', label: `全部 (${logs.length})` },
    { id: 'redeem', label: '取杯' },
    { id: 'topup', label: '加購' },
    { id: 'create', label: '新增' },
  ];

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-headline text-lg font-bold text-on-surface flex items-center gap-2">
          <History className="w-5 h-5 text-primary" />
          <span>取杯與加購紀錄</span>
        </h2>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold shrink-0 border active:scale-95 transition-all ${
              filter === f.id
                ? 'bg-primary text-on-primary border-primary'
                : 'bg-surface-low text-on-surface-variant border-outline-variant/25'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {filteredLogs.length === 0 ? (
        <div className="rounded-2xl bg-surface-low border border-outline-variant/20 py-14 text-center text-xs text-on-surface-variant">
          目前沒有符合條件的歷史紀錄
        </div>
      ) : (
        <div className="rounded-2xl bg-surface-low border border-outline-variant/25 divide-y divide-outline-variant/20 overflow-hidden">
          {filteredLogs.map((log) => {
            const badge =
              log.type === 'redeem'
                ? { text: '取杯', cls: 'bg-primary/15 text-primary border-primary/25' }
                : log.type === 'topup'
                ? { text: '加購', cls: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/25' }
                : { text: '新增', cls: 'bg-sky-500/15 text-sky-600 dark:text-sky-400 border-sky-500/25' };

            return (
              <div
                key={log.id}
                className="flex items-center justify-between gap-3 px-4 py-3.5 hover:bg-surface-container/50 transition-colors"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${badge.cls}`}>
                      {badge.text}
                    </span>
                    <h3 className="text-sm font-bold text-on-surface truncate">{log.item_name}</h3>
                  </div>
                  <p className="text-[11px] text-on-surface-variant truncate">
                    {formatDateTime(log.created_at)}
                    {log.note ? ` · ${log.note}` : ''}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className={`font-headline text-sm font-extrabold tabular-nums ${
                      log.type === 'redeem' ? 'text-primary' : 'text-success'
                    }`}
                  >
                    {log.type === 'redeem' ? '-' : '+'}
                    {log.quantity} 杯
                  </span>
                  <button
                    type="button"
                    disabled={mutating}
                    onClick={() => onDeleteLog(log)}
                    aria-label="刪除紀錄並復原杯數"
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
  );
}
