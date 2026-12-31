import { isMaybePresentation } from '@sanity/presentation-comlink'
import { enableVisualEditing, type HistoryUpdate } from '@sanity/visual-editing'
import { type Href, usePathname, useRouter } from 'expo-router'
import { useEffect } from 'react'

import { useLiveMode } from '@/hooks/useQueryStore'
import { client } from '@/sanity/client'
import { isWeb } from '@/utils/preview'

function SanityLiveMode() {
  useLiveMode({ client })
  return null
}

const isPresentation = isWeb && typeof window !== 'undefined' && isMaybePresentation()

export default function SanityVisualEditing() {
  const pathname = usePathname()
  const router = useRouter()

  useEffect(() => {
    if (!isPresentation) {
      return undefined
    }

    const disable = enableVisualEditing({
      history: {
        subscribe: (navigate) => {
          navigate({ type: 'push', url: pathname })

          return () => {}
        },
        update: (update: HistoryUpdate) => {
          switch (update.type) {
            case 'push':
              return router.push(update.url as Href)
            case 'pop':
              return router.back()
            case 'replace':
              return router.replace(update.url as Href)
            default:
              throw new Error(`Unknown update type: ${(update as { type?: string }).type}`)
          }
        },
      },
      zIndex: 1000,
      refresh: (payload) => {
        if (payload.source === 'manual') {
          return new Promise((resolve) => setTimeout(resolve, 1_000))
        }
        return false
      },
    })

    return () => disable()
  }, [pathname, router])

  return isPresentation ? <SanityLiveMode /> : null
}
