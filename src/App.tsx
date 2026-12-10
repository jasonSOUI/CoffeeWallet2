import { useMemo, useState } from 'react';
import { AddItemSheet } from './components/AddItemSheet';
import { BottomTabBar } from './components/BottomTabBar';
import { ConfirmRedeemSheet } from './components/ConfirmRedeemSheet';
import { CustomRedeemSheet } from './components/CustomRedeemSheet';
import { ExpressRedeemBar } from './components/ExpressRedeemBar';
import { HistoryView } from './components/HistoryView';
import { PassDetailSheet } from './components/PassDetailSheet';
import { SettingsView } from './components/SettingsView';
import { SetupView } from './components/SetupView';
import { ToastContainer } from './components/Toast';
import { TopHeader } from './components/TopHeader';
import { TopupSheet } from './components/TopupSheet';
import { WalletCardStack } from './components/WalletCardStack';
import { useCoffeeWallet } from './hooks/useCoffeeWallet';
import { useTheme } from './hooks/useTheme';
import type { AppTab, CoffeeItem, CoffeeLog, PendingRedeemTask } from './types/coffee';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const wallet = useCoffeeWallet();

  const [activeTab, setActiveTab] = useState<AppTab>('wallet');
  const [detailItemId, setDetailItemId] = useState<string | null>(null);
  const [pendingRedeem, setPendingRedeem] = useState<PendingRedeemTask | null>(null);
  const [customRedeemItem, setCustomRedeemItem] = useState<CoffeeItem | null>(null);
  const [topupItem, setTopupItem] = useState<CoffeeItem | null>(null);
  const [addItemOpen, setAddItemOpen] = useState(false);

  const detailItem = useMemo(
    () => (detailItemId ? wallet.items.find((i) => i.id === detailItemId) ?? null : null),
    [detailItemId, wallet.items]
  );

  const handleRequestRedeem = (item: CoffeeItem, quantity: number, note: string) => {
    setPendingRedeem({ item, quantity, note });
  };

  const handleConfirmRedeem = async () => {
    if (!pendingRedeem) return;
    const task = pendingRedeem;
    const ok = await wallet.redeemCoffee(task.item, task.quantity, task.note);
    if (ok) {
      setPendingRedeem(null);
      setDetailItemId(null);
    }
  };

  const handleDeleteLog = async (log: CoffeeLog) => {
    const typeLabel =
      log.type === 'redeem' ? '取杯扣除' : log.type === 'topup' ? '加購累加' : '建立品項';
    const confirmed = window.confirm(
      `確定要刪除【${log.item_name}】的 ${typeLabel} (${log.quantity} 杯) 紀錄嗎？\n刪除後將自動同步校正品項杯數。`
    );
    if (!confirmed) return;
    await wallet.deleteLog(log);
  };

  return (
    <div className="min-h-dvh bg-surface text-on-surface flex justify-center">
      <div className="w-full max-w-[430px] min-h-dvh flex flex-col relative pb-safe-nav">
        <ToastContainer toasts={wallet.toasts} />

        <TopHeader
          totalRemaining={wallet.summary.totalRemaining}
          totalRedeemed={wallet.summary.totalRedeemed}
          theme={theme}
          loading={wallet.loading}
          onToggleTheme={toggleTheme}
          onAddPass={() => {
            if (wallet.isConfigured) setAddItemOpen(true);
          }}
          onRefresh={() => void wallet.refresh()}
        />

        <main className="flex-1 px-4 pt-3 space-y-5">
          {!wallet.isConfigured ? (
            <SetupView onSaveConfig={wallet.saveConfig} />
          ) : activeTab === 'wallet' ? (
            <>
              <ExpressRedeemBar
                item={wallet.expressItem}
                disabled={wallet.mutating}
                onQuickRedeem={(item) => handleRequestRedeem(item, 1, '手機一鍵快速取杯')}
                onOpenDetail={(item) => setDetailItemId(item.id)}
              />

              <WalletCardStack
                activePasses={wallet.activePasses}
                depletedPasses={wallet.depletedPasses}
                theme={theme}
                loading={wallet.loading}
                onOpenDetail={(item) => setDetailItemId(item.id)}
                onOpenTopup={(item) => setTopupItem(item)}
                onOpenAdd={() => setAddItemOpen(true)}
              />
            </>
          ) : activeTab === 'history' ? (
            <HistoryView
              logs={wallet.logs}
              mutating={wallet.mutating}
              onDeleteLog={(log) => void handleDeleteLog(log)}
            />
          ) : (
            <SettingsView
              config={wallet.config}
              writeMode={wallet.writeMode}
              onSaveConfig={wallet.saveConfig}
              onClearConfig={wallet.clearConfig}
            />
          )}
        </main>

        {wallet.isConfigured && (
          <BottomTabBar activeTab={activeTab} onChangeTab={setActiveTab} />
        )}

        {/* 展開卡片詳情 Sheet */}
        <PassDetailSheet
          item={detailItem}
          logs={wallet.logs}
          theme={theme}
          mutating={wallet.mutating}
          onClose={() => setDetailItemId(null)}
          onTopup={(item) => setTopupItem(item)}
          onRequestRedeem={handleRequestRedeem}
          onOpenCustomRedeem={(item) => setCustomRedeemItem(item)}
          onDeleteLog={(log) => void handleDeleteLog(log)}
        />

        {/* 防手滑二次確認 Sheet */}
        <ConfirmRedeemSheet
          task={pendingRedeem}
          mutating={wallet.mutating}
          onCancel={() => setPendingRedeem(null)}
          onConfirm={() => void handleConfirmRedeem()}
        />

        {/* 自訂數量與門市備註 Sheet */}
        <CustomRedeemSheet
          item={customRedeemItem}
          onClose={() => setCustomRedeemItem(null)}
          onSubmit={(item, qty, note) => {
            setCustomRedeemItem(null);
            handleRequestRedeem(item, qty, note);
          }}
        />

        {/* 新增咖啡寄杯卡 Sheet */}
        <AddItemSheet
          open={addItemOpen}
          mutating={wallet.mutating}
          onClose={() => setAddItemOpen(false)}
          onSubmit={wallet.createItem}
        />

        {/* 加購累加 Sheet */}
        <TopupSheet
          item={topupItem}
          mutating={wallet.mutating}
          onClose={() => setTopupItem(null)}
          onSubmit={wallet.topupCoffee}
        />
      </div>
    </div>
  );
}
