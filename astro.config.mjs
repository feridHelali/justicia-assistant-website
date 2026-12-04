import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: process.env.SITE_URL || 'https://justicia-assistant.onrender.com',
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/merci') && !page.includes('/404'),
      changefreq: 'monthly',
    }),
  ],
  build: { inlineStylesheets: 'auto' },
  markdown: { syntaxHighlight: false }, // Shiki écrit des styles en ligne, refusés par la CSP
  // CSP par empreintes (script-src / style-src) écrite dans chaque page, plus les seules sources externes permises :
  // le lecteur YouTube sans cookie (après clic) et l'envoi du formulaire de remarques à Web3Forms.
  // render.yaml répète ces sources dans l'en-tête HTTP : les navigateurs appliquent LES DEUX politiques.
  security: {
    csp: {
      directives: [
        "frame-src https://www.youtube-nocookie.com",
        "connect-src 'self' https://api.web3forms.com",
        "form-action 'self' https://api.web3forms.com",
      ],
    },
  },
});
