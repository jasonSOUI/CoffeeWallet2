import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  applySetupParamsFromUrl,
  clearStoredConfig,
  getStoredConfig,
  saveStoredConfig,
} from '../lib/config';
import { createWalletService, type WriteMode } from '../lib/supabase';
import {
  getRemainingCups,
  type CoffeeItem,
  type CoffeeLog,
  type SupabaseConfig,
  type ToastMessage,
  type ToastTone,
} from '../types/coffee';

export function useCoffeeWallet() {
  const [config, setConfig] = useState<SupabaseConfig>(() => {
    applySetupParamsFromUrl();
    return getStoredConfig();
  });
  const [items, setItems] = useState<CoffeeItem[]>([]);
  const [logs, setLogs] = useState<CoffeeLog[]>([]);
  const [loading, setLoading] = useState(false);
  const [mutating, setMutating] = useState(false);
  const [writeMode, setWriteMode] = useState<WriteMode | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const isConfigured = Boolean(config.supabaseUrl && config.supabaseAnonKey);

  const pushToast = useCallback((text: string, tone: ToastTone = 'info') => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev, { id, text, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  const service = useMemo(() => {
    if (!isConfigured) return null;
    try {
      return createWalletService(config);
    } catch {
      return null;
    }
  }, [config, isConfigured]);

  const refresh = useCallback(async () => {
    if (!service) return;
    setLoading(true);
    try {
      const data = await service.fetchAll();
      setItems(data.items);
      setLogs(data.logs);
    } catch (err) {
      const msg = err instanceof Error ? err.message : '請確認 Supabase 設定與 SQL 腳本';
      pushToast(`讀取失敗：${msg}`, 'error');
    } finally {
      setLoading(false);
    }
  }, [service, pushToast]);

  useEffect(() => {
    if (service) {
      void refresh();
    }
  }, [service, refresh]);

  const saveConfig = useCallback(
    (url: string, anonKey: string) => {
      const updated = saveStoredConfig(url, anonKey);
      setConfig(updated);
      pushToast('連線設定已儲存', 'success');
    },
    [pushToast]
  );

  const clearConfig = useCallback(() => {
    clearStoredConfig();
    setConfig({ supabaseUrl: '', supabaseAnonKey: '' });
    setItems([]);
    setLogs([]);
    setWriteMode(null);
    pushToast('已清除 Supabase 連線設定', 'info');
  }, [pushToast]);

  const redeemCoffee = useCallback(
    async (item: CoffeeItem, quantity: number, note: string) => {
      if (!service) return false;
      setMutating(true);
      try {
        const mode = await service.redeem(item, quantity, note);
        setWriteMode(mode);
        pushToast(`已取用 ${quantity} 杯「${item.name}」`, 'success');
        await refresh();
        return true;
      } catch (err) {
        const msg = err instanceof Error ? err.message : '扣除失敗';
        pushToast(`扣除失敗：${msg}`, 'error');
        return false;
      } finally {
        setMutating(false);
      }
    },
    [service, pushToast, refresh]
  );

  const topupCoffee = useCallback(
    async (item: CoffeeItem, quantity: number, note: string) => {
      if (!service) return false;
      setMutating(true);
      try {
        const mode = await service.topup(item, quantity, note);
        setWriteMode(mode);
        pushToast(`已為「${item.name}」加購 ${quantity} 杯`, 'success');
        await refresh();
        return true;
      } catch (err) {
        const msg = err instanceof Error ? err.message : '加購失敗';
        pushToast(`加購失敗：${msg}`, 'error');
        return false;
      } finally {
        setMutating(false);
      }
    },
    [service, pushToast, refresh]
  );

  const createItem = useCallback(
    async (name: string, category: string, quantity: number) => {
      if (!service) return false;
      setMutating(true);
      try {
        const mode = await service.createItem(name, category, quantity);
        setWriteMode(mode);
        pushToast(`已新增品項「${name}」(${quantity} 杯)`, 'success');
        await refresh();
        return true;
      } catch (err) {
        const msg = err instanceof Error ? err.message : '新增失敗';
        pushToast(`新增失敗：${msg}`, 'error');
        return false;
      } finally {
        setMutating(false);
      }
    },
    [service, pushToast, refresh]
  );

  const deleteLog = useCallback(
    async (log: CoffeeLog) => {
      if (!service) return false;
      setMutating(true);
      try {
        const mode = await service.deleteLog(log, items);
        setWriteMode(mode);
        pushToast('已刪除紀錄並同步校正杯數', 'success');
        await refresh();
        return true;
      } catch (err) {
        const msg = err instanceof Error ? err.message : '刪除失敗';
        pushToast(`刪除失敗：${msg}`, 'error');
        return false;
      } finally {
        setMutating(false);
      }
    },
    [service, items, pushToast, refresh]
  );

  // 統計摘要與排序
  const summary = useMemo(() => {
    const activeItems = items.filter((item) => getRemainingCups(item) > 0);
    const depletedItems = items.filter((item) => getRemainingCups(item) === 0);
    const totalPurchased = items.reduce((acc, i) => acc + i.total_purchased, 0);
    const totalRedeemed = items.reduce((acc, i) => acc + i.total_redeemed, 0);
    const totalRemaining = Math.max(0, totalPurchased - totalRedeemed);

    return {
      activeCount: activeItems.length,
      depletedCount: depletedItems.length,
      totalPurchased,
      totalRedeemed,
      totalRemaining,
    };
  }, [items]);

  // 依最近活動時間排序取得「每日特快取杯」最常用品項
  const expressItem = useMemo(() => {
    const active = items.filter((i) => getRemainingCups(i) > 0);
    if (active.length === 0) return null;

    const getLatestTime = (item: CoffeeItem) => {
      const latestLog = logs.find((l) => l.item_id === item.id || (!l.item_id && l.item_name === item.name));
      if (latestLog?.created_at) return new Date(latestLog.created_at).getTime();
      if (item.updated_at) return new Date(item.updated_at).getTime();
      return new Date(item.created_at).getTime();
    };

    return [...active].sort((a, b) => {
      const diff = getLatestTime(b) - getLatestTime(a);
      if (diff !== 0) return diff;
      return getRemainingCups(b) - getRemainingCups(a);
    })[0];
  }, [items, logs]);

  // 有剩餘的品項：依剩餘數由少到多排在堆疊上方，最多（或最近使用）的放最前方主卡
  const activePasses = useMemo(() => {
    return items
      .filter((i) => getRemainingCups(i) > 0)
      .sort((a, b) => getRemainingCups(b) - getRemainingCups(a));
  }, [items]);

  const depletedPasses = useMemo(() => {
    return items
      .filter((i) => getRemainingCups(i) === 0)
      .sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime());
  }, [items]);

  return {
    config,
    isConfigured,
    items,
    logs,
    loading,
    mutating,
    writeMode,
    toasts,
    summary,
    expressItem,
    activePasses,
    depletedPasses,
    refresh,
    saveConfig,
    clearConfig,
    redeemCoffee,
    topupCoffee,
    createItem,
    deleteLog,
  };
}
