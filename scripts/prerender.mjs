import { readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'vite';
import react from '@vitejs/plugin-react';
import { mobileSections, pageTitle } from '../src/mobileLanding.js';

const html = await readFile('dist/index.html', 'utf8');
const manifest = JSON.parse(await readFile('dist/.vite/manifest.json', 'utf8'));
const compactMedia = '(max-width: 767px), (pointer: coarse) and (max-width: 1023px)';
const shell = /<!-- mobile-shell-start -->[\s\S]*?<!-- mobile-shell-end -->/;

function withPage(markup, title, description) {
  const document = markup === null ? html : html.replace(shell, () => `<!-- mobile-shell-start -->${markup}<!-- mobile-shell-end -->`);
  return document
    .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${description}" />`);
}

for (const path of Object.keys(mobileSections)) {
  if (path === '/') continue;
  const section = mobileSections[path];
  await writeFile(`dist/${section.key}.html`, withPage(null, pageTitle(path), section.description));
}

const details = {
  '/home/info': ['home-info', 'About &amp; résumé | Sumit Prasad', 'Education, core philosophy, technologies and résumé of Sumit Prasad.'],
  '/works/info': ['works-info', 'Professional experience | Sumit Prasad', 'Professional internships, industry experience, certifications and awards.'],
  '/projects/info': ['projects-info', 'Selected projects | Sumit Prasad', 'Explore software engineering, analytics and machine learning projects.'],
  '/interests/info': ['interests-info', 'Creative interests | Sumit Prasad', 'Creative pursuits, exploration, technology and the visual gallery.'],
  '/contact': ['contact', 'Contact | Sumit Prasad', 'Connect with Sumit Prasad for project collaborations and professional opportunities.'],
};

// Render the actual existing page components, not a second copy of their content.
const server = await createServer({ configFile: false, plugins: [react()], server: { middlewareMode: true, watch: null }, appType: 'custom' });
try {
  const { renderMobileDetail } = await server.ssrLoadModule('/src/mobileDetails.jsx');
  const styles = manifest['src/main.jsx'].css.map(file => `<link rel="stylesheet" href="/${file}" />`).join('');
  for (const [path, [name, title, description]] of Object.entries(details)) {
    let markup = renderMobileDetail(path)
      // Preloads emitted by React's server renderer could request desktop assets before the media query.
      .replace(/<link rel="preload" as="image"[^>]*\/>/g, '')
      // Do not hide any content behind a JS animation. Mobile uses CSS scroll motion.
      .replace(/style="([^"]*)"/g, (_, declarations) => {
        const clean = declarations.split(';').filter(decl => !/^(?:opacity|transform|transform-origin):/.test(decl.trim())).join(';');
        return clean ? `style="${clean}"` : '';
      })
      .replace(/\/src\/assets\/[^" &'<>]+/g, url => {
        const key = decodeURIComponent(url.slice(1));
        if (key.startsWith('src/assets/images/portfolio use/')) return '/mobile/gallery/' + encodeURIComponent(key.split('/').at(-1));
        if (/src\/assets\/images\/backgrounds\/(?:L1e|L2g|L3e|L4f|L5a)\.webp$/.test(key)) return '/mobile/' + key.split('/').at(-1).replace('.webp', '-desktop.webp');
        if (key.endsWith('/ContactPP.webp')) return '/mobile/contact-avatar.webp';
        const asset = manifest[key];
        if (!asset) throw new Error(`Unmapped prerender asset: ${key}`);
        return '/' + encodeURI(asset.file);
      })
      .replace(/<img(?![^>]*\bloading=)([^>]*alt="Tech Stack Icons"[^>]*)>/g, '<img loading="lazy"$1>');
    // Keep the same artwork at the appropriate resolution for each viewport.
    markup = markup.replace(/<picture><source media="\(max-width: 767px\)"/g, `<picture><source media="${compactMedia}"`);
    const doc = withPage(markup, title, description).replace('</head>', styles + '</head>');
    await writeFile(`dist/${name}.html`, doc);
  }
} finally {
  await server.close();
}
