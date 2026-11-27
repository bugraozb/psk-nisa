export const sanityEnv = {
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID?.trim() || '',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET?.trim() || 'production',
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION?.trim() || '2025-05-01',
};

export function isSanityConfigured(): boolean {
  return sanityEnv.projectId.length > 0 && /^[a-z0-9-]+$/i.test(sanityEnv.projectId);
}
