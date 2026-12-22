import { spawnSync } from 'node:child_process';
import { mkdirSync, rmSync, readdirSync } from 'node:fs';
import sharp from 'sharp';

const dir = 'artifacts';
mkdirSync(dir, { recursive: true });
for (const file of ['coffee.gif', 'metrics.json', 'frames']) {
  rmSync(dir + '/' + file, { recursive: true, force: true });
}
mkdirSync(dir + '/frames');
for (const args of [
  ['audit', '--audit-level=high'],
  ['run', 'lint'],
  ['test', '--', '--runInBand'],
  ['run', 'build'],
  ['run', 'typecheck'],
  ['run', 'test:e2e'],
]) {
  const result = spawnSync('npm', args, { stdio: 'inherit' });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}

const frames = readdirSync(dir + '/frames')
  .filter((name) => name.endsWith('.png'))
  .sort();
if (!frames.length) throw new Error('Missing tour evidence');
const width = 440,
  pageHeight = 300;
const buffers = await Promise.all(
  frames.map((name) =>
    sharp(dir + '/frames/' + name)
      .resize(width, pageHeight)
      .removeAlpha()
      .raw()
      .toBuffer(),
  ),
);
const info = await sharp(Buffer.concat(buffers), {
  raw: { width, height: pageHeight * frames.length, channels: 3, pageHeight },
})
  .gif({ delay: frames.map(() => 1250), loop: 0, colours: 80, dither: 0 })
  .toFile(dir + '/coffee.gif');
console.log('Tour frames', frames.length, 'bytes', info.size);
const metadata = await sharp(dir + '/coffee.gif', { animated: true }).metadata();
if (metadata.pages !== frames.length || !metadata.delay?.every(ms => ms === 1250) || info.size > 512 * 1024) {
  throw new Error('Expected every verified frame in a GIF no larger than 512 KiB');
}
