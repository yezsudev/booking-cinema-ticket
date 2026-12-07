// Captures a screenshot of every page into frontend/capture/.
// Usage: npm run capture            (expects `npm run web` serving on http://localhost:8081)
//        BASE_URL=http://host:port CHROME=/path/to/chrome npm run capture
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'capture');
const base = process.env.BASE_URL ?? 'http://localhost:8081';
const chrome = process.env.CHROME ?? 'chromium';
const size = process.env.SIZE ?? '390,844';

// Add a route here whenever a new page is added under src/app/.
const pages = [{ name: 'home', path: '/' }];

mkdirSync(outDir, { recursive: true });
for (const { name, path } of pages) {
  const file = join(outDir, `${name}.png`);
  execFileSync(
    chrome,
    ['--headless=new', '--no-sandbox', '--hide-scrollbars', `--window-size=${size}`,
      '--virtual-time-budget=10000', `--screenshot=${file}`, base + path],
    { stdio: 'inherit' },
  );
  console.log('saved', file);
}
