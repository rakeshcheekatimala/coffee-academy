import { cpSync } from 'node:fs';
for (const path of ['public', '.next/static']) {
  cpSync(path, '.next/standalone/' + path, { recursive: true });
}
process.env.PORT = '3107';
process.env.HOSTNAME = '127.0.0.1';
await import('../.next/standalone/server.js');
