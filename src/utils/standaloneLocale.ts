/**
 * 独立运行时（插件壳、原生桥、通行密钥页）不加载主站语言包，避免把整份字典打进极简入口；
 * 这里只按当前语言从调用方提供的小词典里选文案。
 */
export type StandaloneTexts = {
  'zh-CN': string
  'zh-TW': string
  'en-US': string
  'vi-VN': string
}

/** 将任意语言标签归一到受支持的四种界面语言，无法识别时回退简体中文。 */
export function resolveStandaloneLocale(locale?: string | null): keyof StandaloneTexts {
  const candidates = [
    locale,
    typeof document !== 'undefined' ? document.documentElement?.lang : undefined,
    typeof localStorage !== 'undefined' ? localStorage.getItem('MP_LOCALE') : undefined,
    typeof navigator !== 'undefined' ? navigator.language : undefined,
  ]
  for (const candidate of candidates) {
    if (!candidate) continue
    const normalized = candidate.toLowerCase().replaceAll('_', '-')
    if (normalized.startsWith('vi')) return 'vi-VN'
    if (normalized.startsWith('en')) return 'en-US'
    if (normalized.startsWith('zh')) {
      return normalized.includes('tw') || normalized.includes('hk') || normalized.includes('hant') ? 'zh-TW' : 'zh-CN'
    }
  }
  return 'zh-CN'
}

/** 按显式语言或当前文档语言选择独立运行时文案。 */
export function standaloneText(texts: StandaloneTexts, locale?: string | null): string {
  return texts[resolveStandaloneLocale(locale)]
}
