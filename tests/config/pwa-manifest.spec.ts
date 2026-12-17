import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { pwaDescription } from '@/utils/pwaManifest'

const LOCALES = ['zh-CN', 'zh-TW', 'en-US', 'vi-VN'] as const
const projectRoot = process.cwd()

function readManifest(locale: string) {
  return JSON.parse(readFileSync(resolve(projectRoot, `public/manifest-${locale}.webmanifest`), 'utf-8'))
}

describe('PWA manifest 多语言文件', () => {
  it('四份 manifest 结构一致且文案随语言变化', () => {
    const manifests = LOCALES.map(readManifest)
    for (const [index, locale] of LOCALES.entries()) {
      const manifest = manifests[index]
      expect(manifest.lang).toBe(locale)
      expect(manifest.description).toBe(pwaDescription(locale))
      expect(manifest.id).toBe('moviepilot-app')
      expect(manifest.start_url).toBe('./')
      expect(manifest.shortcuts.map((item: { url: string }) => item.url)).toEqual([
        './recommend',
        './discover',
        './apps',
      ])
      expect(manifest.icons).toEqual(manifests[0].icons)
    }
    const shortcutNames = manifests.map(manifest => manifest.shortcuts[0].name)
    expect(new Set(shortcutNames).size).toBe(LOCALES.length)
  })
})
