import { mkdir, readFile, writeFile, access } from 'node:fs/promises';
import path from 'node:path';
import { PROJECT_SOURCES } from '../src/data/project-sources';
import { PROJECT_SEARCH } from '../src/data/project-search';

const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[char]!));

const config = JSON.parse(await readFile('site.config.json', 'utf8'));
const siteUrl = process.env.SITE_URL || config.siteUrl;
if (!siteUrl) throw new Error('Set siteUrl in site.config.json to the public production origin before deploying.');
const site = new URL(siteUrl);
if (site.protocol !== 'https:' || site.pathname !== '/' || site.search || site.hash) {
  throw new Error('SITE_URL must be an HTTPS origin without a path, query or fragment.');
}
const origin = site.origin;
const dist = path.resolve('dist');
const urls = [origin + '/'];
const links: string[] = [];
const slugs = new Set<string>();
const homeTemplate = await readFile(path.join(dist, 'index.html'), 'utf8');
const appAssets = homeTemplate.match(/<script\b[^>]*\btype="module"[^>]*><\/script>|<link\b[^>]*\brel="(?:stylesheet|modulepreload)"[^>]*>/g)?.join('\n') ?? '';
if (!appAssets.includes('type="module"')) throw new Error('Built application entry not found.');

for (const [key, info] of Object.entries(PROJECT_SEARCH)) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(info.slug) || slugs.has(info.slug)) {
    throw new Error(`Invalid or duplicate project slug: ${info.slug}`);
  }
  slugs.add(info.slug);
  const sources = PROJECT_SOURCES.filter((item) => (item.groupKey ?? `project-${item.id}`) === key);
  if (!sources.length) throw new Error(`No images found for search group: ${key}`);
  for (const item of sources) await access(path.join(dist, item.image));
  const project = sources[0];
  const urlPath = `/projects/${info.slug}/`;
  const url = origin + urlPath;
  urls.push(url);
  links.push(`<a href="${urlPath}">${escapeHtml(info.searchTitle)}</a>`);
  const structuredData = {
    '@context': 'https://schema.org', '@type': 'CreativeWork',
    name: info.searchTitle, description: info.searchExpl, url,
    keywords: [...new Set(info.searchTag)],
    creator: { '@type': 'Organization', name: '디앤에이건축사사무소', url: origin + '/' },
    image: sources.map((item) => ({
      '@type': 'ImageObject', contentUrl: origin + item.image, caption: info.explImage,
    })),
  };
  const html = `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(info.searchTitle)}</title>
  <meta name="description" content="${escapeHtml(info.searchExpl)}">
  <link rel="canonical" href="${escapeHtml(url)}">
  <link rel="icon" href="/favicon.ico">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="ko_KR">
  <meta property="og:title" content="${escapeHtml(info.searchTitle)}">
  <meta property="og:description" content="${escapeHtml(info.searchExpl)}">
  <meta property="og:url" content="${escapeHtml(url)}">
  <meta property="og:image" content="${escapeHtml(origin + project.image)}">
  <meta property="og:image:alt" content="${escapeHtml(info.explImage)}">
  <script type="application/ld+json" data-project-schema>${JSON.stringify(structuredData).replace(/</g, '\\u003c')}</script>
  ${appAssets}
  <style>
    .project-fallback{background:#f7f7f4;color:#242822;font-family:Arial,'Malgun Gothic',sans-serif}
    .project-fallback a{color:inherit}.project-fallback a:focus-visible{outline:2px solid #776649;outline-offset:6px}
    .project-fallback header{padding:24px clamp(20px,5vw,80px);border-bottom:1px solid #ddd;display:flex;justify-content:space-between;align-items:center;gap:20px}
    .project-fallback header a{text-decoration:none;font-size:14px}.project-fallback .brand{font-size:22px;font-weight:bold;letter-spacing:3px}
    .project-fallback main{max-width:1280px;margin:auto;padding:64px 24px}.project-fallback h1{font-family:Georgia,serif;font-size:clamp(32px,5vw,56px);font-weight:400;margin:0 0 16px}
    .project-fallback .meta{font-size:13px;letter-spacing:2px;color:#6b705f;margin-bottom:48px}.project-fallback .gallery{display:grid;gap:24px}
    .project-fallback .description{font-size:14px;line-height:1.9;margin:0 0 12px}.project-fallback .tags{display:flex;flex-wrap:wrap;gap:8px 12px;list-style:none;padding:0;margin:0 0 32px;font-size:12px;color:#756956}
    .project-fallback figure{margin:0;background:#eee}.project-fallback img{display:block;width:100%;height:auto}.project-fallback footer{padding:32px 24px;text-align:center;color:#666;font-size:12px}
    @media(max-width:600px){.project-fallback main{padding:40px 16px}.project-fallback .gallery{gap:16px}.project-fallback header{padding:20px 16px}}
  </style>
</head>
<body>
  <div id="root"><div class="project-fallback">
  <header><a class="brand" href="/" aria-label="디앤에이건축사사무소 홈">D&amp;A</a><a href="/#projects">프로젝트 목록</a></header>
  <main>
    <h1>${escapeHtml(project.title)}</h1>
    ${info.displayTitle ? `<p class="description">${escapeHtml(info.displayTitle)}</p>` : ''}
    <div class="meta">${escapeHtml(project.category)} · ${escapeHtml(project.year)}</div>
    <p class="description">${escapeHtml(info.searchExpl)}</p>
    ${info.displayTags?.length ? `<ul class="tags" aria-label="프로젝트 태그">${info.displayTags.map((tag) => `<li>#${escapeHtml(tag)}</li>`).join('')}</ul>` : ''}
    <div class="gallery">
      ${sources.map((item, index) => `<figure><a href="${escapeHtml(item.image)}" aria-label="${escapeHtml(info.explImage)} ${index + 1} 원본 보기"><img src="${escapeHtml(item.image)}" alt="${escapeHtml(info.explImage)}" ${index ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async"></a></figure>`).join('\n      ')}
    </div>
  </main>
  <footer>© ${escapeHtml(project.year)} D&amp;A Architects &amp; Engineers.</footer>
  </div></div>
</body>
</html>`;
  const dir = path.join(dist, 'projects', info.slug);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, 'index.html'), html);
}

let home = homeTemplate;
home = home.replace('<html lang="en">', '<html lang="ko">');
home = home.replace('</head>', `  <link rel="canonical" href="${escapeHtml(origin + '/')}">\n</head>`);
home = home.replace('<div id="root"></div>', `<div id="root"><nav aria-label="프로젝트">${links.join('\n')}</nav></div>`);
await writeFile(path.join(dist, 'index.html'), home);
await writeFile(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((url) => `  <url><loc>${escapeHtml(url)}</loc></url>`).join('\n')}\n</urlset>\n`);
await writeFile(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`);
console.log(`Generated ${links.length} project pages, sitemap.xml and robots.txt for ${origin}.`);
