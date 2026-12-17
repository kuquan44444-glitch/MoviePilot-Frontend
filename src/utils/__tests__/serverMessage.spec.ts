import { describe, expect, it } from 'vitest'
import i18n, { setI18nLanguage } from '@/plugins/i18n'
import { translateServerMessage } from '@/utils/serverMessage'

const translate = (key: string, params?: Record<string, string>) => i18n.global.t(key, params ?? {})

describe('translateServerMessage', () => {
  it('越南语界面映射高频服务器中文消息', async () => {
    await setI18nLanguage('vi-VN')
    expect(translateServerMessage('认证失败', translate, 'vi-VN')).toBe('Xác thực thất bại')
    expect(translateServerMessage('订阅不存在', translate, 'vi-VN')).toBe('Đăng ký theo dõi không tồn tại')
    expect(translateServerMessage('删除成功', translate, 'vi-VN')).toBe('Đã xóa thành công')
    expect(translateServerMessage('下载完成', translate, 'vi-VN')).toBe('Tải xuống hoàn tất')
    expect(translateServerMessage('保存成功', translate, 'vi-VN')).toBe('Đã lưu thành công')
    expect(translateServerMessage('插件ID不存在', translate, 'vi-VN')).toBe('ID plugin không tồn tại')
  })

  it('带参数消息保留参数并递归映射内层原因', async () => {
    await setI18nLanguage('vi-VN')
    expect(translateServerMessage('站点 12 不存在', translate, 'vi-VN')).toBe('Trang nguồn 12 không tồn tại')
    expect(translateServerMessage('插件 demo 不存在或未加载', translate, 'vi-VN')).toBe(
      'Plugin demo không tồn tại hoặc chưa được tải',
    )
    expect(translateServerMessage('添加订阅失败：订阅已存在', translate, 'vi-VN')).toBe(
      'Thêm đăng ký theo dõi thất bại: Đăng ký theo dõi đã tồn tại',
    )
  })

  it('英文界面映射，中文界面与未命中消息原样返回', async () => {
    await setI18nLanguage('en-US')
    expect(translateServerMessage('密码错误', translate, 'en-US')).toBe('Incorrect password')
    expect(translateServerMessage('密码错误', translate, 'zh-CN')).toBe('密码错误')
    expect(translateServerMessage('某种未收录的后端原因', translate, 'en-US')).toBe('某种未收录的后端原因')
    expect(translateServerMessage('Already localized', translate, 'vi-VN')).toBe('Already localized')
    expect(translateServerMessage('', translate, 'vi-VN')).toBe('')
  })
})
