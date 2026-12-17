import { describe, expect, it } from 'vitest'
import {
  pluginDisplayDesc,
  pluginDisplayHistory,
  pluginDisplayLabel,
  pluginDisplayName,
  pluginMatchesKeyword,
} from '@/utils/pluginDisplay'

describe('pluginDisplay', () => {
  it('prefers *_i18n fields and falls back to originals', () => {
    const plugin = {
      plugin_name: '演示插件',
      plugin_name_i18n: 'Plugin demo',
      plugin_desc: '演示说明',
      plugin_label: '工具',
      plugin_label_i18n: 'Công cụ',
      history: { '1.0': '修复问题' },
      history_i18n: { '1.0': 'Đã sửa lỗi' },
    }
    expect(pluginDisplayName(plugin)).toBe('Plugin demo')
    expect(pluginDisplayDesc(plugin)).toBe('演示说明')
    expect(pluginDisplayLabel(plugin)).toBe('Công cụ')
    expect(pluginDisplayHistory(plugin)).toEqual({ '1.0': 'Đã sửa lỗi' })
    expect(pluginDisplayName({ plugin_name: '演示插件' })).toBe('演示插件')
    expect(pluginDisplayName(null)).toBeUndefined()
    expect(pluginDisplayHistory({ history: { '1.0': '修复问题' }, history_i18n: {} })).toEqual({
      '1.0': '修复问题',
    })
  })

  it('matches keywords against both original and translated text', () => {
    const plugin = { plugin_name: '演示插件', plugin_name_i18n: 'Plugin demo', plugin_desc_i18n: 'Mô tả' }
    expect(pluginMatchesKeyword(plugin, '演示')).toBe(true)
    expect(pluginMatchesKeyword(plugin, 'demo')).toBe(true)
    expect(pluginMatchesKeyword(plugin, 'mô tả')).toBe(true)
    expect(pluginMatchesKeyword(plugin, 'khác')).toBe(false)
    expect(pluginMatchesKeyword(plugin, '  ')).toBe(true)
  })
})
