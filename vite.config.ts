import { solidStart } from '@solidjs/start/config';
import { nitro } from 'nitro/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    solidStart(),
    nitro({
      preset: 'static',
      prerender: { routes: ['/', '/404.html'] },
      hooks: {
        // nitro only writes 200 responses, but the 404 page has to be written with its 404 status
        'prerender:generate'(route) {
          if (route.route === '/404.html') delete route.error;
        },
      },
    }),
  ],
});
