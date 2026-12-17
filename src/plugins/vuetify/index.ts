import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import { en, vi, zhHans, zhHant } from 'vuetify/locale'
import { registerLocaleChangeListener } from '@/utils/localeSync'
import { resolveStandaloneLocale } from '@/utils/standaloneLocale'
import { VBtn } from 'vuetify/components/VBtn'
import * as labsComponents from 'vuetify/labs/components'
import AppDialog from './AppDialog'
import AppMenu from './AppMenu'
import { createResponsiveInputAdapter } from './AppInput'
import defaults from './defaults'
import { icons } from './icons'
import type { ResponsiveInputComponentName } from './responsiveInputNames'
import theme from './theme'

const responsiveInputComponents = {
  VAutocomplete: createResponsiveInputAdapter(components.VAutocomplete, { name: 'Autocomplete', kind: 'field' }),
  VCheckbox: createResponsiveInputAdapter(components.VCheckbox, { name: 'Checkbox', kind: 'choice' }),
  VCombobox: createResponsiveInputAdapter(components.VCombobox, { name: 'Combobox', kind: 'field' }),
  VDateInput: createResponsiveInputAdapter(labsComponents.VDateInput, { name: 'DateInput', kind: 'field' }),
  VFileInput: createResponsiveInputAdapter(components.VFileInput, { name: 'FileInput', kind: 'field' }),
  VNumberInput: createResponsiveInputAdapter(labsComponents.VNumberInput, { name: 'NumberInput', kind: 'field' }),
  VRadioGroup: createResponsiveInputAdapter(components.VRadioGroup, { name: 'RadioGroup', kind: 'group' }),
  VRangeSlider: createResponsiveInputAdapter(components.VRangeSlider, { name: 'RangeSlider', kind: 'range' }),
  VSelect: createResponsiveInputAdapter(components.VSelect, { name: 'Select', kind: 'field' }),
  VSlider: createResponsiveInputAdapter(components.VSlider, { name: 'Slider', kind: 'range' }),
  VSwitch: createResponsiveInputAdapter(components.VSwitch, { name: 'Switch', kind: 'choice' }),
  VTextarea: createResponsiveInputAdapter(components.VTextarea, { name: 'Textarea', kind: 'multiline' }),
  VTextField: createResponsiveInputAdapter(components.VTextField, { name: 'TextField', kind: 'field' }),
} satisfies Record<ResponsiveInputComponentName, ReturnType<typeof createResponsiveInputAdapter>>

const vuetify = createVuetify({
  aliases: {
    IconBtn: VBtn,
  },
  defaults,
  icons,
  theme,
  // Vuetify 内置文案（日期选择器月份/星期、数据表分页等）跟随界面语言；
  // 日期适配器以当前 locale 代码作为 Intl 语言，月份与星期随之本地化。
  locale: {
    locale: resolveStandaloneLocale(),
    fallback: 'en-US',
    messages: {
      'zh-CN': zhHans,
      'zh-TW': zhHant,
      'en-US': en,
      'vi-VN': vi,
    },
  },
  components: {
    ...components,
    ...labsComponents,
    VDialog: AppDialog,
    VMenu: AppMenu,
    ...responsiveInputComponents,
  },
})

// 界面语言切换时同步 Vuetify locale，日期选择器与数据表文案即时跟随。
registerLocaleChangeListener(locale => {
  vuetify.locale.current.value = locale
})

export default vuetify
