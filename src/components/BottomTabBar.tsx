import { History, Settings, Wallet } from 'lucide-react';
import type { AppTab } from '../types/coffee';

interface BottomTabBarProps {
  activeTab: AppTab;
  onChangeTab: (tab: AppTab) => void;
}

const TABS: { id: AppTab; label: string; icon: typeof Wallet }[] = [
  { id: 'wallet', label: '錢包', icon: Wallet },
  { id: 'history', label: '歷史紀錄', icon: History },
  { id: 'settings', label: '設定', icon: Settings },
];

export function BottomTabBar({ activeTab, onChangeTab }: BottomTabBarProps) {
  return (
    <nav
      aria-label="主導覽列"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 w-[calc(100%-32px)] max-w-[398px] z-40 bg-surface-low/90 backdrop-blur-xl border border-outline-variant/25 rounded-2xl shadow-xl flex justify-around items-center px-2.5 py-2"
      style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
    >
      {TABS.map(({ id, label, icon: Icon }) => {
        const isActive = activeTab === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => onChangeTab(id)}
            className={`flex-1 flex flex-col items-center justify-center rounded-xl py-1.5 active:scale-95 transition-all ${
              isActive
                ? 'bg-primary-container/20 text-primary font-semibold'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <Icon className="w-5 h-5" />
            <span className="text-[11px] mt-0.5">{label}</span>
          </button>
        );
      })}
    </nav>
  );
}
