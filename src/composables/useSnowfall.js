import { watch, onUnmounted } from 'vue'
import { createSnowfall } from 'snowfall-overlay'

// 桌機：雪會積在 surfaces 上、可被游標撥散，並由小聖誕老人清掃 santaSurface；
// 行動裝置：只保留少量落雪
export function useSnowfall(targetRef, { surfaces, santaSurface } = {}) {
  let snow = null

  const create = target => {
    const isMobile = window.matchMedia(
      '(max-width: 768px), (pointer: coarse)'
    ).matches

    return createSnowfall({
      target,
      surfaces,
      color: '#b7cbe0',
      intensity: isMobile ? 0.2 : 0.55,
      accumulate: !isMobile,
      ground: false,
      interactive: !isMobile,
      santa: isMobile || !santaSurface ? undefined : { surface: santaSurface },
      zIndex: 150,
      settings: false,
    })
  }

  watch(
    targetRef,
    target => {
      snow?.destroy()
      snow = target ? create(target) : null
    },
    { flush: 'post' }
  )

  onUnmounted(() => snow?.destroy())
}
