// Tests of the brand page: it offers every logo file there is, and only those, and the
// logo files are the owner's files from neo-stk/branding as they are.   npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { brandPages, brandProblems } from '../src/brand.ts';
import { listFiles } from '../src/checks.ts';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FILES = path.join(root, 'public/brand/files');

for (const code of ['en', 'de']) {
	test(`the ${code} brand page links every logo file, and each link has a file`, () => {
		const main = brandPages(code, code === 'en' ? '' : `/${code}`, 0)[0].main;
		const linked = new Set([...main.matchAll(/href="\/brand\/files\/([^"]+)"/g)].map((m) => m[1]));
		const files = new Set(listFiles(FILES));
		for (const f of linked) assert.ok(files.has(f), `${f} is linked but not in public/brand/files`);
		for (const f of files) assert.ok(linked.has(f), `${f} is in public/brand/files but the page does not offer it`);
	});
}

test('the logo colours reach their contrast', () => {
	assert.deepEqual(brandProblems(), []);
});

test('the header and the link previews use the owner\'s files, not copies that drifted', () => {
	for (const name of ['logo-on-dark.svg', 'logo-on-light.svg', 'favicon.svg']) {
		assert.deepEqual(fs.readFileSync(path.join(root, 'public/img', name)), fs.readFileSync(path.join(FILES, 'svg', name)), name);
	}
	assert.deepEqual(fs.readFileSync(path.join(root, 'public/img/neopbx-app-icon-512.png')), fs.readFileSync(path.join(FILES, 'png/app-icon-512.png')));
});
