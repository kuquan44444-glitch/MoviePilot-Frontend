/**
 * 后端尚未按语言返回文案时，前端对常见服务器消息做显示层映射：
 * 精确匹配高频中文消息，带参数消息用模式匹配并保留参数；
 * 未命中的消息原样显示，避免隐藏后端给出的具体原因。
 * 后端完成本地化后，返回的非中文文案不会进入映射。
 */
export type ServerMessageTranslator = (key: string, params?: Record<string, string>) => string

/** 服务器中文消息原文到 i18n 键的精确映射（按后端出现频次选取）。 */
const exactServerMessages: Record<string, string> = {
  '认证失败': 'serverMessage.authFailed',
  '会话不存在或无权访问': 'serverMessage.sessionNotFound',
  '用户权限不足': 'serverMessage.permissionDenied',
  '订阅不存在': 'serverMessage.subscribeNotFound',
  '未找到已入库媒体': 'serverMessage.libraryMediaNotFound',
  '不支持的媒体类型': 'serverMessage.unsupportedMediaType',
  '用户不存在': 'serverMessage.userNotFound',
  '音乐功能已关闭': 'serverMessage.musicDisabled',
  '站点域名未配置': 'serverMessage.siteDomainNotConfigured',
  '整理任务状态已变化，请刷新后重试': 'serverMessage.transferStateChanged',
  '请求的字节范围无效': 'serverMessage.invalidByteRange',
  'STRM 上游连接失败': 'serverMessage.strmUpstreamFailed',
  '会话历史已变化，请重新读取': 'serverMessage.sessionHistoryChanged',
  '媒体文件不可读取': 'serverMessage.mediaFileUnreadable',
  '媒体文件路径无效': 'serverMessage.mediaFilePathInvalid',
  'STRM 播放地址无法解析': 'serverMessage.strmUrlUnresolvable',
  '工作流已取消': 'serverMessage.workflowCancelled',
  '用户未激活': 'serverMessage.userInactive',
  '会话实例已变化，请重新读取': 'serverMessage.sessionInstanceChanged',
  '未找到已入库电视剧': 'serverMessage.libraryTvNotFound',
  '当前登录身份缺少用户名': 'serverMessage.missingUsername',
  '该平台的原生通行密钥尚未配置': 'serverMessage.nativePasskeyNotConfigured',
  '订阅不存在或无权查看': 'serverMessage.subscribeNotFoundOrNoAccess',
  '必须保留至少一个启用的超级管理员': 'serverMessage.keepOneSuperAdmin',
  'STRM 文件格式不受支持': 'serverMessage.strmFormatUnsupported',
  '未找到外挂字幕': 'serverMessage.externalSubtitleNotFound',
  '未找到该电影！': 'serverMessage.movieNotFound',
  '未找到该电视剧！': 'serverMessage.tvNotFound',
  'GitHub 设备码已过期，请重新开始授权。': 'serverMessage.githubDeviceCodeExpired',
  '等待用户在 GitHub 页面完成授权。': 'serverMessage.githubWaitingAuthorization',
  'GitHub 要求降低轮询频率，稍后继续。': 'serverMessage.githubPollingSlowDown',
  '认证服务尚未初始化': 'serverMessage.authServiceNotInitialized',
  '不支持的 Agent 历史协议版本': 'serverMessage.unsupportedAgentHistoryVersion',
  '用户不存在或已禁用': 'serverMessage.userNotFoundOrDisabled',
  '该选择已失效，请重新发起选择': 'serverMessage.selectionExpired',
  '后台服务不存在': 'serverMessage.backgroundServiceNotFound',
  '音乐实体类型无效，仅支持 recording 或 album': 'serverMessage.invalidMusicEntityType',
  '无法识别媒体信息': 'serverMessage.mediaNotRecognized',
  '任务添加失败': 'serverMessage.taskAddFailed',
  '系统已经完成初始化': 'serverMessage.systemAlreadyInitialized',
  '整理记录不存在': 'serverMessage.transferRecordNotFound',
  'MoviePilot智能助手未启用': 'serverMessage.assistantNotEnabled',
  '用户名已被使用': 'serverMessage.usernameTaken',
  '媒体ID格式无效': 'serverMessage.invalidMediaId',
  '未找到已入库音乐': 'serverMessage.libraryMusicNotFound',
  '该存储暂不支持在线流式播放': 'serverMessage.storageStreamingUnsupported',
  '未找到音乐歌词': 'serverMessage.lyricsNotFound',
  '密码错误': 'serverMessage.wrongPassword',
  '注册请求已失效，请重新发起注册': 'serverMessage.registrationExpired',
  '通行密钥注册验证失败，请重新发起注册后重试': 'serverMessage.passkeyRegistrationVerifyFailed',
  '通行密钥注册失败，请稍后重试': 'serverMessage.passkeyRegistrationFailed',
  '认证请求已失效': 'serverMessage.authRequestExpired',
  '请完成数据库升级后重新登录': 'serverMessage.databaseUpgradeRequired',
  '通知配置保存失败，请核对名称、类型和稳定 ID': 'serverMessage.notificationConfigSaveFailed',
  '未搜索到任何资源': 'serverMessage.noResourceFound',
  '未搜索到任何字幕': 'serverMessage.noSubtitleFound',
  '配置项不存在': 'serverMessage.configItemNotFound',
  '请输入认证站点和认证参数': 'serverMessage.authSiteParamsRequired',
  '订阅活动暂时不可用': 'serverMessage.subscribeActivityUnavailable',
  '没有找到这次搜索，请刷新后重试': 'serverMessage.searchNotFoundRefresh',
  '数据库备份文件名无效': 'serverMessage.backupFilenameInvalid',
  '数据库备份不存在': 'serverMessage.backupNotFound',
  '命令不能为空！': 'serverMessage.commandEmpty',
  '未识别到媒体信息': 'serverMessage.mediaInfoNotRecognized',
  '未识别到新名称': 'serverMessage.newNameNotRecognized',
  '缺少参数': 'serverMessage.missingParameters',
  '音乐识别需要重试或确认': 'serverMessage.musicRecognitionNeedsConfirm',
  '整理操作多次失败，请稍后重试': 'serverMessage.transferRepeatedFailure',
  '订阅已存在': 'serverMessage.subscribeAlreadyExists',
  '整理任务已被其他操作放弃': 'serverMessage.transferTaskAbandoned',
  '响应不是有效 JSON': 'serverMessage.invalidJsonResponse',
  '未配置 API Key': 'serverMessage.apiKeyNotConfigured',
  '服务当前繁忙，请稍后重试': 'serverMessage.serviceBusy',
  '站点不存在': 'serverMessage.siteNotFound',
  '授权成功': 'serverMessage.authorizationSucceeded',
  '删除成功': 'serverMessage.deletedSuccessfully',
  '通知配置保存成功': 'serverMessage.notificationConfigSaved',
  '种子删除成功': 'serverMessage.torrentDeleted',
  '添加下载成功': 'serverMessage.downloadAdded',
  '通行密钥注册成功': 'serverMessage.passkeyRegistrationSucceeded',
  'GitHub Token 已设置。': 'serverMessage.githubTokenSet',
  'GitHub 授权已被拒绝。': 'serverMessage.githubAuthorizationDenied',
  'GitHub 授权失败，请重新开始。': 'serverMessage.githubAuthorizationFailed',
  'Github Token已失效，请检查配置': 'serverMessage.githubTokenInvalid',
  '触发限流，请配置Github Token': 'serverMessage.rateLimitedConfigureToken',
  '本地CookieCloud服务器未启用': 'serverMessage.cookieCloudNotEnabled',
  'CookieCloud认证失败': 'serverMessage.cookieCloudAuthFailed',
  '添加订阅失败：未识别到媒体信息': 'serverMessage.addSubscribeMediaUnrecognized',
  '下载完成': 'serverMessage.downloadCompleted',
  '整理完成': 'serverMessage.organizeCompleted',
  '保存成功': 'serverMessage.savedSuccessfully',
  '操作成功': 'serverMessage.operationSucceeded',
  '更新成功': 'serverMessage.updatedSuccessfully',
  '安装成功': 'serverMessage.installedSuccessfully',
  '登录失败': 'serverMessage.loginFailed',
  '未登录': 'serverMessage.notLoggedIn',
  '权限不足': 'serverMessage.insufficientPermission',
  '请求失败': 'serverMessage.requestFailed',
  '下载失败': 'serverMessage.downloadFailed',
  '整理失败': 'serverMessage.organizeFailed',
  '插件ID不存在': 'serverMessage.pluginIdMissing',
}

/** 带动态参数的服务器消息模式，捕获组作为 {value} 注入译文。 */
const patternedServerMessages: { pattern: RegExp; key: string; translateValue?: boolean }[] = [
  { pattern: /^站点 (.+) 不存在$/, key: 'serverMessage.siteIdNotFound' },
  { pattern: /^插件 (.+) 不存在或未加载$/, key: 'serverMessage.pluginNotFoundOrNotLoaded' },
  { pattern: /^添加订阅失败：(.+)$/s, key: 'serverMessage.addSubscribeFailed', translateValue: true },
  { pattern: /^写入插件内容失败：(.+)$/s, key: 'serverMessage.writePluginContentFailed', translateValue: true },
  { pattern: /^页面解析失败：(.+)$/s, key: 'serverMessage.pageParseFailed', translateValue: true },
  { pattern: /^无法连接 (.+)$/, key: 'serverMessage.cannotConnect' },
  { pattern: /^(.+)无法连接$/, key: 'serverMessage.targetCannotConnect' },
  { pattern: /^动作执行超时（(.+)秒）$/, key: 'serverMessage.actionTimeout' },
  { pattern: /^工具 '(.+)' 未找到$/, key: 'serverMessage.toolNotFound' },
  { pattern: /^限流期间，跳过调用，将在 (.+) 秒后允许继续调用$/, key: 'serverMessage.rateLimitedRetryAfter' },
  { pattern: /^上游服务异常响应（HTTP (.+)）$/, key: 'serverMessage.upstreamErrorResponse' },
  { pattern: /^错误码：(.+)$/, key: 'serverMessage.errorCode' },
]

const cjkPattern = /[\u4e00-\u9fff]/

/**
 * 将服务器消息映射为当前界面语言文案。
 * 中文界面与无中文字符的消息原样返回；未命中的中文消息也原样返回，
 * 以便后端本地化补齐前仍能看到具体原因。
 */
export function translateServerMessage(message: string, translate: ServerMessageTranslator, locale: string): string {
  if (!message || locale.startsWith('zh') || !cjkPattern.test(message)) return message

  const trimmed = message.trim()
  const exactKey = exactServerMessages[trimmed]
  if (exactKey) return translate(exactKey)

  for (const { pattern, key, translateValue } of patternedServerMessages) {
    const match = trimmed.match(pattern)
    if (match) {
      const value = translateValue ? translateServerMessage(match[1], translate, locale) : match[1]
      return translate(key, { value })
    }
  }

  return message
}
