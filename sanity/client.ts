import { createClient } from '@sanity/client'

import { SANITY_DATASET, SANITY_PROJECT_ID, SANITY_STUDIO_URL } from '@/constant/sanity'
import { isWeb } from '@/utils/preview'

export const client = createClient({
  projectId: SANITY_PROJECT_ID,
  dataset: SANITY_DATASET,
  useCdn: true,
  apiVersion: '2026-12-31',
  stega: { enabled: isWeb, studioUrl: SANITY_STUDIO_URL },
})
