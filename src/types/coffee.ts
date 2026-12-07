export type CoffeeCategory =
  | '特選系列'
  | '濃萃系列'
  | '美式系列'
  | '拿鐵系列'
  | '特調系列'
  | string;

export interface CoffeeItem {
  id: string;
  name: string;
  total_purchased: number;
  total_redeemed: number;
  category: CoffeeCategory;
  created_at: string;
  updated_at: string;
}

export type CoffeeLogType = 'redeem' | 'topup' | 'create';

export interface CoffeeLog {
  id: string;
  item_id: string | null;
  item_name: string;
  type: CoffeeLogType;
  quantity: number;
  note: string;
  created_at: string;
}

export interface SupabaseConfig {
  supabaseUrl: string;
  supabaseAnonKey: string;
}

export interface PendingRedeemTask {
  item: CoffeeItem;
  quantity: number;
  note: string;
}

export type AppTab = 'wallet' | 'history' | 'settings';

export type ToastTone = 'success' | 'error' | 'info';

export interface ToastMessage {
  id: number;
  text: string;
  tone: ToastTone;
}

export function getRemainingCups(item: Pick<CoffeeItem, 'total_purchased' | 'total_redeemed'>): number {
  return Math.max(0, item.total_purchased - item.total_redeemed);
}
