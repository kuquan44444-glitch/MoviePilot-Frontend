import { describe, expect, it } from 'vitest'
import { resolveStandaloneLocale, standaloneText } from '@/utils/standaloneLocale'

describe('standaloneLocale', () => {
  it('归一四种界面语言并回退简体中文', () => {
    expect(resolveStandaloneLocale('vi')).toBe('vi-VN')
    expect(resolveStandaloneLocale('en_GB')).toBe('en-US')
    expect(resolveStandaloneLocale('zh-Hant-TW')).toBe('zh-TW')
    expect(resolveStandaloneLocale('zh-CN')).toBe('zh-CN')
  })

  it('按显式语言选择独立运行时文案', () => {
    const texts = { 'zh-CN': '关闭', 'zh-TW': '關閉', 'en-US': 'Close', 'vi-VN': 'Đóng' }
    expect(standaloneText(texts, 'vi-VN')).toBe('Đóng')
    expect(standaloneText(texts, 'en-US')).toBe('Close')
  })
})
