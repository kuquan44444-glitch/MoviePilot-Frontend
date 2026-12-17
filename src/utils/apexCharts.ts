import { getThemeColorScheme } from '@/utils/themePalette'
import { registerLocaleChangeListener } from '@/utils/localeSync'
import { resolveStandaloneLocale } from '@/utils/standaloneLocale'
import enLocale from 'apexcharts/dist/locales/en.json'
import viLocale from 'apexcharts/dist/locales/vi.json'
import zhCnLocale from 'apexcharts/dist/locales/zh-cn.json'
import zhTwLocale from 'apexcharts/dist/locales/zh-tw.json'

/** 界面语言到 ApexCharts 语言包代码的映射，月份/星期与工具栏文案随之本地化。 */
const apexLocaleCodes: Record<string, string> = {
  'zh-CN': 'zh-cn',
  'zh-TW': 'zh-tw',
  'en-US': 'en',
  'vi-VN': 'vi',
}

declare global {
  interface Window {
    Apex: any
  }
}

/** 根据当前 Vuetify 主题同步 ApexCharts 的全局明暗外观。 */
export function configureApexChartsTheme() {
  if (typeof window === 'undefined' || !window.Apex) {
    return
  }

  try {
    const isDark = getThemeColorScheme() === 'dark'

    window.Apex.dataLabels = {
      formatter: function (_: number, { seriesIndex, w }: { seriesIndex: number; w: any }) {
        const data = w.config.series[seriesIndex]
        return data.toFixed(data % 1 === 0 ? 0 : 1)
      },
    }

    window.Apex.legend = {
      labels: {
        useSeriesColors: true,
      },
    }

    window.Apex.title = {
      style: {
        color: 'rgba(var(--v-theme-on-surface), var(--v-high-emphasis-opacity))',
      },
    }

    window.Apex.tooltip = {
      theme: isDark ? 'dark' : 'light',
    }

    window.Apex.chart = {
      locales: [enLocale, viLocale, zhCnLocale, zhTwLocale],
      defaultLocale: apexLocaleCodes[resolveStandaloneLocale()] ?? 'en',
    }
  } catch (error) {
    console.warn('ApexCharts 全局配置失败:', error)
  }
}

// 界面语言切换后重新应用图表语言包，已渲染图表在下次重绘时跟随。
registerLocaleChangeListener(() => configureApexChartsTheme())
