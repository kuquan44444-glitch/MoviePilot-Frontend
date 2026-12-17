/**
 * 插件展示文案的本地化取值。
 *
 * 后端保留原字段（plugin_name 等）供检索、合并与旧客户端使用，
 * 当前语言译文放在并行 *_i18n 字段；界面展示一律优先取 *_i18n，
 * 缺失或为空时回退原字段，兼容尚未提供 *_i18n 的旧后端。
 */
export interface PluginDisplayFields {
  plugin_name?: string | null
  plugin_name_i18n?: string | null
  plugin_desc?: string | null
  plugin_desc_i18n?: string | null
  plugin_label?: string | null
  plugin_label_i18n?: string | null
  history?: Record<string, string> | null
  history_i18n?: Record<string, string> | null
}

/** 取插件展示名称：优先当前语言译文，其次原文。 */
export function pluginDisplayName(plugin?: PluginDisplayFields | null): string | undefined {
  return plugin?.plugin_name_i18n || plugin?.plugin_name || undefined
}

/** 取插件展示描述：优先当前语言译文，其次原文。 */
export function pluginDisplayDesc(plugin?: PluginDisplayFields | null): string | undefined {
  return plugin?.plugin_desc_i18n || plugin?.plugin_desc || undefined
}

/** 取插件展示标签串：优先当前语言译文，其次原文。 */
export function pluginDisplayLabel(plugin?: PluginDisplayFields | null): string | undefined {
  return plugin?.plugin_label_i18n || plugin?.plugin_label || undefined
}

/** 取插件更新记录：优先当前语言译文表，其次原文表。 */
export function pluginDisplayHistory(plugin?: PluginDisplayFields | null): Record<string, string> | undefined {
  const history = plugin?.history_i18n
  if (history && Object.keys(history).length) return history
  return plugin?.history || undefined
}

/**
 * 插件关键词匹配：原文与译文任一命中即算命中，
 * 保证切换界面语言后仍能用中文原名或译名搜到插件。
 */
export function pluginMatchesKeyword(plugin: PluginDisplayFields | null | undefined, keyword: string): boolean {
  const needle = keyword.trim().toLowerCase()
  if (!needle) return true
  return [
    plugin?.plugin_name,
    plugin?.plugin_name_i18n,
    plugin?.plugin_desc,
    plugin?.plugin_desc_i18n,
    plugin?.plugin_label,
    plugin?.plugin_label_i18n,
  ].some(value => value?.toLowerCase().includes(needle))
}
