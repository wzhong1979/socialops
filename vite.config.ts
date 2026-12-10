import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'node:url';
import {defineConfig} from 'vite';

const projectRoot = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig(() => {
  const {CODESPACE_NAME, GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN} = process.env;
  // Allow only this instance's port 3000 forwarding host, never all *.app hosts.
  // Localhost names and IP addresses remain allowed by Vite's default policy.
  const allowedHosts = CODESPACE_NAME && GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN
    ? [`${CODESPACE_NAME}-3000.${GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN}`]
    : [];
  const network = {host: '0.0.0.0', port: 3000, strictPort: true, allowedHosts};

  return {
    build: {
      rolldownOptions: {
        input: {
          shell: path.resolve(projectRoot, 'index.html'),
          v3: path.resolve(projectRoot, 'src/homepages/v3/index.html'),
        },
      },
    },
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'saas-directory-entry',
        configureServer(server) {
          server.middlewares.use((request, response, next) => {
            const url = new URL(request.url || '/', 'http://localhost');
            if (url.pathname === '/saas') {
              response.writeHead(302, {Location: '/saas/' + url.search});
              response.end();
              return;
            }
            if (url.pathname === '/saas/') {
              // Vite's SPA fallback otherwise serves the homepage here.
              request.url = '/saas/index.html' + url.search;
            }
            next();
          });
        },
      },
      // Copies the v1 source assets so root-relative URLs like
      // "/src/homepages/v1/assets/images/..." still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(projectRoot, 'dist');
          const srcAssets = path.resolve(projectRoot, 'src/homepages/v1/assets');
          const distAssets = path.resolve(distDir, 'src/homepages/v1/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': projectRoot,
      },
    },
    server: {
      ...network,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
    preview: {...network},
  };
});
