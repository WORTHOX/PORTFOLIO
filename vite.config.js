import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { readFileSync } from 'node:fs';

export default defineConfig({
  plugins: [react(), {
    name: 'mobile-first-html',
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        const path = req.url?.split('?')[0]?.replace(/\/$/, '') || '/';
        const file = {
          '/works': '/works.html', '/projects': '/projects.html', '/interests': '/interests.html',
          '/home/info': '/home-info.html', '/works/info': '/works-info.html',
          '/projects/info': '/projects-info.html', '/interests/info': '/interests-info.html', '/contact': '/contact.html'
        }[path];
        if (file) req.url = file + (req.url.includes('?') ? '?' + req.url.split('?').slice(1).join('?') : '');
        next();
      });
    },
    transformIndexHtml(html) {
      const css = readFileSync(new URL('./src/mobile.css', import.meta.url), 'utf8');
      return html
        .replace('</head>', `<style>${css}</style></head>`)
        .replace('<div id="root"></div>', `<div id="root"><!-- mobile-shell-start --><div class="experience-startup" role="status">Loading experience…</div><!-- mobile-shell-end --></div>`);
    }
  }],
  build: {
    sourcemap: false,
    cssCodeSplit: true,
    manifest: true,
  }
});
