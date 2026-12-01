import {defineConfig, type Plugin} from 'vite';
import {hydrogen} from '@shopify/hydrogen/vite';
import {oxygen} from '@shopify/mini-oxygen/vite';
import {vitePlugin as remix} from '@remix-run/dev';
import tsconfigPaths from 'vite-tsconfig-paths';
import tailwindcss from '@tailwindcss/vite';

/**
 * i18next is initialized once on the client from root loader data, so JSON
 * edits don't update the UI via HMR. Force a full reload for locale files.
 */
function i18nFullReload(): Plugin {
  return {
    name: 'i18n-full-reload',
    handleHotUpdate({file, server}) {
      if (file.includes('/app/i18n/') && file.endsWith('.json')) {
        server.ws.send({type: 'full-reload', path: '*'});
      }
    },
  };
}

export default defineConfig({
  plugins: [
    tailwindcss(),
    hydrogen(),
    oxygen(),
    remix({
      presets: [hydrogen.preset()],
      future: {
        v3_fetcherPersist: true,
        v3_relativeSplatPath: true,
        v3_throwAbortReason: true,
        v3_singleFetch: false,
        v3_lazyRouteDiscovery: true,
      },
    }),
    tsconfigPaths(),
    i18nFullReload(),
  ],
  build: {
    // Allow a strict Content-Security-Policy
    // withtout inlining assets as base64:
    assetsInlineLimit: 0,
  },
  ssr: {
    optimizeDeps: {
      /**
       * Include dependencies here if they throw CJS<>ESM errors.
       * For example, for the following error:
       *
       * > ReferenceError: module is not defined
       * >   at /Users/.../node_modules/example-dep/index.js:1:1
       *
       * Include 'example-dep' in the array below.
       * @see https://vitejs.dev/config/dep-optimization-options
       */
      // include: ['scrollmagic'],
      include: ['void-elements'],
    },
    external: ['scrollmagic'], // Exclude from SSR bundles
  },
});
