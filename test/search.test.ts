// Tests of the docs search's matching and ranking (src/search-rank.js) on a small index
// in the shape src/search.ts writes.   npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import '../src/search-rank.js';
import { buildIndex, checkIndex, KIND } from '../src/search.ts';
import type { Page } from '../src/types.ts';

interface Result { it: { label: string; href: string; kind: number }; marks: string[] }
const { create } = (globalThis as unknown as { SiteSearch: { create(data: unknown, base: string): { search(q: string): Result[] } } }).SiteSearch;

// [title, section, address, description, the page's other words]
const pages = [
	['Ports and firewall', 0, 'operations/ports/', 'The ports NeoPBX uses and what to open in the firewall.', 'tcp udp 5060 5061'],
	['Remote support', 0, 'use-cases/support/', 'Help people over a remote session, with reports for each one.', 'customers technician'],
	['Updating', 0, 'operations/updating/', 'Update a Docker, Linux or Windows install and roll back.', 'channel release'],
	['Layout and dialogs', 1, 'development/layout/', 'How pages and dialogs are laid out.', 'grid spacing'],
	['Troubleshooting', 0, 'operations/troubleshooting/', 'What to check when something does not work.', 'journalctl'],
	['neopbx users', 2, 'command-line/reference/users/', 'Manage users from the command line.', ''],
	['Geräte', 0, 'console/devices/', 'Die Geräteliste der Konsole.', 'gerätegruppen ordner'],
	['neopbx devices', 2, 'command-line/reference/devices/', 'Manage devices from the command line.', ''],
	['Users and roles', 0, 'people/users-and-roles/', 'Add people to the console and choose what they may do.', 'admin operator viewer'],
	['Organizations', 0, 'people/organizations/', 'Tenants with their own devices and people.', 'tenant'],
	['Console: updates', 1, 'development/api-reference/console-updates/', '3 operations. Updates of the server and its backups.', ''],
	['Console: users', 1, 'development/api-reference/console-users/', '2 operations. The people who sign in to the console.', '']
];
// [page, kind, label, heading id, text]; kind 1 heading, 2 command, 3 setting
const entries = [
	[0, 1, 'Changing a port', '', 'Set CONSOLE_PORT to move the console.'],
	[4, 1, 'Where the logs are', '', 'The server writes its logs to the journal.'],
	[5, 2, 'neopbx users reset-password', '', 'Sets a new password for a user. --temporary'],
	[5, 2, 'neopbx users create', '', 'Creates a user.'],
	[5, 2, 'neopbx users avatar', '', 'Sets the avatar of a user.'],
	[5, 2, 'neopbx users avatars', '', 'Lists the avatars of every user.'],
	[5, 2, 'neopbx users delete', '', 'Deletes a user.'],
	[5, 2, 'neopbx users update', '', 'Changes a user.'],
	[5, 2, 'neopbx users list', '', 'Lists every user.'],
	[7, 2, 'neopbx devices list', '', 'Lists the devices. --include-deleted --limit'],
	[2, 1, 'Roll back', '', 'Go back to the version before.'],
	[9, 1, 'Settings and deleting', '', 'Deleting an organization deletes its devices, including those deleted before.'],
	[10, 1, 'GET /api/settings/updates', 'get-api-settings-updates', 'Lists the updates.'],
	[11, 1, 'POST /api/users/{id}/reset-password', 'post-api-users-id-reset-password', 'Reset a password. Sets a new password for a user.']
];
const index = create({ s: ['Running the server', 'Development', 'Command line'], p: pages, e: entries }, '/docs/');
const labels = (q: string) => index.search(q).map((r) => r.it.label);
const top = (q: string) => labels(q)[0];

test('a word matches whole words, not part of another word', () => {
	assert.equal(top('port'), 'Ports and firewall');
	assert.ok(!labels('port').includes('Remote support'), 'port found "support"');
	assert.ok(!labels('logs').includes('Layout and dialogs'), 'logs found "dialogs"');
});

test('words such as "how" and "my" do not have to be on the page', () => {
	assert.equal(top('how do I reset my password'), 'neopbx users reset-password');
	assert.ok(!labels('how do I reset my password').includes('Layout and dialogs'), '"how" found a page');
});

test('a typo still finds the word', () => {
	assert.equal(top('pasword'), 'neopbx users reset-password');
	assert.equal(top('firewal'), 'Ports and firewall');
});

test('another form of the word finds it', () => {
	assert.equal(top('updates'), 'Updating');
	assert.equal(top('rolling back'), 'Roll back');
});

test('a synonym finds the page', () => {
	assert.equal(top('upgrade'), 'Updating');
});

test('a word every JavaScript object has is searched like any other', () => {
	for (const word of ['constructor', '__proto__', 'valueOf']) assert.doesNotThrow(() => labels(word), word);
});

test('a word that is part of a German compound finds it from five letters', () => {
	assert.ok(labels('gruppen').includes('Geräte'));
});

test('a flag finds the command that has it', () => {
	assert.equal(top('--include-deleted'), 'neopbx devices list');
});

test('a command is found without "neopbx" in front', () => {
	assert.equal(top('devices list'), 'neopbx devices list');
});

test('a page with every word comes before the command reference', () => {
	assert.equal(top('users'), 'Users and roles');
	assert.equal(top('neopbx users'), 'neopbx users');
	const r = labels('update');
	assert.ok(r.indexOf('Updating') < r.indexOf('neopbx users update'), `Updating after the command: ${r.join(', ')}`);
});

test('the API reference comes after the guides and the command reference', () => {
	assert.equal(top('updates'), 'Updating');
	assert.equal(top('users'), 'Users and roles');
	const r = labels('reset password');
	assert.equal(r[0], 'neopbx users reset-password');
	assert.ok(r.includes('POST /api/users/{id}/reset-password'), `the route is not found: ${r.join(', ')}`);
});

test('a route or "api" in the query puts the API reference first', () => {
	assert.equal(top('/api/users'), 'POST /api/users/{id}/reset-password');
	assert.equal(top('api updates'), 'GET /api/settings/updates');
	assert.equal(top('api reset password'), 'POST /api/users/{id}/reset-password');
});

test('the best result comes first, whatever its kind', () => {
	// A heading that names the words beats a page that only has them somewhere
	assert.equal(top('logs'), 'Where the logs are');
});

test('one page does not fill the list', () => {
	const r = index.search('user');
	const fromUsers = r.filter((x) => x.it.href.startsWith('/docs/command-line/reference/users/')).length;
	assert.ok(fromUsers <= 4, `${fromUsers} results of one page`);
});

test('the words that matched are given for marking, as they are in the text', () => {
	const r = index.search('pasword')[0];
	assert.deepEqual(r.marks, ['password']);
});

test('a query of only short or filler words still searches', () => {
	assert.equal(top('how'), 'Layout and dialogs');
	assert.deepEqual(labels('   '), []);
});

test('quoted API pages are indexed without requiring a command reference', () => {
	const api: Page = {
		file: 'content/openapi.json',
		rel: 'content/openapi.json',
		locale: 'en',
		slug: 'development/api-reference/system',
		section: 'development',
		title: 'Server',
		description: 'Check the server.',
		order: 1,
		body: '## GET /api/health\n\nCheck the server.',
		updated: '2026-12-05',
		bodyLine: 1,
		headings: [{ level: 2, id: 'get-api-health', aliases: [], text: 'GET /api/health', line: 0 }],
		links: [],
		html: '',
		quoted: true,
		generated: true
	};
	const address = (page: Page) => page.slug + '/';
	const apiIndex = buildIndex([api], ['Development'], () => 0, address);
	assert.deepEqual(checkIndex(apiIndex, [api], address, 'search.json'), []);
	assert.deepEqual(apiIndex.e.map((e) => [e[1], e[2]]), [[KIND.heading, 'GET /api/health']]);

	const cli: Page = { ...api, slug: 'command-line/reference', section: 'command-line', headings: [] };
	const cliIndex = buildIndex([api, cli], ['Development', 'Command line'], (page) => page === api ? 0 : 1, address);
	assert.deepEqual(checkIndex(cliIndex, [api, cli], address, 'search.json'), ['search.json: no command found in the command reference']);
});
