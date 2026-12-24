
import sitemap from '@astrojs/sitemap';
export default ({
  site: 'https://elkhiattranslation.com',
  trailingSlash: 'always',
  integrations: [sitemap({
    serialize(item) {
      const page = item.url.replace(/^https:\/\/elkhiattranslation\.com\/(?:en\/)?/, '');
      const root = 'https://elkhiattranslation.com/';
      item.links = [{lang:'ar',url:root+page},{lang:'en',url:root+'en/'+page},{lang:'x-default',url:root+page}];
      return item;
    }
  })],
  devToolbar: { enabled: false },
  vite: { plugins: [{name:'skip-toolbar-prebundle',enforce:'post',configResolved(c){ c.optimizeDeps.include=[]; c.optimizeDeps.noDiscovery=true; }}] },
  compressHTML: true,
  build: { inlineStylesheets: 'never' }
});



