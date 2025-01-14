import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { InputPluginOption } from "rollup";
import rollupNodePolyFill from "rollup-plugin-node-polyfills";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      events: "rollup-plugin-node-polyfills/polyfills/events",
    },
  },
  build: {
    rollupOptions: {
      plugins: [rollupNodePolyFill() as InputPluginOption],
    },
  },
});
