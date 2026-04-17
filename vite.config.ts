import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// https://vite.dev/config/
//
// Production build is fully self-contained and platform-agnostic.
// The output is a single `dist/index.html` that can be hosted on:
//   • Any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages)
//   • Any CDN (S3 + CloudFront, Azure Static Web Apps)
//   • Any traditional web server (Nginx, Apache, IIS, Hostinger, cPanel)
//
// No third-party build/runtime branding, telemetry, or external dependencies
// beyond the public Google Fonts CDN are included in the output.
export default defineConfig({
  plugins: [react(), tailwindcss(), viteSingleFile()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  build: {
    target: "es2020",
    minify: "esbuild",
    cssMinify: true,
    sourcemap: false,
    reportCompressedSize: false,
    chunkSizeWarningLimit: 2000,
    assetsInlineLimit: 100000000, // inline everything for true single-file portability
  },
  esbuild: {
    // strip console.* and debugger statements from the production bundle
    drop: ["console", "debugger"],
    legalComments: "none",
  },
});
