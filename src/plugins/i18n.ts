import { createI18n } from 'vue-i18n'
import { SUPPORTED_LOCALES, SupportedLocale } from '@/types/i18n'
import { notifyLocaleChange } from '@/utils/localeSync'
import { applyPwaManifestLocale } from '@/utils/pwaManifest'

// 导入语言文件
import zhCN from '@/locales/zh-CN'
import zhTW from '@/locales/zh-TW'
import enUS from '@/locales/en-US'
import viVN from '@/locales/vi-VN'

// 创建 i18n 实例
const i18n = createI18n({
  legacy: false, // 使用组合式API
  locale: getBrowserLocale() || 'zh-CN', // 默认语言
  // 越南语缺失键先回退英文再回退简体中文，其余语言保持原有回退行为。
  fallbackLocale: { 'vi-VN': ['en-US', 'zh-CN'], default: ['zh-CN'] },
  messages: {
    'zh-CN': zhCN,
    'zh-TW': zhTW,
    'en-US': enUS,
    'vi-VN': viVN,
  },
  silentTranslationWarn: true,
  silentFallbackWarn: true,
})

// 首屏即把 manifest 与站点描述切到初始语言，避免安装提示仍是默认中文。
if (typeof document !== 'undefined') applyPwaManifestLocale(i18n.global.locale.value)

/**
 * 获取浏览器语言设置
 */
export function getBrowserLocale(): SupportedLocale | null {
  // 从本地存储获取
  const storedLocale = localStorage.getItem('MP_LOCALE')
  if (storedLocale && Object.keys(SUPPORTED_LOCALES).includes(storedLocale)) {
    return storedLocale as SupportedLocale
  }

  // 优先保留完整语言身份，再在同一语言族内选择受支持的地区版本。
  const preferred = navigator.languages?.length ? navigator.languages : [navigator.language || 'zh-CN']
  for (const language of preferred) {
    try {
      const locale = new Intl.Locale(language.replaceAll('_', '-'))
      const exact = Object.keys(SUPPORTED_LOCALES).find(key => key.toLowerCase() === locale.baseName.toLowerCase())
      if (exact) return exact as SupportedLocale
      if (locale.language === 'zh') {
        if (locale.script === 'Hant' || (!locale.script && ['TW', 'HK', 'MO'].includes(locale.region || '')))
          return 'zh-TW'
        return 'zh-CN'
      }
      if (locale.language === 'en') return 'en-US'
      if (locale.language === 'vi') return 'vi-VN'
    } catch {
      // 浏览器扩展可能提供无效语言标签，继续尝试后续首选语言。
    }
  }
  return 'zh-CN'
}

/**
 * 设置i18n语言环境
 */
export async function setI18nLanguage(locale: SupportedLocale) {
  // 更新 i18n 实例语言
  i18n.global.locale.value = locale

  // 保存到本地存储
  localStorage.setItem('MP_LOCALE', locale)

  // 更新 HTML 标签 lang 属性
  document.querySelector('html')?.setAttribute('lang', locale)

  // 同步 Vuetify 等独立显示库的 locale（日期选择器月份/星期等）。
  notifyLocaleChange(locale)

  // PWA manifest 与站点描述跟随界面语言。
  applyPwaManifestLocale(locale)
}

/**
 * 获取当前语言
 */
export function getCurrentLocale(): SupportedLocale {
  return i18n.global.locale.value as SupportedLocale
}

export default i18n
