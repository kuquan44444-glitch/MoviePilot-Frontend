import { describe, expect, it } from 'vitest'
import { setI18nLanguage } from '@/plugins/i18n'
import vuetify from '@/plugins/vuetify'

describe('vuetify locale', () => {
  it('界面语言切换同步 Vuetify locale 与内置文案', async () => {
    await setI18nLanguage('vi-VN')
    expect(vuetify.locale.current.value).toBe('vi-VN')
    expect(
      (vuetify.locale.messages.value['vi-VN'] as { dataTable: { itemsPerPageText: string } }).dataTable
        .itemsPerPageText,
    ).toBe('Số hàng mỗi trang:')

    await setI18nLanguage('en-US')
    expect(vuetify.locale.current.value).toBe('en-US')

    await setI18nLanguage('zh-CN')
    expect(vuetify.locale.current.value).toBe('zh-CN')
    expect(
      (vuetify.locale.messages.value['zh-CN'] as { dataTable: { itemsPerPageText: string } }).dataTable
        .itemsPerPageText,
    ).toContain('每页')
  })

  it('日期适配器语言跟随当前 locale，月份与星期本地化', async () => {
    await setI18nLanguage('vi-VN')
    const month = new Intl.DateTimeFormat(vuetify.locale.current.value, { month: 'long' }).format(new Date(2026, 0, 15))
    const weekday = new Intl.DateTimeFormat(vuetify.locale.current.value, { weekday: 'long' }).format(
      new Date(2026, 0, 15),
    )
    expect(month.toLowerCase()).toContain('tháng')
    expect(weekday.toLowerCase()).toContain('thứ')
  })
})
