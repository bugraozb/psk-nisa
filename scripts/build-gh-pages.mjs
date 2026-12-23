import { existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { execSync } from 'node:child_process';

const root = process.cwd();
const stashDir = join(root, '.gh-pages-stash');
const appDir = join(root, 'src', 'app');

const serverOnlyTargets = [
  'api',
  'studio',
  'robots.ts',
  'sitemap.ts',
];

const yazilarPagePath = join(appDir, 'yazilar', 'page.tsx');
const originalYazilarPage = readFileSync(yazilarPagePath, 'utf8');
const sanityClientPath = join(root, 'src', 'sanity', 'client.ts');
const originalSanityClient = readFileSync(sanityClientPath, 'utf8');

const staticYazilarPage = `import React from 'react';
import type { Metadata } from 'next';
import { getCategories, getPosts } from '@/sanity/queries';
import { BlogListClient } from '@/components/blog/BlogListClient';

export const metadata: Metadata = {
  title: 'Psikoloji ve Psikoterapi Blog Yazıları',
  description:
    'Yetişkin psikoterapisi, Bilişsel Davranışçı Terapi (BDT), kaygı, ilişkiler ve duygu düzenleme üzerine klinik psikoloji blog yazıları.',
};

export default async function BlogListPage() {
  const [categories, allPosts] = await Promise.all([getCategories(), getPosts()]);

  return (
    <BlogListClient
      allPosts={allPosts}
      categories={categories}
      isStaticPreview
    />
  );
}
`;

const moved = [];

try {
  rmSync(stashDir, { recursive: true, force: true });
  rmSync(join(root, '.next'), { recursive: true, force: true });
  rmSync(join(root, 'out'), { recursive: true, force: true });
  mkdirSync(stashDir, { recursive: true });

  for (const rel of serverOnlyTargets) {
    const srcPath = join(appDir, rel);
    const dstPath = join(stashDir, rel);
    if (existsSync(srcPath)) {
      renameSync(srcPath, dstPath);
      moved.push({ srcPath, dstPath });
    }
  }

  writeFileSync(yazilarPagePath, staticYazilarPage, 'utf8');
  writeFileSync(
    sanityClientPath,
    'export function getSanityClient(): { fetch: <T>(q: string, p?: Record<string, unknown>, o?: unknown) => Promise<T> } | null { return null; }\n',
    'utf8'
  );

  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '/psk-nisa';
  execSync('npx next build', {
    cwd: root,
    stdio: 'inherit',
    env: {
      ...process.env,
      GITHUB_PAGES: 'true',
      NEXT_PUBLIC_BASE_PATH: basePath,
      NEXT_PUBLIC_STATIC_PREVIEW: 'true',
    },
  });

  const outDir = resolve(root, 'out');
  writeFileSync(join(outDir, '.nojekyll'), '', 'utf8');
  writeFileSync(
    join(outDir, 'robots.txt'),
    'User-agent: *\nDisallow: /\n',
    'utf8'
  );
  console.log('\nStatic GitHub Pages export ready in ./out (with .nojekyll and noindex robots.txt)');
} finally {
  writeFileSync(yazilarPagePath, originalYazilarPage, 'utf8');
  writeFileSync(sanityClientPath, originalSanityClient, 'utf8');
  for (const { srcPath, dstPath } of moved.reverse()) {
    if (existsSync(dstPath)) {
      renameSync(dstPath, srcPath);
    }
  }
  rmSync(stashDir, { recursive: true, force: true });
}
