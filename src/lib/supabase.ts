import { createClient, type PostgrestError, type SupabaseClient } from '@supabase/supabase-js';
import type { CoffeeItem, CoffeeLog, SupabaseConfig } from '../types/coffee';

export type WriteMode = 'rpc' | 'legacy';

export interface WalletService {
  fetchAll(): Promise<{ items: CoffeeItem[]; logs: CoffeeLog[] }>;
  redeem(item: CoffeeItem, quantity: number, note: string): Promise<WriteMode>;
  topup(item: CoffeeItem, quantity: number, note: string): Promise<WriteMode>;
  createItem(name: string, category: string, quantity: number): Promise<WriteMode>;
  deleteLog(log: CoffeeLog, items: CoffeeItem[]): Promise<WriteMode>;
}

function isRpcMissingError(error: PostgrestError | null): boolean {
  if (!error) return false;
  return (
    error.code === 'PGRST202' ||
    error.code === '42883' ||
    error.message.includes('Could not find the function')
  );
}

export function createWalletService(config: SupabaseConfig): WalletService {
  const client: SupabaseClient = createClient(config.supabaseUrl, config.supabaseAnonKey);

  return {
    async fetchAll() {
      const [itemsRes, logsRes] = await Promise.all([
        client.from('coffee_items').select('*').order('created_at', { ascending: true }),
        client.from('coffee_logs').select('*').order('created_at', { ascending: false }),
      ]);

      if (itemsRes.error) throw new Error(itemsRes.error.message);
      if (logsRes.error) throw new Error(logsRes.error.message);

      return {
        items: (itemsRes.data as CoffeeItem[]) ?? [],
        logs: (logsRes.data as CoffeeLog[]) ?? [],
      };
    },

    async redeem(item, quantity, note) {
      const cleanNote = note.trim() || '取杯扣除';

      const { error: rpcError } = await client.rpc('cw_redeem_coffee', {
        p_item_id: item.id,
        p_quantity: quantity,
        p_note: cleanNote,
      });

      if (!rpcError) return 'rpc';
      if (!isRpcMissingError(rpcError)) throw new Error(rpcError.message);

      // Fallback：尚未執行 supabase_rpc.sql 時，自動降級並完整檢查寫入錯誤
      const remaining = item.total_purchased - item.total_redeemed;
      if (quantity > remaining) {
        throw new Error(`取杯數 (${quantity} 杯) 超過剩餘量 (${remaining} 杯)`);
      }

      const { error: updateErr } = await client
        .from('coffee_items')
        .update({
          total_redeemed: item.total_redeemed + quantity,
          updated_at: new Date().toISOString(),
        })
        .eq('id', item.id);

      if (updateErr) throw new Error(updateErr.message);

      const { error: logErr } = await client.from('coffee_logs').insert([
        {
          item_id: item.id,
          item_name: item.name,
          type: 'redeem',
          quantity,
          note: cleanNote,
        },
      ]);

      if (logErr) throw new Error(`已更新杯數，但寫入歷程失敗：${logErr.message}`);
      return 'legacy';
    },

    async topup(item, quantity, note) {
      const cleanNote = note.trim() || '加購累加';

      const { error: rpcError } = await client.rpc('cw_topup_coffee', {
        p_item_id: item.id,
        p_quantity: quantity,
        p_note: cleanNote,
      });

      if (!rpcError) return 'rpc';
      if (!isRpcMissingError(rpcError)) throw new Error(rpcError.message);

      const { error: updateErr } = await client
        .from('coffee_items')
        .update({
          total_purchased: item.total_purchased + quantity,
          updated_at: new Date().toISOString(),
        })
        .eq('id', item.id);

      if (updateErr) throw new Error(updateErr.message);

      const { error: logErr } = await client.from('coffee_logs').insert([
        {
          item_id: item.id,
          item_name: item.name,
          type: 'topup',
          quantity,
          note: cleanNote,
        },
      ]);

      if (logErr) throw new Error(`已更新杯數，但寫入歷程失敗：${logErr.message}`);
      return 'legacy';
    },

    async createItem(name, category, quantity) {
      const cleanName = name.trim();
      const { error: rpcError } = await client.rpc('cw_create_coffee_item', {
        p_name: cleanName,
        p_category: category,
        p_quantity: quantity,
      });

      if (!rpcError) return 'rpc';
      if (!isRpcMissingError(rpcError)) throw new Error(rpcError.message);

      const { data: created, error: createErr } = await client
        .from('coffee_items')
        .insert([
          {
            name: cleanName,
            category,
            total_purchased: quantity,
            total_redeemed: 0,
          },
        ])
        .select()
        .single();

      if (createErr || !created) throw new Error(createErr?.message || '建立品項失敗');

      const { error: logErr } = await client.from('coffee_logs').insert([
        {
          item_id: created.id,
          item_name: cleanName,
          type: 'create',
          quantity,
          note: `初始購入 ${quantity} 杯`,
        },
      ]);

      if (logErr) throw new Error(`已建立品項，但寫入歷程失敗：${logErr.message}`);
      return 'legacy';
    },

    async deleteLog(log, items) {
      const { error: rpcError } = await client.rpc('cw_delete_coffee_log', {
        p_log_id: log.id,
      });

      if (!rpcError) return 'rpc';
      if (!isRpcMissingError(rpcError)) throw new Error(rpcError.message);

      // Fallback：比對 item_id，若為早期無 item_id 的初始資料則依名稱比對
      const targetItem =
        (log.item_id ? items.find((i) => i.id === log.item_id) : undefined) ??
        items.find((i) => i.name === log.item_name);

      if (targetItem) {
        let updatedPurchased = targetItem.total_purchased;
        let updatedRedeemed = targetItem.total_redeemed;

        if (log.type === 'redeem') {
          updatedRedeemed = Math.max(0, targetItem.total_redeemed - log.quantity);
        } else {
          updatedPurchased = Math.max(0, targetItem.total_purchased - log.quantity);
        }

        const { error: itemErr } = await client
          .from('coffee_items')
          .update({
            total_purchased: updatedPurchased,
            total_redeemed: updatedRedeemed,
            updated_at: new Date().toISOString(),
          })
          .eq('id', targetItem.id);

        if (itemErr) throw new Error(`復原品項數量失敗：${itemErr.message}`);
      }

      const { error: deleteErr } = await client.from('coffee_logs').delete().eq('id', log.id);
      if (deleteErr) throw new Error(deleteErr.message);

      return 'legacy';
    },
  };
}
