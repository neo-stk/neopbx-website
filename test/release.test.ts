import test from 'node:test';
import assert from 'node:assert/strict';
import { releaseBlocks, blockHeadings, pickReleases, addSums, isFullRelease } from '../src/release.ts';
import { downloadPage, type DownloadContext } from '../src/download.ts';

const page = ['Intro', '::: release', '## Install {{VERSION}} {#install}', 'curl ...', ':::', '::: no-release', 'No release yet.', ':::', '```text', '::: release', '```', 'End'].join('\n');

test('a page says what fits the build: the release block once there is a release, the other before', () => {
	const problems: string[] = [];
	const kept: string[] = [];
	assert.equal(releaseBlocks(page, true, (p) => problems.push(p), (l) => kept.push(l)), ['Intro', '## Install {{VERSION}} {#install}', 'curl ...', '```text', '::: release', '```', 'End'].join('\n'));
	assert.equal(releaseBlocks(page, false, (p) => problems.push(p)), ['Intro', 'No release yet.', '```text', '::: release', '```', 'End'].join('\n'));
	assert.deepEqual(problems, []);
	// Its headings are not in every build, so their ids are not kept
	assert.deepEqual([...blockHeadings(kept)], ['Install {{VERSION}}', 'install']);
});

test('an unclosed or nested block is a problem', () => {
	const problems: string[] = [];
	releaseBlocks('::: release\n::: no-release\ntext', true, (p) => problems.push(p));
	assert.deepEqual(problems, ['"::: no-release" inside "::: release"', '"::: no-release" has no closing ":::"']);
});

const asset = (name: string, digest?: string) => ({ name, size: 10, browser_download_url: `https://example.com/${name}`, digest });
const sha = (c: string) => c.repeat(64);

test('the newest published server and desktop releases, apart', () => {
	const r = pickReleases([
		{ tag_name: 'v1.0.0-rc.1', draft: false, prerelease: true, published_at: '2026-12-20T10:00:00Z', html_url: 'u1', assets: [asset('install.sh', `sha256:${sha('a')}`)] },
		{ tag_name: 'v1.0.0', draft: true, prerelease: false, published_at: null, html_url: 'u2', assets: [] },
		{ tag_name: 'desktop-v1.0.0', draft: false, prerelease: false, published_at: '2026-12-21T10:00:00Z', html_url: 'u3', assets: [asset('manifest.json')] },
		{ tag_name: 'v1.0.0-beta.1', draft: false, prerelease: true, published_at: '2026-12-01T10:00:00Z', html_url: 'u4', assets: [] }
	]);
	assert.equal(r.server?.version, '1.0.0-rc.1');
	assert.equal(r.server?.prerelease, true);
	assert.equal(r.server?.files[0].sha256, sha('a'));
	assert.equal(r.desktop?.version, '1.0.0');
	assert.equal(r.desktop?.files[0].sha256, '');
	assert.deepEqual(pickReleases([]), { server: null, desktop: null });
});

test('a candidate newer than the full release is not the one the site names', () => {
	const release = (tag_name: string, prerelease: boolean, day: string) => ({ tag_name, draft: false, prerelease, published_at: `2026-12-${day}T10:00:00Z`, html_url: 'u', assets: [] });
	const r = pickReleases([release('v1.4.0-rc.1', true, '29'), release('v1.3.0', false, '28'), release('v1.2.1', false, '26')]);
	assert.equal(r.server?.version, '1.3.0');
});

test('a file without GitHub\'s digest takes its SHA-256 from the release\'s own signed list', () => {
	const r = pickReleases([
		{ tag_name: 'v1.0.0', draft: false, prerelease: false, published_at: '2026-12-21T10:00:00Z', html_url: 'u', assets: [asset('neopbx-1.0.0-amd64.qcow2'), asset('install.sh', `sha256:${sha('b')}`)] },
		{ tag_name: 'desktop-v1.0.0', draft: false, prerelease: false, published_at: '2026-12-21T10:00:00Z', html_url: 'u', assets: [asset('neopbx-desktop-1.0.0-linux-amd64.deb')] }
	]);
	addSums(r.server!, `${sha('c')}  neopbx-1.0.0-amd64.qcow2\n${sha('d')}  install.sh\n`, 'sha256sums');
	assert.equal(r.server!.files[0].sha256, sha('c'));
	// GitHub's digest stays
	assert.equal(r.server!.files[1].sha256, sha('b'));
	addSums(r.desktop!, JSON.stringify({ files: [{ name: 'neopbx-desktop-1.0.0-linux-amd64.deb', sha256: sha('e') }] }), 'manifest');
	assert.equal(r.desktop!.files[0].sha256, sha('e'));
});

test('only a full release ends "in development": a release candidate does not', () => {
	assert.equal(isFullRelease('1.0.0'), true);
	assert.equal(isFullRelease('1.0.0-rc.1'), false);
	assert.equal(isFullRelease(null), false);
});

test('the download page has the Android app when the release has its APK, in both languages', () => {
	const page = (code: string, files: string[]) => {
		const releases = pickReleases([
			{ tag_name: 'v1.3.0', draft: false, prerelease: false, published_at: '2026-12-30T10:00:00Z', html_url: 'u', assets: [] },
			{ tag_name: 'desktop-v1.3.0', draft: false, prerelease: false, published_at: '2026-12-30T10:00:00Z', html_url: 'u', assets: files.map((f) => asset(f, `sha256:${sha('f')}`)) }
		]);
		const words = { copy: '', copied: '', copyFailed: '', copyCode: '', codeBlock: '' };
		const c: DownloadContext = { code, docs: (x) => x, repo: 'https://example.com', releases, version: '1.3.0', copy: words, size: String, date: String };
		return downloadPage(c).main;
	};
	for (const [code, warning] of [['en', 'Don’t make it your only phone'], ['de', 'nicht als dein einziges Telefon']]) {
		const main = page(code, ['neopbx-desktop-1.3.0-linux-amd64.deb', 'neopbx-android-1.3.0-arm64.apk']);
		assert.match(main, /id="android"/);
		assert.ok(main.includes('https://example.com/neopbx-android-1.3.0-arm64.apk') && main.includes(sha('f')) && main.includes(warning));
		// A release whose APK was not built has no part for it
		assert.doesNotMatch(page(code, ['neopbx-desktop-1.3.0-linux-amd64.deb']), /id="android"/);
	}
});
