// Signs in colleagues for the web caller's pictures and keeps them there until it is stopped:
// Jonas (201) answers every call, Lea (202) is free, Ben (301) talks with Tobias (400), and
// Ben's second call rings at Mira (300) again and again. Without them everybody is offline.
//
//   NP_URL=<console-address> NP_ADMIN_PASSWORD_FILE=<file> node shots-people.ts
//
// It needs the product's test stack with a real Asterisk, whose e2e accounts share one password.

import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright') as { chromium: { launch(o?: object): Promise<any> } };
const BASE = (process.env.NP_URL || 'http://localhost:3376').replace(/\/$/, '');
const file = process.env.NP_ADMIN_PASSWORD_FILE;
if (!file) {
	console.error('Set NP_ADMIN_PASSWORD_FILE to the password file of the test stack');
	process.exit(2);
}
const password = fs.readFileSync(file, 'utf8').trim();

const browser = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--autoplay-policy=no-user-gesture-required'] });

async function person(account: string): Promise<any> {
	const context = await browser.newContext({ baseURL: BASE, permissions: ['microphone'] });
	const state = await (await context.request.get('/api/auth/state')).json();
	const token = state.data.csrf_token;
	const answer = await context.request.post('/api/auth/login', { data: { username: account, password }, headers: token ? { 'X-CSRF-Token': token } : {} });
	if (!answer.ok()) throw new Error(`Could not sign in as ${account} (HTTP ${answer.status()}).`);
	await context.addInitScript(() => localStorage.setItem('neopbx_caller_first_run', 'done'));
	const page = await context.newPage();
	await page.goto('/phone/team');
	await page.waitForFunction(() => (window as any).neopbxWebCaller?.snapshot.registration === 'registered', null, { timeout: 30000 });
	// The seed has some of them away
	await page.locator('.np-menu .me').click();
	await page.locator('[data-sheet="me"] [role=radio]').first().click();
	await page.waitForTimeout(500);
	await page.keyboard.press('Escape');
	return page;
}

const call = (page: any, number: string) => page.evaluate((n: string) => (window as any).neopbxWebCaller.phone.call(n), number);
const answers = (page: any) =>
	page.evaluate(() => {
		setInterval(() => {
			const caller = (window as any).neopbxWebCaller;
			const ringing = caller.snapshot.calls.find((c: any) => c.state === 'ringing_in');
			if (ringing) void caller.phone.answer(ringing.id);
		}, 500);
	});

const [jonas, , , ben, tobias] = await Promise.all(['e2e_system_admin', 'e2e_receptionist', 'e2e_manager', 'e2e_user', 'e2e_group_admin'].map(person));
await answers(jonas);
await call(tobias, '301');
await ben.waitForTimeout(1500);
await ben.evaluate(() => {
	const caller = (window as any).neopbxWebCaller;
	return caller.phone.answer(caller.snapshot.calls.find((c: any) => c.state === 'ringing_in').id);
});
console.log('ready');
// Mira's phone rings for a while; the call ends before her voicemail takes it
for (;;) {
	const id = await call(ben, '300');
	await ben.waitForTimeout(14000);
	await ben.evaluate((i: string) => (window as any).neopbxWebCaller.phone.hangup(i), id);
	await ben.waitForTimeout(1000);
}
