import { type CreateDataAttributeProps, createDataAttribute } from '@sanity/visual-editing'
import { Platform } from 'react-native'

import { SANITY_DATASET, SANITY_PROJECT_ID, SANITY_STUDIO_URL } from '@/constant/sanity'

export const isWeb = Platform.OS === 'web'

const config = { projectId: SANITY_PROJECT_ID, dataset: SANITY_DATASET, baseUrl: SANITY_STUDIO_URL }

export function createDataAttributeProp(attr: CreateDataAttributeProps): Record<string, unknown> | undefined {
  if (!isWeb) {
    return undefined
  }

  const attribute = createDataAttribute({ ...config, ...attr }).toString()
  if (!attribute) {
    return undefined
  }

  return { dataSet: { sanity: attribute } }
}
