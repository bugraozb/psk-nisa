import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { sanityEnv } from './env';
import { schemaTypes } from './schemaTypes';

export const sanityConfig = defineConfig({
  name: 'nisaaygun-studio',
  title: 'Nisa Aygün — İçerik Yönetimi',
  basePath: '/studio',
  projectId: sanityEnv.projectId || 'placeholder-project-id',
  dataset: sanityEnv.dataset,
  plugins: [structureTool()],
  schema: {
    types: schemaTypes,
  },
});
