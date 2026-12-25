import path from 'node:path';
import type { IncomingMessage, ServerResponse } from 'node:http';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import {
  handleContactSubmission,
  isContactDeliveryConfigured,
} from './server/contactHandler';

function readJsonBody(req: IncomingMessage): Promise<unknown> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    req.on('data', (chunk: Buffer) => chunks.push(chunk));
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

function localContactApiPlugin(mode: string): Plugin {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    name: 'local-contact-api',
    configureServer(server) {
      server.middlewares.use(
        '/api/contact',
        async (req: IncomingMessage, res: ServerResponse) => {
          res.setHeader('Content-Type', 'application/json');

          if (req.method === 'GET') {
            res.statusCode = 200;
            res.end(
              JSON.stringify({
                ok: true,
                configured: isContactDeliveryConfigured(env),
              }),
            );
            return;
          }

          if (req.method !== 'POST') {
            res.statusCode = 405;
            res.setHeader('Allow', 'GET, POST');
            res.end(
              JSON.stringify({ ok: false, error: 'Method not allowed. Use GET or POST.' }),
            );
            return;
          }

          try {
            const body = await readJsonBody(req);
            const result = await handleContactSubmission(body, env);
            res.statusCode = result.status;
            res.end(JSON.stringify(result.body));
          } catch {
            res.statusCode = 400;
            res.end(JSON.stringify({ ok: false, error: 'Malformed JSON body.' }));
          }
        },
      );
    },
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), localContactApiPlugin(mode)],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
}));
