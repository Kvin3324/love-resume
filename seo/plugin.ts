import type { Plugin } from 'vite';
import { findGuideExample } from '../src/content/examples';
import { GUIDE_PAGES } from './pages';
import { renderGuide, renderSitemap } from './render';

/** Génère les guides statiques et le sitemap, au build comme en développement. */
export const seoPages = (): Plugin => ({
  name: 'loveresume-seo-pages',
  generateBundle() {
    for (const page of GUIDE_PAGES) {
      const path = findGuideExample(page.slug)?.path.slice(1);
      this.emitFile({ type: 'asset', fileName: `${path}/index.html`, source: renderGuide(page) });
    }
    this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: renderSitemap() });
  },
  configureServer(server) {
    server.middlewares.use((request, response, next) => {
      const path = request.url?.split('?')[0].replace(/\/$/, '');
      const page = GUIDE_PAGES.find(({ slug }) => findGuideExample(slug)?.path === path);
      if (page) {
        response.setHeader('Content-Type', 'text/html; charset=utf-8');
        response.end(renderGuide(page));
      } else if (path === '/sitemap.xml') {
        response.setHeader('Content-Type', 'application/xml');
        response.end(renderSitemap());
      } else {
        next();
      }
    });
  }
});
