import {defineConfig} from 'sanity'
import {presentationTool} from 'sanity/presentation'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {resolve} from './presentation/resolve'
import {schemaTypes} from './schemaTypes'

const previewHost = process.env.SANITY_STUDIO_REACT_NATIVE_APP_HOST || 'http://localhost:8081'

export default defineConfig({
  name: 'default',
  title: 'zlocal',

  projectId: '7f0wk83c',
  dataset: 'production',

  plugins: [
    structureTool(),
    visionTool(),
    presentationTool({
      resolve,
      allowOrigins: [previewHost],
      previewUrl: {
        initial: previewHost,
      },
    }),
  ],

  schema: {
    types: schemaTypes,
  },
})
