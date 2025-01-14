import vue from '@vitejs/plugin-vue';
import { InputPluginOption } from 'rollup';
import rollupNodePolyFill from 'rollup-plugin-node-polyfills';
import { defineConfig } from 'vite';
import vueDevTools from 'vite-plugin-vue-devtools';

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), vueDevTools()],
  resolve: {
    alias: {
      events: 'rollup-plugin-node-polyfills/polyfills/events',
    },
  },
  build: {
    rollupOptions: {
      plugins: [rollupNodePolyFill() as InputPluginOption],
    },
  },
});
