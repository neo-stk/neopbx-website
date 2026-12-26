// What the headless browser tests share: the built site in dist/ (DIST_DIR for another
// folder) at the address it was built for (SITE_URL and DOCS_URL, as for the build),
// Chromium, and the lines they print. Playwright comes from PLAYWRIGHT_MODULE, or the
// playwright package installed next to this file.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import config from './site.config.ts';
import { makeUrls } from './src/urls.ts';

const root = path.dirname(fileURLToPath(import.meta.url));
const DIST = process.env.DIST_DIR ? path.resolve(process.env.DIST_DIR) : path.join(root, 'dist');
const SITE_URL = (process.env.SITE_URL || config.url).replace(/\/$/, '');
const DOCS_URL = process.env.DOCS_URL || (SITE_URL === config.url ? config.docsUrl : `${SITE_URL}/docs`);
export const urls = makeUrls(SITE_URL, DOCS_URL);

const TYPES: Record<string, string> = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.gz': 'application/gzip', '.md': 'text/markdown; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2' };

/* eslint-disable @typescript-eslint/no-explicit-any */
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright') as { chromium: { launch(): Promise<any> } };
export const browser = await chromium.launch();

/** Answers every request of a page from dist/, so nothing goes to the network. */
export const serveDist = (page: any): Promise<void> =>
	page.route('**/*', async (route: any) => {
		const file = urls.fileOfUrl(route.request().url());
		const full = file && path.join(DIST, file);
		if (full && fs.existsSync(full) && fs.statSync(full).isFile()) await route.fulfill({ path: full, contentType: TYPES[path.extname(full)] ?? 'application/octet-stream' });
		else if (file) await route.fulfill({ status: 404, body: 'not found' });
		else await route.abort();
	});

let failed = 0;
export const report = (ok: boolean, what: string, detail = '') => {
	if (!ok) failed++;
	console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}${ok || !detail ? '' : `\n     ${detail.replace(/\n/g, '\n     ')}`}`);
};

/** Closes the browser, and ends the test with an error when a check failed. */
export async function finish() {
	await browser.close();
	if (failed) {
		console.error(`${failed} check${failed === 1 ? '' : 's'} failed`);
		process.exit(1);
	}
}
