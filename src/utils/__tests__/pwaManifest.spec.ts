import { describe, expect, it } from 'vitest'
import { applyPwaManifestLocale, pwaDescription, pwaManifestFileName } from '@/utils/pwaManifest'

describe('pwaManifest', () => {
  it('按界面语言选择 manifest 文件与描述', () => {
    expect(pwaManifestFileName('vi-VN')).toBe('manifest-vi-VN.webmanifest')
    expect(pwaManifestFileName('en_GB')).toBe('manifest-en-US.webmanifest')
    expect(pwaManifestFileName('zh-Hant')).toBe('manifest-zh-TW.webmanifest')
    expect(pwaDescription('vi-VN')).toContain('thư viện media')
    expect(pwaDescription('en-US')).toContain('media library')
  })

  it('运行时切换 manifest 链接并保留子路径前缀', () => {
    document.head.innerHTML =
      '<link rel="manifest" href="/moviepilot/manifest.webmanifest"><meta name="description" content="old">'
    applyPwaManifestLocale('vi-VN')
    expect(document.querySelector('link[rel="manifest"]')?.getAttribute('href')).toBe(
      '/moviepilot/manifest-vi-VN.webmanifest',
    )
    expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toBe(pwaDescription('vi-VN'))

    applyPwaManifestLocale('en-US')
    expect(document.querySelector('link[rel="manifest"]')?.getAttribute('href')).toBe(
      '/moviepilot/manifest-en-US.webmanifest',
    )
  })
})
