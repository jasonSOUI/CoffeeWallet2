-- ========================================================
-- CoffeeWallet2 v3.0 — Supabase RPC 原子性交易函式腳本
-- 請將此腳本複製到 Supabase Dashboard -> SQL Editor 執行
-- 目的：將「更新杯數」與「寫入／刪除歷程」包在同一個資料庫 Transaction 內，
--       防止併發覆寫或中途斷線導致庫存與紀錄不一致。
-- ========================================================

SET default_transaction_read_only = off;

-- 1. 原子性取杯扣減 (cw_redeem_coffee)
CREATE OR REPLACE FUNCTION public.cw_redeem_coffee(
    p_item_id UUID,
    p_quantity INTEGER,
    p_note TEXT DEFAULT '取杯扣除'
)
RETURNS public.coffee_items
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_item public.coffee_items;
    v_remaining INTEGER;
BEGIN
    IF p_quantity IS NULL OR p_quantity <= 0 THEN
        RAISE EXCEPTION '取杯數量必須大於 0';
    END IF;

    -- 鎖定該筆品項列，避免併發扣杯超扣
    SELECT * INTO v_item
    FROM public.coffee_items
    WHERE id = p_item_id
    FOR UPDATE;

    IF NOT FOUND THEN
        RAISE EXCEPTION '找不到指定的咖啡品項';
    END IF;

    v_remaining := v_item.total_purchased - v_item.total_redeemed;
    IF p_quantity > v_remaining THEN
        RAISE EXCEPTION '取杯數量 (%) 超過目前剩餘杯數 (%)', p_quantity, v_remaining;
    END IF;

    UPDATE public.coffee_items
    SET total_redeemed = total_redeemed + p_quantity,
        updated_at = NOW()
    WHERE id = p_item_id
    RETURNING * INTO v_item;

    INSERT INTO public.coffee_logs (item_id, item_name, type, quantity, note)
    VALUES (
        p_item_id,
        v_item.name,
        'redeem',
        p_quantity,
        COALESCE(NULLIF(TRIM(p_note), ''), '取杯扣除')
    );

    RETURN v_item;
END;
$$;

-- 2. 原子性加購累加 (cw_topup_coffee)
CREATE OR REPLACE FUNCTION public.cw_topup_coffee(
    p_item_id UUID,
    p_quantity INTEGER,
    p_note TEXT DEFAULT '加購累加'
)
RETURNS public.coffee_items
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_item public.coffee_items;
BEGIN
    IF p_quantity IS NULL OR p_quantity <= 0 THEN
        RAISE EXCEPTION '加購數量必須大於 0';
    END IF;

    SELECT * INTO v_item
    FROM public.coffee_items
    WHERE id = p_item_id
    FOR UPDATE;

    IF NOT FOUND THEN
        RAISE EXCEPTION '找不到指定的咖啡品項';
    END IF;

    UPDATE public.coffee_items
    SET total_purchased = total_purchased + p_quantity,
        updated_at = NOW()
    WHERE id = p_item_id
    RETURNING * INTO v_item;

    INSERT INTO public.coffee_logs (item_id, item_name, type, quantity, note)
    VALUES (
        p_item_id,
        v_item.name,
        'topup',
        p_quantity,
        COALESCE(NULLIF(TRIM(p_note), ''), '加購累加')
    );

    RETURN v_item;
END;
$$;

-- 3. 原子性新增品項 (cw_create_coffee_item)
CREATE OR REPLACE FUNCTION public.cw_create_coffee_item(
    p_name TEXT,
    p_category TEXT,
    p_quantity INTEGER
)
RETURNS public.coffee_items
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_item public.coffee_items;
    v_clean_name TEXT;
BEGIN
    v_clean_name := TRIM(COALESCE(p_name, ''));
    IF v_clean_name = '' THEN
        RAISE EXCEPTION '品項名稱不可為空';
    END IF;

    IF p_quantity IS NULL OR p_quantity <= 0 THEN
        RAISE EXCEPTION '初始購入數量必須大於 0';
    END IF;

    INSERT INTO public.coffee_items (name, category, total_purchased, total_redeemed)
    VALUES (v_clean_name, COALESCE(NULLIF(TRIM(p_category), ''), '美式系列'), p_quantity, 0)
    RETURNING * INTO v_item;

    INSERT INTO public.coffee_logs (item_id, item_name, type, quantity, note)
    VALUES (
        v_item.id,
        v_item.name,
        'create',
        p_quantity,
        '初始購入 ' || p_quantity || ' 杯'
    );

    RETURN v_item;
END;
$$;

-- 4. 原子性刪除紀錄並復原庫存 (cw_delete_coffee_log)
CREATE OR REPLACE FUNCTION public.cw_delete_coffee_log(
    p_log_id UUID
)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_log public.coffee_logs;
    v_target_item_id UUID;
BEGIN
    SELECT * INTO v_log
    FROM public.coffee_logs
    WHERE id = p_log_id
    FOR UPDATE;

    IF NOT FOUND THEN
        RAISE EXCEPTION '找不到指定的歷程紀錄';
    END IF;

    v_target_item_id := v_log.item_id;

    -- 若為早期初始資料 (item_id 為 NULL)，嘗試依品項名稱比對
    IF v_target_item_id IS NULL THEN
        SELECT id INTO v_target_item_id
        FROM public.coffee_items
        WHERE name = v_log.item_name
        ORDER BY created_at ASC
        LIMIT 1;
    END IF;

    IF v_target_item_id IS NOT NULL THEN
        IF v_log.type = 'redeem' THEN
            UPDATE public.coffee_items
            SET total_redeemed = GREATEST(0, total_redeemed - v_log.quantity),
                updated_at = NOW()
            WHERE id = v_target_item_id;
        ELSIF v_log.type IN ('topup', 'create') THEN
            UPDATE public.coffee_items
            SET total_purchased = GREATEST(0, total_purchased - v_log.quantity),
                updated_at = NOW()
            WHERE id = v_target_item_id;
        END IF;
    END IF;

    DELETE FROM public.coffee_logs WHERE id = p_log_id;

    RETURN TRUE;
END;
$$;

-- 5. 開放 anon / authenticated 角色呼叫這些 RPC 函式
GRANT EXECUTE ON FUNCTION public.cw_redeem_coffee(UUID, INTEGER, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.cw_topup_coffee(UUID, INTEGER, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.cw_create_coffee_item(TEXT, TEXT, INTEGER) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.cw_delete_coffee_log(UUID) TO anon, authenticated;
