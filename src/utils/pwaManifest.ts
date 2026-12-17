import { resolveStandaloneLocale, standaloneText } from '@/utils/standaloneLocale'

/**
 * PWA manifest 是静态文件，无法随界面语言自动切换；
 * public 下按语言各放一份 manifest-*.webmanifest，运行时把 link 指向当前语言版本，
 * 这样安装提示、快捷方式与描述跟随用户选择的界面语言。
 * 四份文件除 lang、description、shortcuts、screenshots 文案外必须保持一致。
 */

/** 当前语言对应的 manifest 文件名（相对站点根目录）。 */
export function pwaManifestFileName(locale?: string | null): string {
  return `manifest-${resolveStandaloneLocale(locale)}.webmanifest`
}

/** 当前语言的站点描述，与对应 manifest 的 description 保持一致。 */
export function pwaDescription(locale?: string | null): string {
  return standaloneText(
    {
      'zh-CN': 'MoviePilot - 智能影视媒体库管理工具',
      'zh-TW': 'MoviePilot - 智慧影視媒體庫管理工具',
      'en-US': 'MoviePilot - Smart media library manager',
      'vi-VN': 'MoviePilot - Công cụ quản lý thư viện media thông minh',
    },
    locale,
  )
}

/**
 * 把页面 manifest 链接与 meta description 切到当前语言。
 * 保留现有链接的目录前缀，兼容子路径部署；链接不存在时补建（开发模式插件未注入时）。
 */
export function applyPwaManifestLocale(locale?: string | null, doc: Document = document): void {
  const fileName = pwaManifestFileName(locale)
  let link = doc.querySelector<HTMLLinkElement>('link[rel="manifest"]')
  if (!link) {
    link = doc.createElement('link')
    link.rel = 'manifest'
    doc.head.appendChild(link)
  }
  const currentHref = link.getAttribute('href') || ''
  const directory = currentHref.includes('/') ? currentHref.slice(0, currentHref.lastIndexOf('/') + 1) : './'
  link.setAttribute('href', `${directory}${fileName}`)

  const description = doc.querySelector<HTMLMetaElement>('meta[name="description"]')
  if (description) description.setAttribute('content', pwaDescription(locale))
}
