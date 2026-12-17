export interface LocaleInfo {
  name: string
  title: string
  flag?: string
}

export const SUPPORTED_LOCALES = {
  'zh-CN': {
    name: 'zh-CN',
    title: '简体中文',
    flag: '🇨🇳',
  },
  'zh-TW': {
    name: 'zh-TW',
    title: '繁體中文',
    flag: '🇨🇳',
  },
  'en-US': {
    name: 'en-US',
    title: 'English',
    flag: '🇺🇸',
  },
  'vi-VN': {
    name: 'vi-VN',
    title: 'Tiếng Việt',
    flag: '🇻🇳',
  },
} satisfies Record<string, LocaleInfo>

export type SupportedLocale = keyof typeof SUPPORTED_LOCALES
