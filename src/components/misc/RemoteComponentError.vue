<!-- 联邦远程组件加载失败时使用预编译错误态，兼容生产环境的 Vue runtime-only 构建。
     该组件可能在未安装 vue-i18n 的宿主中渲染，文案走独立运行时小词典。 -->
<script setup lang="ts">
import { standaloneText } from '@/utils/standaloneLocale'

defineProps<{ retry?: () => void }>()
const title = standaloneText({
  'zh-CN': '组件加载错误',
  'zh-TW': '元件載入錯誤',
  'en-US': 'Component failed to load',
  'vi-VN': 'Lỗi tải thành phần',
})
const message = standaloneText({
  'zh-CN': '无法加载组件，请稍后再试',
  'zh-TW': '無法載入元件，請稍後再試',
  'en-US': 'Unable to load the component. Try again later.',
  'vi-VN': 'Không tải được thành phần, hãy thử lại sau.',
})
const reloadLabel = standaloneText({
  'zh-CN': '重新加载',
  'zh-TW': '重新載入',
  'en-US': 'Reload',
  'vi-VN': 'Tải lại',
})
</script>

<template>
  <div class="pa-4">
    <VAlert type="error" :title="title">
      {{ message }}
      <VBtn v-if="retry" class="ms-3" variant="tonal" @click="retry">{{ reloadLabel }}</VBtn>
    </VAlert>
  </div>
</template>
