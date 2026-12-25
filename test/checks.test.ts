// Tests of the build's version check: no page may name a NeoPBX version newer than the
// newest release, and while there is no release, none at all.   npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { compareVersions, versionProblem, checkVersion, checkReleaseTexts } from '../src/checks.ts';
import { makeUrls } from '../src/urls.ts';

test('versions compare as semantic versioning orders them', () => {
	assert.ok(compareVersions('1.0.0', '1.0.1') < 0);
	assert.ok(compareVersions('1.10.0', '1.9.0') > 0);
	assert.ok(compareVersions('1.0.0-rc.1', '1.0.0') < 0);
	assert.ok(compareVersions('1.0.0-rc.2', '1.0.0-rc.10') < 0);
	assert.ok(compareVersions('1.0.0-alpha', '1.0.0-beta') < 0);
	assert.equal(compareVersions('v2.3.4', '2.3.4'), 0);
});

test('a version up to the newest release passes, a newer one does not', () => {
	assert.equal(versionProblem('1.2.0', '1.2.0'), undefined);
	assert.equal(versionProblem('1.1.9', '1.2.0'), undefined);
	assert.match(versionProblem('1.2.1', '1.2.0') ?? '', /newer than the newest release 1\.2\.0/);
	assert.match(versionProblem('1.2.0', '1.2.0-rc.3') ?? '', /newer/);
});

test('while there is no release, every version is a problem', () => {
	assert.match(versionProblem('0.0.1', null) ?? '', /no release yet/);
});

/** Builds a tiny dist/ with one page and runs the check on it */
function check(text: string, version: string | null, run = checkVersion) {
	const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'neopbx-check-'));
	try {
		fs.writeFileSync(path.join(dist, 'index.html'), text);
		return run({ dist, siteUrl: 'https://neopbx.org', urls: makeUrls('https://neopbx.org', 'https://docs.neopbx.org'), version, production: true, aiCrawlers: [] });
	} finally {
		fs.rmSync(dist, { recursive: true, force: true });
	}
}

test('the check finds the version in prose, in a command and in structured data', () => {
	const page = '<p>NeoPBX 1.4.0 is out.</p><pre>neopbx-server 1.3.0</pre><script>{"softwareVersion": "1.5.0"}</script>';
	assert.equal(check(page, '1.4.0').length, 1);
	assert.equal(check(page, '1.5.0').length, 0);
	assert.equal(check(page, null).length, 3);
	assert.equal(check('<p>Asterisk 24.0.0 and nothing else.</p>', null).length, 0);
});

test('a page with {{VERSION}} left in it is a problem', () => {
	assert.equal(check('<p>{{VERSION}}</p>', '1.0.0').length, 1);
});

test('once there is a release, no page may say that there is none', () => {
	const page = '<p>NeoPBX has no release yet.</p><p>NeoPBX ist noch nicht veröffentlicht.</p>';
	assert.equal(check(page, '1.1.0', checkReleaseTexts).length, 2);
	assert.equal(check(page, null, checkReleaseTexts).length, 0);
	assert.equal(check('<p>NeoPBX 1.1.0 is out.</p>', '1.1.0', checkReleaseTexts).length, 0);
});
