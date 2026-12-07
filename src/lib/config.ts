import type { SupabaseConfig } from '../types/coffee';

const URL_KEY = 'cw_supabase_url';
const ANON_KEY = 'cw_supabase_anon_key';

export function sanitizeSupabaseUrl(url: string): string {
  if (!url) return '';
  return url.trim().replace(/\/rest\/v1\/?$/, '').replace(/\/+$/, '');
}

export function getStoredConfig(): SupabaseConfig {
  return {
    supabaseUrl: sanitizeSupabaseUrl(localStorage.getItem(URL_KEY) || ''),
    supabaseAnonKey: (localStorage.getItem(ANON_KEY) || '').trim(),
  };
}

export function saveStoredConfig(url: string, anonKey: string): SupabaseConfig {
  const cleaned: SupabaseConfig = {
    supabaseUrl: sanitizeSupabaseUrl(url),
    supabaseAnonKey: anonKey.trim(),
  };
  localStorage.setItem(URL_KEY, cleaned.supabaseUrl);
  localStorage.setItem(ANON_KEY, cleaned.supabaseAnonKey);
  return cleaned;
}

export function clearStoredConfig(): void {
  localStorage.removeItem(URL_KEY);
  localStorage.removeItem(ANON_KEY);
}

/**
 * 支援舊版與新版一鍵網址導入設定：
 * ?setup_url=https://xxx.supabase.co&setup_anon=eyJ...
 */
export function applySetupParamsFromUrl(): boolean {
  const params = new URLSearchParams(window.location.search);
  const setupUrl = params.get('setup_url');
  const setupAnon = params.get('setup_anon');

  if (setupUrl && setupAnon) {
    saveStoredConfig(setupUrl, setupAnon);
    window.history.replaceState({}, '', window.location.pathname);
    return true;
  }
  return false;
}
