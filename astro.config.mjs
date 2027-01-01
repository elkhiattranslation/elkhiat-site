
import sitemap from '@astrojs/sitemap';
import { film } from './src/marketing.mjs';
// Record substantive content edits only. Do not refresh dates for unrelated builds.
const modified = new Map([
  ['guide/', '2027-01-01'], ['quote/', '2027-01-01'],
  ['new-damietta/', '2027-01-01'], ['damietta-delivery/', '2027-01-01'],
  ['video/', '2027-01-01']
]);
export default ({
  site: 'https://elkhiattranslation.com',
  trailingSlash: 'always',
  integrations: [sitemap({
    serialize(item) {
      const page = item.url.replace(/^https:\/\/elkhiattranslation\.com\/(?:en\/)?/, '');
      const root = 'https://elkhiattranslation.com/';
      if (modified.has(page)) item.lastmod = modified.get(page);
      if (page === 'video/') {
        const lang = item.url === root + 'en/video/' ? 'en' : 'ar';
        item.video = [{
          thumbnail_loc: new URL(film.poster, root).href,
          content_loc: new URL(film.source, root).href,
          title: film.name[lang],
          description: film.description[lang],
          duration: film.durationSeconds,
          publication_date: film.uploadDate
        }];
      }
      item.links = [{lang:'ar-EG',url:root+page},{lang:'en',url:root+'en/'+page},{lang:'x-default',url:root+page}];
      return item;
    }
  })],
  devToolbar: { enabled: false },
  vite: { plugins: [{name:'skip-toolbar-prebundle',enforce:'post',configResolved(c){ c.optimizeDeps.include=[]; c.optimizeDeps.noDiscovery=true; }}] },
  compressHTML: true,
  build: { inlineStylesheets: 'always' }
});



