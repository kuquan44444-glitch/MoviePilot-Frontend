import type { SupportedLocale } from '@/types/i18n'

type LocaleChangeListener = (locale: SupportedLocale) => void

const listeners = new Set<LocaleChangeListener>()

/**
 * 注册界面语言变更监听，供 Vuetify 等独立显示库同步 locale，
 * 避免与 i18n 插件形成循环导入。
 */
export function registerLocaleChangeListener(listener: LocaleChangeListener): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

/** 将新语言通知所有已注册的显示组件。 */
export function notifyLocaleChange(locale: SupportedLocale) {
  for (const listener of listeners) listener(locale)
}
