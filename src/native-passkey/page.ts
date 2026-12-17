import { parsePasskeyRequest, passkeyCallback } from './protocol'
import { NativePasskeySession } from './session'
import { resolveStandaloneLocale, standaloneText } from '@/utils/standaloneLocale'

/** 专用页面清除挑战 URL 后才启动交互，不导入主 App、Router、Pinia 或认证 API。 */
function initialize(): void {
  const originalURL = location.href
  history.replaceState(null, '', location.pathname)
  const message = document.querySelector<HTMLElement>('#message')!
  // 静态 HTML 只提供简体兜底，标题与无障碍文案在此按当前语言替换。
  const pageTitle = standaloneText({
    'zh-CN': '通行密钥登录',
    'zh-TW': '通行金鑰登入',
    'en-US': 'Passkey sign-in',
    'vi-VN': 'Đăng nhập bằng passkey',
  })
  document.title = pageTitle
  document.documentElement.lang = resolveStandaloneLocale()
  const heading = document.querySelector<HTMLElement>('h1')
  if (heading) heading.textContent = pageTitle
  document.querySelector('svg')?.setAttribute(
    'aria-label',
    standaloneText({ 'zh-CN': '通行密钥', 'zh-TW': '通行金鑰', 'en-US': 'Passkey', 'vi-VN': 'Passkey' }),
  )
  message.textContent = standaloneText({
    'zh-CN': '正在请求通行密钥。',
    'zh-TW': '正在請求通行金鑰。',
    'en-US': 'Requesting a passkey.',
    'vi-VN': 'Đang yêu cầu passkey.',
  })
  try {
    if (window.top !== window) throw new Error('invalid')
    const request = parsePasskeyRequest(originalURL)
    if (!window.isSecureContext || !window.PublicKeyCredential || !navigator.credentials?.get) {
      message.textContent = standaloneText({
        'zh-CN': '当前系统或连接不支持通行密钥，请返回 App。',
        'zh-TW': '目前系統或連線不支援通行金鑰，請返回 App。',
        'en-US': 'Passkeys are not supported by this system or connection. Return to the app.',
        'vi-VN': 'Hệ thống hoặc kết nối hiện tại không hỗ trợ passkey, hãy quay lại ứng dụng.',
      })
      location.replace(passkeyCallback(request, 'unsupported'))
      return
    }
    const session = new NativePasskeySession(
      request,
      navigator.credentials,
      url => location.replace(url),
      status => {
        message.textContent =
          status === 'working'
            ? standaloneText({
                'zh-CN': '请在系统提示中选择通行密钥。',
                'zh-TW': '請在系統提示中選擇通行金鑰。',
                'en-US': 'Choose a passkey in the system prompt.',
                'vi-VN': 'Hãy chọn passkey trong hộp thoại hệ thống.',
              })
            : standaloneText({
                'zh-CN': '正在返回 MoviePilot…',
                'zh-TW': '正在返回 MoviePilot…',
                'en-US': 'Returning to MoviePilot…',
                'vi-VN': 'Đang quay lại MoviePilot…',
              })
      },
    )
    // 关闭入口由系统认证窗口提供，页面只负责在离开时撤销当前凭证请求。
    window.addEventListener('pagehide', () => session.dispose(), { once: true })
    // App 内的明确点击已开始这次会话；每次页面加载只发起一次系统验证。
    void session.authenticate()
  } catch {
    message.textContent = standaloneText({
      'zh-CN': '验证请求无效或已过期，请关闭此页面并从 App 重新发起。',
      'zh-TW': '驗證請求無效或已過期，請關閉此頁面並從 App 重新發起。',
      'en-US': 'The verification request is invalid or expired. Close this page and start again from the app.',
      'vi-VN': 'Yêu cầu xác thực không hợp lệ hoặc đã hết hạn, hãy đóng trang này và bắt đầu lại từ ứng dụng.',
    })
  }
}

initialize()
