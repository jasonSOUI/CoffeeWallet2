import type { ThemeMode } from '../hooks/useTheme';

export interface PassVisualStyle {
  cardBg: string;
  textColor: string;
  mutedTextColor: string;
  accentColor: string;
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
  progressTrackBg: string;
  progressFillBg: string;
  dividerColor: string;
  actionBtnBg: string;
  actionBtnText: string;
  topBorderColor: string;
}

/** 方案 A（深色）：曜石琥珀金 */
const DARK_DEFAULT_STYLE: PassVisualStyle = {
  cardBg: 'linear-gradient(135deg, #2d2b2e 0%, #212023 55%, #151417 100%)',
  textColor: '#ffffff',
  mutedTextColor: 'rgba(255, 255, 255, 0.65)',
  accentColor: '#ffb95f',
  badgeBg: 'rgba(255, 185, 95, 0.18)',
  badgeText: '#ffd296',
  badgeBorder: 'rgba(255, 185, 95, 0.32)',
  progressTrackBg: 'rgba(0, 0, 0, 0.35)',
  progressFillBg: 'linear-gradient(90deg, #ca8100 0%, #ffb95f 100%)',
  dividerColor: 'rgba(255, 255, 255, 0.12)',
  actionBtnBg: 'rgba(255, 255, 255, 0.14)',
  actionBtnText: '#ffffff',
  topBorderColor: 'rgba(255, 255, 255, 0.22)',
};

const DARK_CATEGORY_STYLE_MAP: Record<string, PassVisualStyle> = {
  特選系列: {
    ...DARK_DEFAULT_STYLE,
    cardBg: 'linear-gradient(135deg, #352b20 0%, #231d17 55%, #14110f 100%)',
    accentColor: '#ffb95f',
  },
  濃萃系列: {
    ...DARK_DEFAULT_STYLE,
    cardBg: 'linear-gradient(135deg, #542a12 0%, #361b0c 55%, #1d1009 100%)',
    accentColor: '#fdba74',
    badgeBg: 'rgba(251, 146, 60, 0.2)',
    badgeText: '#fed7aa',
    badgeBorder: 'rgba(251, 146, 60, 0.32)',
    progressFillBg: 'linear-gradient(90deg, #ea580c 0%, #fdba74 100%)',
  },
  美式系列: {
    ...DARK_DEFAULT_STYLE,
    cardBg: 'linear-gradient(135deg, #2e3138 0%, #202228 55%, #141519 100%)',
    accentColor: '#f1f5f9',
    badgeBg: 'rgba(226, 232, 240, 0.14)',
    badgeText: '#e2e8f0',
    badgeBorder: 'rgba(226, 232, 240, 0.24)',
    progressFillBg: 'linear-gradient(90deg, #94a3b8 0%, #f1f5f9 100%)',
  },
  拿鐵系列: {
    ...DARK_DEFAULT_STYLE,
    cardBg: 'linear-gradient(135deg, #5a4534 0%, #3f3024 55%, #261d16 100%)',
    accentColor: '#fef3c7',
    badgeBg: 'rgba(254, 243, 199, 0.16)',
    badgeText: '#fef3c7',
    badgeBorder: 'rgba(254, 243, 199, 0.28)',
    progressFillBg: 'linear-gradient(90deg, #d97706 0%, #fef3c7 100%)',
  },
  特調系列: {
    ...DARK_DEFAULT_STYLE,
    cardBg: 'linear-gradient(135deg, #422b3e 0%, #2c1c2a 55%, #1a1119 100%)',
    accentColor: '#fecdd3',
    badgeBg: 'rgba(254, 205, 211, 0.18)',
    badgeText: '#fecdd3',
    badgeBorder: 'rgba(254, 205, 211, 0.3)',
    progressFillBg: 'linear-gradient(90deg, #fb7185 0%, #fde68a 100%)',
  },
};

/** 方案 F（淺色）：京都焙茶青瓷 — 明亮柔和莫蘭迪實體卡片 */
const LIGHT_DEFAULT_STYLE: PassVisualStyle = {
  cardBg: 'linear-gradient(135deg, #dbe8df 0%, #c8dccf 100%)',
  textColor: '#173226',
  mutedTextColor: 'rgba(23, 50, 38, 0.68)',
  accentColor: '#1f5c43',
  badgeBg: 'rgba(31, 92, 67, 0.12)',
  badgeText: '#1b4d38',
  badgeBorder: 'rgba(31, 92, 67, 0.22)',
  progressTrackBg: 'rgba(23, 50, 38, 0.12)',
  progressFillBg: 'linear-gradient(90deg, #2d6a4f 0%, #52b788 100%)',
  dividerColor: 'rgba(23, 50, 38, 0.12)',
  actionBtnBg: 'rgba(255, 255, 255, 0.72)',
  actionBtnText: '#173226',
  topBorderColor: 'rgba(255, 255, 255, 0.8)',
};

const LIGHT_CATEGORY_STYLE_MAP: Record<string, PassVisualStyle> = {
  特選系列: {
    cardBg: 'linear-gradient(135deg, #2f6b51 0%, #245540 58%, #1c4433 100%)',
    textColor: '#ffffff',
    mutedTextColor: 'rgba(255, 255, 255, 0.76)',
    accentColor: '#b7f4d8',
    badgeBg: 'rgba(255, 255, 255, 0.16)',
    badgeText: '#ecfdf5',
    badgeBorder: 'rgba(255, 255, 255, 0.28)',
    progressTrackBg: 'rgba(0, 0, 0, 0.22)',
    progressFillBg: 'linear-gradient(90deg, #74c69d 0%, #d8f3dc 100%)',
    dividerColor: 'rgba(255, 255, 255, 0.18)',
    actionBtnBg: 'rgba(255, 255, 255, 0.18)',
    actionBtnText: '#ffffff',
    topBorderColor: 'rgba(255, 255, 255, 0.38)',
  },
  濃萃系列: {
    cardBg: 'linear-gradient(135deg, #eadbcc 0%, #dcc5b0 100%)',
    textColor: '#3a2518',
    mutedTextColor: 'rgba(58, 37, 24, 0.68)',
    accentColor: '#8a4c22',
    badgeBg: 'rgba(138, 76, 34, 0.12)',
    badgeText: '#753f1b',
    badgeBorder: 'rgba(138, 76, 34, 0.22)',
    progressTrackBg: 'rgba(58, 37, 24, 0.12)',
    progressFillBg: 'linear-gradient(90deg, #8a4c22 0%, #c47a44 100%)',
    dividerColor: 'rgba(58, 37, 24, 0.12)',
    actionBtnBg: 'rgba(255, 255, 255, 0.72)',
    actionBtnText: '#3a2518',
    topBorderColor: 'rgba(255, 255, 255, 0.85)',
  },
  美式系列: {
    cardBg: 'linear-gradient(135deg, #dce8f0 0%, #c6d9e6 100%)',
    textColor: '#1d3547',
    mutedTextColor: 'rgba(29, 53, 71, 0.68)',
    accentColor: '#285a7d',
    badgeBg: 'rgba(40, 90, 125, 0.12)',
    badgeText: '#224c6b',
    badgeBorder: 'rgba(40, 90, 125, 0.22)',
    progressTrackBg: 'rgba(29, 53, 71, 0.12)',
    progressFillBg: 'linear-gradient(90deg, #285a7d 0%, #5c93b8 100%)',
    dividerColor: 'rgba(29, 53, 71, 0.12)',
    actionBtnBg: 'rgba(255, 255, 255, 0.74)',
    actionBtnText: '#1d3547',
    topBorderColor: 'rgba(255, 255, 255, 0.85)',
  },
  拿鐵系列: {
    cardBg: 'linear-gradient(135deg, #f4eee3 0%, #e7dcc8 100%)',
    textColor: '#3b2e22',
    mutedTextColor: 'rgba(59, 46, 34, 0.66)',
    accentColor: '#8d5b2d',
    badgeBg: 'rgba(141, 91, 45, 0.12)',
    badgeText: '#754921',
    badgeBorder: 'rgba(141, 91, 45, 0.22)',
    progressTrackBg: 'rgba(59, 46, 34, 0.12)',
    progressFillBg: 'linear-gradient(90deg, #8d5b2d 0%, #c68e53 100%)',
    dividerColor: 'rgba(59, 46, 34, 0.12)',
    actionBtnBg: 'rgba(255, 255, 255, 0.78)',
    actionBtnText: '#3b2e22',
    topBorderColor: 'rgba(255, 255, 255, 0.9)',
  },
  特調系列: {
    cardBg: 'linear-gradient(135deg, #f0ded9 0%, #e3c8c1 100%)',
    textColor: '#452622',
    mutedTextColor: 'rgba(69, 38, 34, 0.66)',
    accentColor: '#99473d',
    badgeBg: 'rgba(153, 71, 61, 0.12)',
    badgeText: '#823930',
    badgeBorder: 'rgba(153, 71, 61, 0.22)',
    progressTrackBg: 'rgba(69, 38, 34, 0.12)',
    progressFillBg: 'linear-gradient(90deg, #99473d 0%, #cf7a6f 100%)',
    dividerColor: 'rgba(69, 38, 34, 0.12)',
    actionBtnBg: 'rgba(255, 255, 255, 0.72)',
    actionBtnText: '#452622',
    topBorderColor: 'rgba(255, 255, 255, 0.85)',
  },
};

export const COFFEE_CATEGORIES = [
  '特選系列',
  '濃萃系列',
  '美式系列',
  '拿鐵系列',
  '特調系列',
] as const;

export function getPassVisualStyle(
  category?: string,
  theme: ThemeMode = 'light'
): PassVisualStyle {
  const map = theme === 'light' ? LIGHT_CATEGORY_STYLE_MAP : DARK_CATEGORY_STYLE_MAP;
  const fallback = theme === 'light' ? LIGHT_DEFAULT_STYLE : DARK_DEFAULT_STYLE;
  if (!category) return fallback;
  return map[category] ?? fallback;
}
